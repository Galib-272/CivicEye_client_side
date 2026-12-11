import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { mockApi, ok, signedOut, user, WCAG_TAGS } from './mock-api';

const CATEGORY = {
  id: '01960000-0000-7000-8000-0000000000c2',
  slug: 'pothole',
  nameEn: 'Pothole',
  nameBn: 'রাস্তার গর্ত',
  parentId: null,
  descriptionEn: null,
  descriptionBn: null,
  isActive: true,
  displayOrder: 10,
};
const report = {
  publicId: 'CE-J91J-KA5S',
  title: 'Deep pothole near the Banani bus stop',
  description: 'It floods when it rains.',
  category: CATEGORY,
  status: 'UNDER_REVIEW',
  latitude: 23.794,
  longitude: 90.407,
  locationDescription: 'Banani Road 11',
  organizationName: null,
  photoCount: 2,
  submittedAt: '2026-12-04T06:00:00.000Z',
  updatedAt: '2026-12-04T06:00:00.000Z',
};
const signedIn = {
  'GET /auth/me': () => ok({ user, csrfToken: 'csrf', mfa: 'none' }),
  'GET /users/me/organizations': () => ok([]),
  'GET /work/memberships': () => ok([]),
  'GET /notifications/unread-count': () => ok({ count: 0 }),
  'GET /auth/mfa': () => ok({ enabled: false, required: false, backupCodesRemaining: 0 }),
  'GET /auth/sessions': () => ok([]),
  'GET /users/me/sign-in-methods': () =>
    ok({ password: true, google: null, googleAvailable: true }),
  'GET /notifications/preferences': () => ok({ emailEnabled: true }),
};

test.beforeEach(async ({ page }) => {
  await page.route('https://tiles.openfreemap.org/**', (route) => route.abort());
  await page.addInitScript(() => localStorage.setItem('civiceye-theme', 'dark'));
});

// Night mode has its own colours, so its contrast is checked on its own.
for (const [path, signIn] of [
  ['/en', false],
  ['/en/reports', false],
  ['/en/sign-in', false],
  ['/bn/register', false],
  ['/en/reports/new', true],
  ['/en/account', true],
] as const) {
  test(`${path} is readable in dark mode`, async ({ page }) => {
    await mockApi(page, {
      ...(signIn ? signedIn : signedOut),
      'GET /categories': () => ok([CATEGORY]),
      'GET /reports': () => ok([report]),
      'GET /auth/options': () => ok({ google: true }),
    });
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(results.violations).toEqual([]);
  });
}

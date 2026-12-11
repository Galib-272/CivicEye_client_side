import { expect, test, type Page } from '@playwright/test';
import { mockApi, ok, signedOut } from './mock-api';

const CATEGORY = {
  id: '01960000-0000-7000-8000-0000000000c2',
  slug: 'pothole',
  nameEn: 'Pothole',
  nameBn: 'রাস্তার গর্ত',
};

// A long title and a long status label are what once pushed the home page wider than a phone.
const report = {
  publicId: 'CE-J91J-KA5S',
  title: 'Very deep pothole near the road beside the Banani bus stop that floods when it rains',
  description: 'The pothole has grown over the last week.',
  category: CATEGORY,
  status: 'PENDING_VERIFICATION',
  latitude: 23.794,
  longitude: 90.407,
  locationDescription: 'Opposite the Banani Road 11 bridge, next to the pharmacy',
  organizationName: null,
  photoCount: 2,
  submittedAt: '2026-11-04T06:00:00.000Z',
  updatedAt: '2026-11-04T06:00:00.000Z',
};

/**
 * Elements that stick out past the right or left edge of the screen. Pages may hide overflow,
 * so a missing scrollbar is not enough: cut-off text is just as broken. Decorative shapes
 * (aria-hidden) are allowed to bleed off the edge.
 */
async function offScreen(page: Page) {
  // Measure the settled layout, not a panel that is still sliding in.
  await page.waitForFunction(() =>
    document.getAnimations().every((animation) => animation.playState !== 'running'),
  );
  await page.waitForTimeout(100);
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll('body *')]
      .filter((element) => {
        if (element.closest('[aria-hidden="true"], .maplibregl-map, .sr-only')) return false;
        const box = element.getBoundingClientRect();
        return box.width > 0 && box.height > 0 && (box.right > width + 1 || box.left < -1);
      })
      .map((element) => `<${element.tagName.toLowerCase()}> ${element.textContent?.slice(0, 40)}`)
      .slice(0, 5);
  });
}

// Narrower than most phones in use, so anything that fits here fits on them too.
test.use({ viewport: { width: 360, height: 780 } });

test.beforeEach(async ({ page }) => {
  await page.route('https://tiles.openfreemap.org/**', (route) => route.abort());
  await mockApi(page, {
    ...signedOut,
    'GET /reports': () => ({
      status: 200,
      body: {
        success: true,
        data: [report],
        meta: { requestId: 'req-e2e', total: 1, totalPages: 1 },
      },
    }),
    'GET /categories': () => ok([CATEGORY]),
  });
});

for (const path of [
  '/en',
  '/bn',
  '/en/reports',
  '/bn/reports',
  '/en/about',
  '/en/how-it-works',
  '/bn/how-it-works',
  '/en/privacy',
  '/en/terms',
  '/en/contact',
  '/en/sign-in',
  '/bn/register',
]) {
  test(`${path} fits a narrow phone screen`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    if (path === '/en' || path.endsWith('/reports')) {
      await expect(page.getByText(report.title).first()).toBeVisible();
    }
    expect(await offScreen(page)).toEqual([]);
  });
}

test('the phone menu fits the screen', async ({ page }) => {
  await page.goto('/bn');
  await page.getByRole('button', { name: 'মেনু খুলুন' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(await offScreen(page)).toEqual([]);
});

import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { alertWithText, mockApi, ok, signedOut, user, WCAG_TAGS, type Handler } from './mock-api';

const googleOn: Record<string, Handler> = {
  ...signedOut,
  'GET /auth/options': () => ok({ google: true }),
};

const signedInWith = (methods: {
  password: boolean;
  google: { email: string; linkedAt: string } | null;
}): Record<string, Handler> => ({
  'GET /auth/me': () => ok({ user, csrfToken: 'c', mfa: 'none' }),
  'GET /auth/mfa': () => ok({ enabled: false, required: false, backupCodesRemaining: 0 }),
  'GET /auth/sessions': () => ok([]),
  'GET /users/me/organizations': () => ok([]),
  'GET /users/me/sign-in-methods': () => ok({ ...methods, googleAvailable: true }),
});

const LINKED = { email: 'rahima@gmail.example', linkedAt: '2026-12-11T06:00:00.000Z' };

async function axe(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(results.violations).toEqual([]);
}

test.describe('Continue with Google', () => {
  test('sign-in offers Google and keeps the page the visitor wanted', async ({ page }) => {
    await mockApi(page, googleOn);
    await page.goto('/en/sign-in?next=/reports/new');
    const button = page.getByRole('link', { name: 'Continue with Google' });
    await expect(button).toBeVisible();
    const href = new URL((await button.getAttribute('href')) ?? '');
    expect(href.pathname).toBe('/api/v1/auth/google/start');
    expect(Object.fromEntries(href.searchParams)).toEqual({
      locale: 'en',
      next: '/reports/new',
    });
    await expect(page.getByRole('separator')).toHaveText('or use your email');
    await axe(page);
  });

  test('register offers Google in Bangla', async ({ page }) => {
    await mockApi(page, googleOn);
    await page.goto('/bn/register');
    const button = page.getByRole('link', { name: 'Google দিয়ে চালিয়ে যান' });
    await expect(button).toBeVisible();
    expect(new URL((await button.getAttribute('href')) ?? '').searchParams.get('locale')).toBe(
      'bn',
    );
    await axe(page);
  });

  test('the button stays hidden while Google is switched off', async ({ page }) => {
    await mockApi(page, { ...signedOut, 'GET /auth/options': () => ok({ google: false }) });
    await page.goto('/en/sign-in');
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Continue with Google' })).toHaveCount(0);
  });

  test('explains why a Google sign-in did not finish', async ({ page }) => {
    await mockApi(page, googleOn);
    await page.goto('/en/sign-in?google=cancelled');
    await expect(alertWithText(page, 'Google sign-in was cancelled.')).toBeVisible();
    await page.goto('/bn/sign-in?google=other_google_account');
    await expect(alertWithText(page, 'অন্য একটি Google অ্যাকাউন্টের সঙ্গে যুক্ত')).toBeVisible();
    // Unknown values are ignored.
    await page.goto('/en/sign-in?google=<script>');
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByRole('alert').filter({ hasText: /Google/ })).toHaveCount(0);
  });

  test('a Google-only account can ask for a link to set a password', async ({ page }) => {
    let resetFor = '';
    await mockApi(page, {
      ...signedInWith({ password: false, google: LINKED }),
      'POST /auth/forgot-password': (route) => {
        resetFor = (route.request().postDataJSON() as { email: string }).email;
        return ok({ accepted: true }, 202);
      },
    });
    await page.goto('/en/account');
    await expect(page.getByRole('heading', { name: 'Sign-in methods' })).toBeVisible();
    await expect(page.getByText('Google is connected')).toBeVisible();
    await expect(page.getByText(LINKED.email)).toBeVisible();
    await expect(page.getByText('Set a password before you can disconnect Google.')).toBeVisible();
    await expect(page.getByLabel('Current password')).toHaveCount(0);
    await axe(page);

    await page.getByRole('button', { name: 'Email me a link to set a password' }).click();
    await expect(
      page
        .getByRole('status')
        .filter({ hasText: `A link to set your password is on its way to ${user.email}.` }),
    ).toBeVisible();
    expect(resetFor).toBe(user.email);
  });

  test('an account with a password can disconnect Google', async ({ page }) => {
    let linked: typeof LINKED | null = LINKED;
    await mockApi(page, {
      ...signedInWith({ password: true, google: LINKED }),
      'GET /users/me/sign-in-methods': () =>
        ok({ password: true, google: linked, googleAvailable: true }),
      'DELETE /users/me/sign-in-methods/google': () => {
        linked = null;
        return ok({ accepted: true });
      },
    });
    await page.goto('/en/account');
    await expect(page.getByLabel('Current password')).toBeVisible();
    await page.getByRole('button', { name: 'Disconnect Google' }).click();
    await expect(
      page.getByRole('status').filter({ hasText: 'Google has been disconnected.' }),
    ).toBeVisible();
    await expect(page.getByText(/Google is not connected/)).toBeVisible();
  });
});

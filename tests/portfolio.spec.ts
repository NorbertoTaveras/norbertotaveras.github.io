import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = ['/', '/work', '/work/professional', '/work/personal', '/work/open-source', '/experience', '/about', '/lab', '/contact', '/work/fintech-app', '/work/sideapp-01'];

for (const route of routes) {
  test(`${route} renders without overflow or serious accessibility violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact ?? ''));
    expect(serious).toEqual([]);
  });
}

test('mobile menu reports state and closes after navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile navigation is covered by the mobile project.');

  await page.goto('/');
  const trigger = page.locator('button[aria-controls="mobile-nav-panel"]');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  const mobileDialog = page.getByRole('dialog', { name: 'Mobile navigation' });
  await mobileDialog.getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeHidden();
});

test('contact actions are live assets', async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Static destinations are viewport-independent.');

  await page.goto('/contact');
  await expect(page.getByRole('link', { name: 'Email Me' })).toHaveAttribute('href', 'mailto:nmtaveras@outlook.com');
  const response = await request.get('/resume.pdf');
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/pdf');
});

test('reduced motion removes entrance movement and transition time', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Reduced-motion behavior is viewport-independent.');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const state = await page.locator('main > div').first().evaluate((element) => ({
    opacity: getComputedStyle(element).opacity,
    transform: getComputedStyle(element).transform,
    buttonDuration: getComputedStyle(document.querySelector('.button-primary')!).transitionDuration,
  }));

  expect(state.opacity).toBe('1');
  expect(state.transform).toBe('none');
  expect(state.buttonDuration).toBe('0s');
});

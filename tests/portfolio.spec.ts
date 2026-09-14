import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { pageDefinitions } from '../src/data/site';

const routes = [...pageDefinitions.map(({ path }) => path), '/not-found'];

for (const route of routes) {
  test(`${route} renders without overflow or serious accessibility violations`, async ({ page }) => {
    const browserErrors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') browserErrors.push(message.text());
    });
    page.on('pageerror', (error) => browserErrors.push(error.message));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact ?? ''));
    expect(serious).toEqual([]);
    expect(browserErrors).toEqual([]);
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

test('representative layouts stay overflow-safe at every parity width', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'This matrix explicitly controls its own viewport.');

  const widths = [1440, 1280, 1024, 768, 390, 320];
  const responsiveRoutes = ['/', '/work', '/work/professional', '/work/personal', '/work/open-source', '/experience', '/about', '/lab', '/contact', '/work/fintech-app'];

  for (const width of widths) {
    await page.setViewportSize({ width, height: width >= 768 ? 1000 : 844 });
    for (const route of responsiveRoutes) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      expect(overflow, `${route} overflowed at ${width}px`).toBe(false);
    }
  }
});

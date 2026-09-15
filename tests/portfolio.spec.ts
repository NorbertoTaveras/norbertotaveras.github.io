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

test('local previews do not initialize production analytics or visitor tracking', async ({ page }) => {
  const trackingRequests: string[] = [];
  page.on('request', (request) => {
    if (/googletagmanager\.com|ipapi\.co|emailjs\./.test(request.url())) trackingRequests.push(request.url());
  });

  await page.goto('/');

  await expect(page.locator('#google-tag-script')).toHaveCount(0);
  expect(await page.evaluate(() => window.gtag)).toBeUndefined();
  expect(trackingRequests).toEqual([]);
});

test('every page tells search engines not to index it', async ({ page }) => {
  for (const route of ['/', '/work', '/about', '/work/coop-live', '/not-found']) {
    await page.goto(route);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive');
  }
});

test('top-level pages retain the full navigation', async ({ page }, testInfo) => {
  for (const route of ['/', '/work', '/experience', '/about', '/contact']) {
    await page.goto(route);

    if (testInfo.project.name === 'mobile') {
      await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeVisible();
    } else {
      await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
    }
    await expect(page.getByTestId('compact-header')).toHaveCount(0);
  }
});

test('Work subsection pages use compact navigation and preserve page hierarchy', async ({ page }) => {
  const subsections = [
    ['/work/professional', 'Professional Work'],
    ['/work/personal', 'Personal Projects'],
    ['/work/open-source', 'Open Source'],
  ] as const;

  for (const [route, title] of subsections) {
    await page.goto(route);
    const compactHeader = page.getByTestId('compact-header');
    await expect(compactHeader).toBeVisible();
    await expect(compactHeader.getByRole('link', { name: 'Norberto Taveras home' })).toBeVisible();
    await expect(compactHeader.getByRole('link', { name: 'Open resume PDF' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /navigation menu/i })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Back to Work' })).toHaveAttribute('href', '/work');
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toHaveCount(0);

    const backLinkBox = await page.getByRole('link', { name: 'Back to Work' }).boundingBox();
    const titleBox = await page.getByRole('heading', { level: 1, name: title }).boundingBox();
    expect(backLinkBox).not.toBeNull();
    expect(titleBox).not.toBeNull();
    const hierarchyGap = titleBox!.y - backLinkBox!.y - backLinkBox!.height;
    expect(hierarchyGap).toBeGreaterThanOrEqual(28);
    expect(hierarchyGap).toBeLessThanOrEqual(36);
  }
});

test('detail pages use only category-aware compact navigation', async ({ page }) => {
  const details = [
    ['/work/coop-live', 'Back to Professional Work', '/work/professional'],
    ['/work/sideapp-01', 'Back to Personal Projects', '/work/personal'],
    ['/work/compose-nav-transitions', 'Back to Open Source', '/work/open-source'],
    ['/lab/future-experiment', 'Back to Lab', '/lab'],
  ] as const;

  for (const [route, label, parent] of details) {
    await page.goto(route);
    const compactHeader = page.getByTestId('compact-header');
    await expect(compactHeader).toBeVisible();
    await expect(compactHeader.getByRole('link', { name: 'Open resume PDF' })).toBeVisible();
    await expect(compactHeader.getByRole('link', { name: label })).toHaveCount(0);
    await expect(page.getByRole('link', { name: label })).toHaveAttribute('href', parent);
    await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /navigation menu/i })).toHaveCount(0);
    await expect(page.getByRole('navigation', { name: 'Social links' })).toBeVisible();

    const contentTop = await page.locator('main > div').first().evaluate((content) => content.getBoundingClientRect().top);
    expect(contentTop).toBeGreaterThanOrEqual(120);
    expect(contentTop).toBeLessThan(170);

    if (route.startsWith('/work/')) {
      const backNavigationBox = await page.getByTestId('detail-back-navigation').boundingBox();
      const typeLabelBox = await page.locator('main .eyebrow').first().boundingBox();
      expect(backNavigationBox).not.toBeNull();
      expect(typeLabelBox).not.toBeNull();
      expect(Math.abs(backNavigationBox!.x - typeLabelBox!.x)).toBeLessThan(1);
      const hierarchyGap = typeLabelBox!.y - backNavigationBox!.y - backNavigationBox!.height;
      expect(hierarchyGap).toBeGreaterThanOrEqual(24);
      expect(hierarchyGap).toBeLessThanOrEqual(32);
    }
  }
});

test('the detail Resume CTA keeps the far-right header position', async ({ page }, testInfo) => {
  await page.goto('/work');
  const normalResume = await page.getByRole('link', { name: 'Open resume PDF' }).boundingBox();

  await page.goto('/work/coop-live');
  const detailResume = await page.getByTestId('compact-header').getByRole('link', { name: 'Open resume PDF' }).boundingBox();

  expect(normalResume).not.toBeNull();
  expect(detailResume).not.toBeNull();
  expect(Math.abs(detailResume!.width - normalResume!.width)).toBeLessThan(1);
  if (testInfo.project.name === 'mobile') {
    const viewportWidth = page.viewportSize()!.width;
    expect(Math.abs(viewportWidth - detailResume!.x - detailResume!.width - 24)).toBeLessThan(1);
  } else {
    expect(Math.abs(detailResume!.x - normalResume!.x)).toBeLessThan(1);
  }
});

test('a featured case study returns to the Work page it was opened from', async ({ page }) => {
  await page.goto('/work');
  await page.locator('a[href="/work/coop-live"]').first().click();

  const backLink = page.getByRole('link', { name: 'Back to Work' });
  await expect(backLink).toHaveAttribute('href', '/work');
  await backLink.click();

  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Work' })).toBeVisible();
});

test('the Work page links to the complete Open Source catalog', async ({ page }) => {
  await page.goto('/work');
  await page.getByRole('link', { name: 'View All Open Source' }).click();

  await expect(page).toHaveURL(/\/work\/open-source$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Open Source' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'lantern' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View lantern documentation' })).toHaveAttribute(
    'href',
    'https://norbertotaveras.github.io/lantern/',
  );
  await expect(page.getByRole('link', { name: 'View lantern on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/NorbertoTaveras/lantern',
  );
  await expect(page.getByRole('heading', { name: 'compose-nav-transitions' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'room-inspector' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'ktor-auth-bearer' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Back to Work' })).toHaveAttribute('href', '/work');
  await expect(page.getByTestId('compact-header')).toBeVisible();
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

test('the Home hero begins with the headline and balanced top spacing', async ({ page }) => {
  await page.goto('/');

  const headline = page.getByRole('heading', {
    level: 1,
    name: /Senior Android Engineer building scalable, polished mobile experiences/i,
  });
  await expect(headline).toBeVisible();
  await expect(page.getByText('Senior Android Engineer · Miami, FL')).toHaveCount(0);
  expect(await headline.evaluate((element) => element.parentElement?.firstElementChild === element)).toBe(true);

  await expect.poll(async () => (await headline.boundingBox())?.y ?? Number.POSITIVE_INFINITY).toBeLessThanOrEqual(120);
  const headlineBox = await headline.boundingBox();
  expect(headlineBox).not.toBeNull();
  expect(headlineBox!.y).toBeGreaterThanOrEqual(104);
  expect(headlineBox!.y).toBeLessThanOrEqual(120);
});

test('Experience role year ranges remain on one line', async ({ page }) => {
  await page.goto('/experience');

  for (const label of ['2022 - Present', '2019 - 2022']) {
    const date = page.locator('time').filter({ hasText: label });
    await expect(date).toBeVisible();
    const wraps = await date.evaluate((element) => element.scrollWidth > element.clientWidth);
    expect(wraps).toBe(false);
  }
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

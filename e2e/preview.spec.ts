import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const examples = [
  ['tractor-horsepower', ['20', '20', '80'], 'Estimated engine power: 30 hp'],
  ['tractor-loan', ['12000', '0', '12'], 'Monthly payment: 1,000'],
  ['operating-cost', ['2', '4', '100', '1000', '2'], 'Total per hour: 20'],
  ['pto-compatibility', ['25', '20', '540', '540', '1', '1', '6 spline', '6 spline'], 'Shaft profile: matches entered requirement'],
] as const;

for (const [slug, values, result] of examples) {
  test(slug, async ({ page }) => {
    await page.goto('/tools/' + slug);
    for (const [index, value] of values.entries()) await page.locator('form input').nth(index).fill(value);
    await page.getByRole('button', { name: 'Calculate' }).click();
    await expect(page.getByRole('main').getByRole('status')).toContainText(result);
  });
}

test('service lookup labels absent schedules and returns recorded capacity', async ({ page }) => {
  await page.goto('/tools/service-lookup');
  await page.getByLabel('Tractor brand').selectOption('Kubota');
  await page.getByRole('combobox', { name: 'Tractor model', exact: true }).selectOption('kubota-bx2380');
  await page.getByLabel('Tractor and market').selectOption('kubota-bx2380/us-brochure');
  await page.getByRole('button', { name: 'Look up data' }).click();
  await expect(page.getByRole('main').getByRole('status')).toContainText('Fuel tank: 25 L');
  await expect(page.getByRole('main').getByRole('status')).toContainText('Verified service intervals unavailable.');
  await page.getByLabel('Tractor and market').selectOption('kubota-bx2380/us-operator-manual');
  await page.getByRole('button', { name: 'Look up data' }).click();
  await expect(page.getByRole('main').getByRole('status')).toContainText('first service at 50 hours');
  await expect(page.getByRole('link', { name: /BX1880.*U.S. operator manual/ })).toBeVisible();
});

test('preview has no broken internal links and blocks indexing', async ({ page, request }) => {
  const checked = new Set<string>();
  const pending = ['/'];
  for (const path of pending) {
    if (checked.has(path)) continue;
    checked.add(path);
    expect((await page.goto(path))?.status(), path).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(new URL(canonical ?? '').href).toBe(new URL(path.split('?')[0], 'https://globaltractorguide.com').href);
    const links = await page.locator('a[href^="/"]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')!.split('#')[0]));
    pending.push(...links);
  }
  expect(checked.size).toBe(77);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('<loc>');
  expect((await request.get('/tools/unlisted')).status()).toBe(404);
  await page.goto('/models/kubota-bx2380');
  const breadcrumb = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '{}');
  expect(breadcrumb.itemListElement.at(-1).item).toBe('https://globaltractorguide.com/models/kubota-bx2380');
});

for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]] as const) {
  test(name + ' accessibility and screenshots', async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const [label, path] of [['home', '/'], ['tool', '/tools/tractor-horsepower'], ['model', '/models/kubota-bx2380']]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
      await page.screenshot({ path: 'docs/screenshots/' + name + '-' + label + '.jpg', fullPage: true, quality: 86 });
    }
  });
}

test('invalid loan term shows an error and clears the prior result', async ({ page }) => {
  await page.goto('/tools/tractor-loan');
  await page.getByLabel('Financed amount', { exact: true }).fill('12000');
  await page.getByLabel('Annual percentage rate (%)', { exact: true }).fill('0');
  await page.getByLabel('Term in months', { exact: true }).fill('12');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.getByRole('main').getByRole('status')).toContainText('1,000');
  await page.getByLabel('Term in months', { exact: true }).fill('12.5');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.getByRole('main').getByRole('alert')).toContainText('1 to 600 months');
  await expect(page.getByRole('main').getByRole('status', { includeHidden: true })).toBeEmpty();
});

test('homepage search and catalogue filters return the correct models', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('img', { name: 'John Deere 6155R tractor' })).toBeVisible();
  await expect.poll(() => page.getByRole('img', { name: 'John Deere 6155R tractor' }).evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.getByRole('searchbox', { name: 'Tractor make or model' }).fill('Kubota BX 2380');
  await page.getByRole('search', { name: 'Find a tractor model' }).getByRole('button', { name: 'Search' }).click();
  await expect(page.getByText('1 model found')).toBeVisible();
  await page.getByRole('link', { name: 'Kubota BX2380' }).click();
  await expect(page.getByRole('heading', { name: 'Kubota BX2380' })).toBeVisible();
  await page.goto('/models?market=CA&brand=KIOTI');
  await expect(page.getByText('3 models found')).toBeVisible();
  await expect(page.getByRole('link', { name: 'KIOTI CS2220H' })).toBeVisible();
  await page.goto('/models?q=unmatched-model');
  await expect(page.getByText('0 models found')).toBeVisible();
  await page.getByRole('link', { name: 'Clear filters' }).click();
  await expect(page.getByText('32 models found')).toBeVisible();
});

test('tablet layout fits the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(820);
  await page.screenshot({ path: 'docs/screenshots/tablet-home.jpg', fullPage: true, quality: 86 });
});

test('tractor loan compares two quotes with a financed fee', async ({ page }) => {
  await page.goto('/tools/tractor-loan');
  await page.getByLabel('Financed amount', { exact: true }).fill('12000');
  await page.getByLabel('Annual percentage rate (%)', { exact: true }).fill('0');
  await page.getByLabel('Term in months', { exact: true }).fill('12');
  await page.getByText('Compare a second financing offer').click();
  await page.getByLabel('Offer B financed amount').fill('12000');
  await page.getByLabel('Offer B annual percentage rate (%)').fill('0');
  await page.getByLabel('Offer B term in months').fill('24');
  await page.getByLabel('Offer B financed fee').fill('240');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.getByRole('main').getByRole('status')).toContainText('Offer B monthly payment: 510');
  await expect(page.getByRole('main').getByRole('status')).toContainText('Difference in total repayment (B minus A): 240');
});

test('contact page offers email and explains how to report corrections', async ({ page }) => {
  await page.goto('/policy/contact');
  await expect(page.getByRole('link', { name: 'info@globaltractorguide.com' })).toHaveAttribute('href', 'mailto:info@globaltractorguide.com');
  await expect(page.locator('main form')).toHaveCount(0);
  await page.goto('/policy/privacy');
  await expect(page.getByRole('heading', { name: 'Calculators and email' })).toBeVisible();
  await expect(page.getByRole('main')).not.toContainText('contact form');
});

test('matches Deere service guides by PIN and clears results when the input changes', async ({ page }) => {
  await page.goto('/tools/service-lookup');
  await page.getByLabel('Tractor brand').selectOption('John Deere');
  await page.getByRole('combobox', { name: 'Tractor model', exact: true }).selectOption('john-deere-2025r');
  await page.getByLabel('Tractor and market').selectOption('pin/2025R');
  const pin = page.getByLabel('Tractor PIN or eight-character serial suffix');
  await pin.fill('1LV2025RCHH100001');
  await page.getByRole('button', { name: 'Look up data' }).click();
  await expect(page.getByRole('main').getByRole('status')).toContainText('Engine oil with filter: 2.7 L');
  await expect(page.getByRole('main').getByRole('status')).toContainText('M806418');
  await expect(page.getByRole('link', { name: 'Find the matching John Deere operator manual' })).toBeVisible();
  expect(page.url()).not.toContain('HH100001');

  await pin.fill('HH100000');
  await page.getByRole('button', { name: 'Look up data' }).click();
  await expect(page.getByRole('main').getByRole('status')).toContainText('Engine oil with filter: 3.2 L');
  await pin.fill('unknown');
  await page.getByRole('button', { name: 'Look up data' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'does not match' })).toBeVisible();
  await expect(page.locator('.results')).toBeEmpty();
});

test('recall lookup links to manufacturer confirmation and handles uncovered models', async ({ page }) => {
  await page.goto('/tools/tractor-recall-lookup');
  const model = page.getByLabel('John Deere tractor model');
  await model.selectOption('1025R');
  await expect(page.getByRole('main').getByRole('status')).toContainText('24-377');
  await expect(page.getByRole('link', { name: 'Check your PIN with John Deere' })).toBeVisible();
  await model.selectOption('4052R');
  await expect(page.getByRole('main').getByRole('status')).toContainText('400381–403424');
  await model.selectOption('other');
  await expect(page.getByRole('main').getByRole('status')).toContainText('No matching notice in our records');
  await expect(page.getByRole('main').getByRole('status')).not.toContainText('24-377');
});


test('service lookup filters configurations by brand and model and supports expanded coverage', async ({ page }) => {
  await page.goto('/tools/service-lookup');
  const brand = page.getByLabel('Tractor brand');
  const model = page.getByRole('combobox', { name: 'Tractor model', exact: true });
  const configuration = page.getByLabel('Tractor and market');
  await expect(model).toBeDisabled();
  await brand.selectOption('Kubota');
  for (const [slug, capacity] of [['kubota-bx1880', '3'], ['kubota-bx2380', '3.3'], ['kubota-bx2680', '4']]) {
    await model.selectOption(slug);
    await expect(configuration.locator('option[value^="pin/"]')).toHaveCount(0);
    await configuration.selectOption(slug + '/us-operator-manual');
    await page.getByRole('button', { name: 'Look up data' }).click();
    await expect(page.getByRole('main').getByRole('status')).toContainText('Engine oil with filter: ' + capacity + ' L');
  }
  await brand.selectOption('John Deere');
  await expect(configuration).toBeDisabled();
  await expect(page.locator('.results')).toBeEmpty();
  for (const [name, serial] of [['1023E', 'HJ100001'], ['1026R', 'HJ200001']]) {
    await model.selectOption('john-deere-' + name.toLowerCase());
    await configuration.selectOption('pin/' + name);
    await page.getByLabel('Tractor PIN or eight-character serial suffix').fill(serial);
    await page.getByRole('button', { name: 'Look up data' }).click();
    await expect(page.getByRole('main').getByRole('status')).toContainText('Engine oil filter: M806418');
    await expect(page.getByRole('main').getByRole('status')).toContainText('JJ' + (name === '1023E' ? '117914' : '202259'));
  }
});

test('model specifications consolidate sources and show licensed photos where available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const slug of ['john-deere-1025r', 'massey-ferguson-135', 'solis-26-hst', 'kubota-l2502']) {
    const response = await page.goto('/models/' + slug);
    expect(response?.ok()).toBe(true);
    await expect(page.locator('.spec-table a')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Technical sources' })).toHaveCount(1);
    const urls = await page.locator('#technical-sources a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(urls.length).toBeGreaterThan(0);
    expect(new Set(urls).size).toBe(urls.length);
    const photo = page.locator('.model-photo img');
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator('.model-photo figcaption').getByRole('link')).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }

  await page.goto('/models/kubota-bx2380');
  await expect(page.locator('.model-photo')).toHaveCount(0);
  await expect(page.locator('.spec-table a')).toHaveCount(0);
  await expect(page.locator('#technical-sources').getByRole('link').first()).toBeVisible();
});

test('ownership content surfaces source-scoped Workmaster service figures and recall coverage', async ({ page }) => {
  await page.goto('/comparisons/new-holland-workmaster-35-vs-new-holland-workmaster-40');
  await expect(page.getByRole('heading', { name: 'Gear and hydrostatic PTO ratings' })).toBeVisible();
  await expect(page.getByRole('table').getByText('32 PTO hp')).toBeVisible();

  await page.goto('/manuals');
  await expect(page.getByText('Serial applicability: LSM0W40RCP0014022 and after')).toBeVisible();
  await page.goto('/tools/service-lookup');
  await page.getByLabel('Tractor brand').selectOption('New Holland');
  await page.getByRole('combobox', { name: 'Tractor model', exact: true }).selectOption('new-holland-workmaster-40');
  const configuration = page.getByLabel('Tractor and market');
  await expect(configuration.locator('option[value="new-holland-workmaster-40/us-92157413"]')).toContainText('fluid capacities, service intervals, manual');
  await configuration.selectOption('new-holland-workmaster-40/us-92157413');
  await page.getByRole('button', { name: 'Look up data' }).click();
  await expect(page.getByRole('main').getByRole('status')).toContainText('Engine oil with filter: 5.5 L');
  await expect(page.getByRole('main').getByRole('status')).toContainText('every 300 hours');

  await page.goto('/tools/tractor-recall-lookup');
  await expect(page.getByRole('link', { name: /CPSC 24-377/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /CPSC 20-706/ })).toBeVisible();
});

test('www permanently redirects to the canonical host with path and query intact', async ({ request }) => {
  const response = await request.get('/models?brand=Kubota&market=US', {
    headers: { host: 'www.globaltractorguide.com' },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe('https://globaltractorguide.com/models?brand=Kubota&market=US');
});

test('Kubota ownership pages and the manual directory show document editions', async ({ page }) => {
  await page.goto('/models/kubota-bx23s');
  await expect(page.getByRole('heading', { name: 'Buying a BX23S with a backhoe' })).toBeVisible();
  await expect(page.getByRole('link', { name: /operator manual.*K2992-7121-8/ })).toBeVisible();
  await expect(page.getByRole('row', { name: /Engine oil with filter/ })).toContainText('3.3 L');
  await page.goto('/manuals');
  await expect(page.getByRole('link', { name: /LX4020 operator manual.*6F170-6313-2/ })).toHaveCount(2);
});

test('footer shares the canonical page and falls back to a selectable link', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => { throw new DOMException('Permission denied', 'NotAllowedError'); } },
    });
  });
  await page.goto('/models?q=Kubota');
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByText(/© \d{4} Global Tractor Guide/)).toBeVisible();
  await expect(footer.getByRole('button', { name: 'WhatsApp' })).toBeVisible();
  await expect(footer.getByRole('button', { name: 'Text message' })).toBeVisible();
  await footer.getByRole('button', { name: 'More apps' }).click();
  await expect(footer.getByRole('status')).toContainText('Copy the link');
  await expect(footer.getByRole('textbox', { name: 'Page link' })).toHaveValue('https://globaltractorguide.com/models');
  await footer.getByRole('button', { name: 'Copy link' }).click();
  await expect(footer.getByRole('status')).toContainText('Select and copy');
});

import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test, after } from 'node:test';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ headless: true });
after(() => browser.close());
const pages = ['index.html', 'catalog.html', 'product.html', 'order.html', 'favorites.html', 'cart.html', 'account.html'];

async function withPage(file, check) {
    const page = await browser.newPage();
    page.setDefaultTimeout(3000);
    try {
        await page.goto(new URL('../' + file, import.meta.url).href);
        await check(page);
    } finally { await page.close(); }
}

test('every internal page offers a breadcrumb link to its parent', async () => {
    for (const file of pages.slice(1)) {
        await withPage(file, async page => {
            const breadcrumbs = page.getByRole('navigation', { name: 'Хлебные крошки' });
            assert.equal(await breadcrumbs.count(), 1);
            assert.equal(await breadcrumbs.locator('span').count(), 1);
            await breadcrumbs.locator('a').click();
            assert.ok(page.url().endsWith(file === 'product.html' ? 'catalog.html' : 'index.html'));
        });
    }
});

test('all headers link once to each top-level page', async () => {
    const expected = ['index.html', 'catalog.html', 'order.html', '#contacts', 'favorites.html', 'cart.html', 'account.html'];
    for (const file of pages) {
        await withPage(file, async page => {
            const links = await page.locator('.site-header a').evaluateAll(items => items.map(a => a.getAttribute('href')));
            assert.deepEqual(links, expected);
        });
    }
});

test('contact link opens the footer of the current page on mobile', () => withPage('catalog.html', async page => {
    await page.setViewportSize({ width: 375, height: 800 });
    const toggle = page.getByRole('button', { name: 'Меню' });
    await toggle.click();
    await page.getByRole('navigation', { name: 'Основная навигация' }).getByRole('link', { name: 'Контакты' }).click();
    assert.ok(page.url().endsWith('catalog.html#contacts'));
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    const footer = page.locator('#contacts');
    assert.equal(await footer.getByRole('link', { name: 'Telegram @AntonXer' }).getAttribute('href'), 'https://t.me/AntonXer');
    assert.equal(await footer.getByRole('link', { name: 'antonmister6@gmail.com' }).getAttribute('href'), 'mailto:antonmister6@gmail.com');
}));

test('cross-page link reaches and highlights the catalog comparison', () => withPage('index.html', async page => {
    await page.locator('.aside-info a[href="catalog.html#comparison"]').click();
    assert.ok(page.url().endsWith('catalog.html#comparison'));
    assert.equal(await page.locator('#comparison').evaluate(el => el.matches(':target')), true);
    assert.equal(await page.locator('#comparison').evaluate(el => getComputedStyle(el).outlineStyle), 'dashed');
}));

test('each page provides a distinct document title and description', async () => {
    const titles = new Set();
    const descriptions = new Set();
    for (const file of pages) {
        await withPage(file, async page => {
            titles.add(await page.title());
            descriptions.add(await page.locator('meta[name="description"]').getAttribute('content'));
        });
    }
    assert.equal(titles.size, pages.length);
    assert.equal(descriptions.size, pages.length);
});

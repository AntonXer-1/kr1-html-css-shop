import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test, after } from 'node:test';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ headless: true });
after(() => browser.close());
const pages = ['index.html', 'catalog.html', 'order.html', 'contacts.html', 'favorites.html', 'cart.html', 'account.html'];
async function open(name, check, width = 1280) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
        await page.goto(new URL('../' + name, import.meta.url).href);
        await check(page);
    } finally { await page.close(); }
}
test('navigation reaches all top-level routes with unique page titles', () => open('index.html', async page => {
    const titles = new Set();
    for (const file of pages) {
        await page.locator('.site-header a[href="' + file + '"]').click();
        assert.ok(page.url().endsWith(file));
        titles.add(await page.title());
        assert.equal(await page.locator('main').count(), 1);
        assert.equal(await page.locator('.site-header [aria-current="page"]').getAttribute('href'), file);
    }
    assert.equal(titles.size, pages.length);
}));
test('standalone form validates and never transmits data', () => open('order.html', async page => {
    const errors = [];
    const outbound = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => { if (request.method() === 'POST' || /^https?:/.test(request.url())) outbound.push(request.url()); });
    await page.locator('[type="submit"]').click();
    assert.equal(await page.locator('#email').getAttribute('aria-invalid'), 'true');
    assert.equal(await page.locator('#success-message').isVisible(), false);
    await page.locator('#name').fill('Антон Чернышев');
    await page.locator('#email').fill('anton@example.com');
    await page.locator('#phone').fill('+7 (900) 123-45-67');
    await page.locator('#topic').selectOption('consultation');
    await page.locator('#agreement').check();
    await page.locator('[type="submit"]').click();
    assert.equal(await page.locator('#success-message').isVisible(), true);
    assert.equal(await page.locator('#email').inputValue(), '');
    assert.equal(await page.locator('[aria-invalid="true"]').count(), 0);
    assert.deepEqual(outbound, []);
    assert.deepEqual(errors, []);
}));
test('modal reopens without stale errors and keeps chosen product', () => open('index.html', async page => {
    await page.locator('.product-card__button').first().click();
    await page.locator('[type="submit"]').click();
    assert.ok(await page.locator('[aria-invalid="true"]').count() > 0);
    await page.keyboard.press('Escape');
    await page.locator('.product-card__button').nth(1).click();
    assert.equal(await page.locator('[aria-invalid="true"]').count(), 0);
    assert.equal(await page.locator('#selected-product').inputValue(), 'Мышь Motion');
}));
test('catalog grid and navigation flex are used for real layout', () => open('catalog.html', async page => {
    assert.equal(await page.locator('.products-grid').evaluate(el => getComputedStyle(el).display), 'grid');
    assert.equal(await page.locator('.site-nav__list').evaluate(el => getComputedStyle(el).display), 'flex');
    const boxes = await page.locator('.product-card').evaluateAll(cards => cards.map(el => el.getBoundingClientRect().x));
    assert.equal(new Set(boxes).size, 3);
}));
test('all pages fit narrow viewport without horizontal overflow', async () => {
    for (const file of pages) {
        await open(file, async page => {
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), file);
        }, 375);
    }
});
test('demo cannot submit when JavaScript is unavailable', async () => {
    const page = await browser.newPage({ javaScriptEnabled: false });
    const outbound = [];
    page.on('request', req => { if (req.method() === 'POST') outbound.push(req.url()); });
    try {
        await page.goto(new URL('../order.html', import.meta.url).href);
        assert.equal(await page.locator('[type="submit"]').isEnabled(), false);
        await page.locator('#name').fill('Тест');
        await page.locator('#name').press('Enter');
        assert.deepEqual(outbound, []);
    } finally { await page.close(); }
});
test('a failed second submission clears the previous success notice', () => open('order.html', async page => {
    await page.locator('#name').fill('Тест');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#phone').fill('+7 (900) 123-45-67');
    await page.locator('#topic').selectOption('consultation');
    await page.locator('#agreement').check();
    await page.locator('[type="submit"]').click();
    assert.equal(await page.locator('#success-message').isVisible(), true);
    await page.locator('[type="submit"]').click();
    assert.equal(await page.locator('#success-message').isVisible(), false);
}));

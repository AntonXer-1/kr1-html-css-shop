import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:8145/";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [375, 1440]) {
    const p = await browser.newPage({ viewport: { width, height: 840 } });
    p.setDefaultTimeout(4500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const loc = (s) => p.locator(s);
    async function go(path) {
      await p.goto(base + path);
      await p.waitForSelector("h1");
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path,
      );
    }
    async function menu(key) {
      if (width < 920) await p.click(".site-nav-toggle");
      await p.click('.site-nav a[href="' + key + '.html"]');
    }
    await go("index.html");
    await p.click(".theme-toggle");
    await p.click("text=Заказать");
    await p.waitForSelector("dialog[open]");
    await p.keyboard.press("Escape");
    await menu("catalog");
    await p.waitForSelector("#catalog-search");
    assert.equal(await loc("article").count(), 9);
    await p.fill("#catalog-search", "мышь");
    assert.equal(await loc("article").count(), 1);
    await p.click("[type=reset]");
    await p.selectOption(".sorting select", "asc");
    assert.equal(
      await loc("article").first().getAttribute("data-product-id"),
      "link",
    );
    await p.click("article[data-product-id=motion] .product-card__link");
    await p.click("[data-favorite]");
    await p.click("text=В корзину");
    await menu("catalog");
    await p.waitForSelector(".recent");
    await go("cart.html");
    await p.fill("#promo", "SHOP10");
    await p.click("text=Применить");
    await loc("[name=delivery]").last().check();
    assert.match(
      (await loc("[data-cart-total]").innerText()).replace(/\s/g, ""),
      /2591/,
    );
    await p.click("[aria-label^=Увеличить]");
    await go("favorites.html");
    assert.equal(await loc("article").count(), 1);
    await go("account.html");
    await p.fill("#register-name", "testshop");
    await p.fill("#register-password", "demo-only-123");
    await p.click("text=Создать аккаунт");
    await p.click("text=Выйти");
    await menu("cart");
    await p.waitForSelector("text=Корзина пуста");
    await menu("account");
    await p.fill("#login-name", "testshop");
    await p.fill("#login-password", "demo-only-123");
    await p.click("text=Войти");
    await p.waitForSelector("text=Выйти");
    await menu("cart");
    await p.waitForSelector("[data-cart-total]");
    await go("catalog.html");
    await p.click("text=Очистить историю");
    await go("product.html?id=quiet");
    await loc("figure img").evaluate((image) => image.decode());
    assert.ok(await loc("figure img").evaluate((i) => i.naturalWidth > 0));
    await p.click("text=Оставить заявку");
    assert.match(await loc("#selected-product").inputValue(), /Quiet/);
    await p.fill("#name", "Антон");
    await p.fill("#email", "test@example.org");
    await p.fill("#phone", "+7 (900) 000-00-00");
    await p.selectOption("#topic", "product");
    await p.check("#agreement");
    await p.click("#submit-order");
    await p.waitForSelector("text=Поля проверены");
    assert.equal(await loc("html").getAttribute("data-theme"), "dark");
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await p.close();
  }
} finally {
  await browser.close();
}

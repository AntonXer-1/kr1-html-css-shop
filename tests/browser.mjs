import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:5173/";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [375, 1440]) {
    const p = await browser.newPage({ viewport: { width, height: 840 } });
    p.setDefaultTimeout(4500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error" && !m.text().includes("Failed to load resource"))
        errors.push(m.text());
    });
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
      await p.click('.site-nav a[href$="/' + key + '"]');
    }
    await go("");
    await go("catalog/1");
    assert.match(await loc("h1").innerText(), /Quiet/);
    await go("catalog/999");
    assert.match(await loc("h1").innerText(), /Товар не найден/);
    await go("unknown-page");
    assert.match(await loc("h1").innerText(), /404/);
    await go("order");
    await p.click("#submit-order");
    assert.equal(await loc("[role=alert]").count(), 5);
    await p.fill("#email", "bad");
    await p.fill("#phone", "123");
    await p.click("#submit-order");
    await p.waitForSelector("#phone-error");
    await p.waitForSelector("#email-error");
    await p.reload();
    assert.equal(await loc("#phone").inputValue(), "123");
    await p.click("text=Очистить черновик");
    await go("index.html");
    await p.click(".theme-toggle");
    await p.waitForSelector(".preview-link");
    assert.equal(await loc("#popular button").count(), 0);
    assert.equal(await loc(".site-nav a").first().innerText(), "Главное");
    assert.equal(await loc(".site-nav a[href$='#contacts']").count(), 0);
    await loc(".preview-link").first().click();
    await p.waitForSelector(".product-details");
    if (width < 920) await p.click(".site-nav-toggle");
    await loc(".site-nav a").first().click();
    await p.waitForSelector("#popular");
    await menu("catalog");
    if (width < 1024) await p.click(".filter-toggle");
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
    const mouse = loc("article[data-product-id=motion]");
    await mouse.locator(".quantity button").last().click();
    assert.equal(await mouse.locator(".quantity span").innerText(), "2");
    await mouse.locator(".quantity button").first().click();
    await mouse.locator(".quantity button").first().click();
    await mouse.getByText("В корзину", { exact: true }).click();
    assert.equal(await mouse.locator(".quantity span").innerText(), "1");
    await go("cart");
    await p.fill(".shop-list__item input", "Работа");
    await p.click("text=Сохранить комплект");
    await p.getByRole("button", { name: "Удалить", exact: true }).click();
    await p.click("text=Добавить комплект");
    await p.click("text=Удалить комплект");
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
    await go("catalog");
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
    await p.waitForSelector("text=Заявка подготовлена");
    assert.equal(await loc("html").getAttribute("data-theme"), "dark");
    await p.route("**/products.json", (route) =>
      route.fulfill({ status: 503, body: "" }),
    );
    await p.goto(base + "catalog");
    await p.waitForSelector("text=Повторить загрузку");
    await p.unroute("**/products.json");
    await p.click("text=Повторить загрузку");
    if (width < 1024) await p.click(".filter-toggle");
    await p.waitForSelector("#catalog-category");
    await p.selectOption("#catalog-category", "Аудио");
    assert.equal(await loc("article").count(), 2);
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await p.close();
  }
} finally {
  await browser.close();
}

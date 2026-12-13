import { test } from "node:test";
import assert from "node:assert/strict";
import { recordView, selectProducts, totals } from "../src/store.js";
import products from "../public/products.json" with { type: "json" };
test("Все карточки имеют характеристики", () => {
  assert.equal(products.length, 9);
  for (const p of products) assert.ok(p.specs);
});
test("Сортировка после фильтра учитывает скидку", () =>
  assert.deepEqual(
    selectProducts(products, { price_to: 1000 }, "desc").map((p) => p.id),
    ["desk", "link"],
  ));
test("Последние три просмотра без повторов", () => {
  assert.deepEqual(recordView(["a", "b", "c"], "d"), ["d", "a", "b"]);
  assert.deepEqual(recordView(["a", "b"], "b"), ["b", "a"]);
});
test("Скидка не меняет цену доставки", () =>
  assert.deepEqual(totals(2490, true, "courier"), {
    discount: 249,
    delivery: 350,
    total: 2591,
  }));
test("Порог бесплатной доставки после скидок", () => {
  assert.equal(totals(5000, false, "courier").delivery, 0);
  assert.equal(totals(5000, true, "courier").delivery, 350);
  assert.equal(totals(400, true, "pickup").delivery, 0);
});

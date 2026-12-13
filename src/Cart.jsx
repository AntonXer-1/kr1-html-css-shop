import { useState } from "react";
import { products, calculateFinalPrice, formatPrice } from "./data";
import { totals } from "./store";

export function Cart({ cart, adjust }) {
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [method, setMethod] = useState("pickup");
  const items = products.filter((p) => cart[p.id] > 0);
  const subtotal = items.reduce(
    (sum, p) => sum + calculateFinalPrice(p) * cart[p.id],
    0,
  );
  const { discount, delivery, total } = totals(
    subtotal,
    result === "valid",
    method,
  );
  function apply(e) {
    e.preventDefault();
    setResult(code.trim().toUpperCase() === "SHOP10" ? "valid" : "invalid");
  }
  return (
    <>
      <h1>Корзина</h1>
      {items.length === 0 ? (
        <p>
          Корзина пуста. <a href="catalog.html">Открыть каталог</a>
        </p>
      ) : (
        <>
          <ul className="shop-list">
            {items.map((p) => (
              <li className="shop-list__item" key={p.id}>
                <h2>
                  <a href={p.href}>{p.name}</a>
                </h2>
                <p>
                  {formatPrice(calculateFinalPrice(p))} × {cart[p.id]} ={" "}
                  {formatPrice(calculateFinalPrice(p) * cart[p.id])}
                </p>
                <div className="cart-item__controls">
                  <button
                    className="button"
                    aria-label={"Уменьшить количество: " + p.name}
                    disabled={cart[p.id] === 1}
                    onClick={() => adjust(p, -1)}
                  >
                    −
                  </button>
                  {cart[p.id]}
                  <button
                    className="button"
                    aria-label={"Увеличить количество: " + p.name}
                    disabled={cart[p.id] >= 99}
                    onClick={() => adjust(p, 1)}
                  >
                    +
                  </button>
                  <button
                    className="button"
                    onClick={() => adjust(p, -cart[p.id])}
                  >
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="checkout">
            <form onSubmit={apply}>
              <h2>
                <label htmlFor="promo">Промокод</label>
              </h2>
              <p>Код SHOP10 даёт скидку 10% на товары.</p>
              <div className="shop-actions">
                <input
                  className="filters-form__input"
                  id="promo"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setResult("");
                  }}
                />
                <button className="button" type="submit">
                  Применить
                </button>
              </div>
              <p role="status">
                {result === "valid"
                  ? "Скидка применена"
                  : result === "invalid"
                    ? "Такого промокода нет"
                    : ""}
              </p>
            </form>
            <section>
              <h2>Доставка</h2>
              <p>
                Курьер бесплатно при сумме от 5 000 ₽ после скидок. Иначе 350 ₽.
              </p>
              {[
                ["pickup", "Самовывоз бесплатно"],
                ["courier", "Курьер"],
              ].map(([value, label]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={method === value}
                    onChange={() => setMethod(value)}
                  />{" "}
                  {label}
                </label>
              ))}
            </section>
          </div>
          <div aria-live="polite">
            <p>
              Товары — {formatPrice(subtotal)} · Скидка —{" "}
              {formatPrice(discount)} · Доставка — {formatPrice(delivery)}
            </p>
            <p data-cart-total="">Итого: {formatPrice(total)}</p>
          </div>
          <p>Расчёт предварительный. Оплата на сайте недоступна.</p>
          <a href="order.html">Оставить заявку</a>
        </>
      )}
    </>
  );
}

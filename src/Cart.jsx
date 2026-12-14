import { Photo } from "./Products";
import { Link } from "react-router-dom";
import { useState } from "react";
import { calculateFinalPrice, formatPrice } from "./data";
import { totals } from "./store";

export function Cart({ products, cart, adjust, kits, setKits, setCart }) {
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
      <Kits {...{ cart, items, kits, setKits, setCart, products }} />
      {items.length === 0 ? (
        <p>
          Корзина пуста. <Link to="/catalog">Открыть каталог</Link>
        </p>
      ) : (
        <>
          <ul className="shop-list">
            {items.map((p) => (
              <li className="shop-list__item" key={p.id}>
                <Link to={p.href} className="cart-photo">
                  <Photo p={p} />
                </Link>
                <h2>
                  <Link to={p.href}>{p.name}</Link>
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
          <Link to="/order">Оставить заявку</Link>
        </>
      )}
    </>
  );
}

function Kits({ cart, items, kits, setKits, setCart, products }) {
  const [name, rename] = useState("");
  const [info, show] = useState("");
  function saveKit(e) {
    e.preventDefault();
    if (!name.trim() || kits.some((k) => k.name === name.trim()))
      return show("Введите уникальное название");
    setKits([...kits, { name: name.trim(), cart }], "Комплект сохранён");
    rename("");
    show("");
  }
  return (
    <section className="shop-list__item">
      <h2>Мои комплекты</h2>
      {!!items.length && (
        <form className="shop-actions" onSubmit={saveKit}>
          <label>
            Название комплекта{" "}
            <input
              className="filters-form__input"
              value={name}
              onChange={(e) => rename(e.target.value)}
              required
              maxLength={40}
            />
          </label>
          <button className="button">Сохранить комплект</button>
        </form>
      )}
      <span role="status">{info}</span>
      {!kits.length && !items.length && (
        <p>Добавьте товары, чтобы сохранить их вместе.</p>
      )}
      {kits.map((k) => (
        <div key={k.name}>
          <p>
            <strong>{k.name}</strong> ·{" "}
            {products
              .filter((p) => k.cart[p.id])
              .map((p) => p.name + " × " + k.cart[p.id])
              .join(", ")}
          </p>
          <div className="shop-actions">
            <button
              className="button"
              onClick={() => {
                const next = { ...cart };
                for (const p of products)
                  if (k.cart[p.id])
                    next[p.id] = Math.min(99, (cart[p.id] || 0) + k.cart[p.id]);
                setCart(next, "Комплект добавлен");
              }}
            >
              Добавить комплект
            </button>
            <button
              className="button"
              onClick={() =>
                setKits(
                  kits.filter((kit) => kit !== k),
                  "Комплект удалён",
                )
              }
            >
              Удалить комплект
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

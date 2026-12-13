import { useState, useEffect } from "react";
import {
  products,
  details,
  calculateFinalPrice,
  formatPrice,
  createProductSummary,
  calculateDiscount,
} from "./data";
import { selectProducts } from "./store";
import { Filters } from "./Filters";
import { Bundles, Keyboard } from "./Sections";

function Actions({ p, shop }) {
  const marked = shop.favorites.includes(p.id);
  return (
    <div className="shop-actions">
      <button
        className="button"
        data-favorite=""
        data-selected={marked ? "" : undefined}
        aria-pressed={marked}
        onClick={() => shop.toggle(p)}
      >
        {marked ? "В избранном" : "В избранное"}
      </button>
      <button
        className="button"
        disabled={!p.inStock || shop.cart[p.id] >= 99}
        onClick={() => shop.adjust(p, 1)}
      >
        В корзину
      </button>
    </div>
  );
}
export function Cards({ items, shop, order }) {
  return (
    <div className="products-grid">
      {items.map((p) => (
        <article
          key={p.id}
          data-product-id={p.id}
          className={
            "product-card" + (p.id === "quiet" ? " product-card--featured" : "")
          }
        >
          {p.id === "quiet" && (
            <span className="product-card__badge">Популярный</span>
          )}
          <h3 className="product-card__title">{p.name}</h3>
          <p className="product-card__description">
            {details[p.id].description}
          </p>
          <p className="product-card__price">
            {p.discount > 0 && <del>{formatPrice(p.price)}</del>}{" "}
            {formatPrice(calculateFinalPrice(p))}
          </p>
          <div className="product-card__actions">
            <a className="product-card__link" href={p.href}>
              Подробнее
            </a>
            {order ? (
              <button
                className="button button--primary"
                onClick={() => order(p)}
              >
                Заказать
              </button>
            ) : (
              <a
                className="button button--primary"
                href={"order.html?id=" + p.id}
              >
                Заявка
              </a>
            )}
          </div>
          <Actions p={p} shop={shop} />
        </article>
      ))}
    </div>
  );
}
export function Catalog({ shop, recent, clear }) {
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("");
  const items = selectProducts(filters, sort);
  useEffect(() => {
    const desk = products.find((p) => p.id === "desk");
    console.log(
      createProductSummary(desk),
      "Скидка",
      formatPrice(calculateDiscount(desk)),
    );
  }, []);
  function apply(e) {
    e.preventDefault();
    setFilters(Object.fromEntries(new FormData(e.currentTarget)));
  }
  return (
    <>
      <h1>Каталог товаров</h1>
      <p>
        <a href="#comparison">Сравнить комплекты</a> ·{" "}
        <a href="index.html#faq">Частые вопросы</a>
      </p>
      {recent.length > 0 && (
        <section className="recent">
          <h2>Недавно смотрели</h2>
          {recent.map((p) => (
            <a key={p.id} href={p.href}>
              {p.name}
            </a>
          ))}
          <button className="button" onClick={clear}>
            Очистить историю
          </button>
        </section>
      )}
      <div className="catalog-layout">
        <Filters
          apply={apply}
          reset={() => {
            setFilters({});
            setSort("");
          }}
        />
        <section className="catalog-products" aria-label="Товары каталога">
          <div className="sorting">
            <p role="status">Найдено товаров: {items.length}</p>
            <label>
              Сортировка{" "}
              <select
                className="filters-form__input"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="">По умолчанию</option>
                <option value="asc">Сначала дешевле</option>
                <option value="desc">Сначала дороже</option>
                <option value="name">По названию</option>
              </select>
            </label>
          </div>
          {items.length === 0 ? (
            <p>Измените запрос или сбросьте фильтры.</p>
          ) : (
            <Cards items={items} shop={shop} />
          )}
        </section>
      </div>
      <Bundles />
    </>
  );
}
export function Product({ p, shop }) {
  if (!p) return <h1>Товар не найден</h1>;
  const d = details[p.id];
  return (
    <>
      <section className="section product-details">
        <h1>{p.name}</h1>
        {p.id === "quiet" && <Keyboard />}
        <p>{d.description}</p>
        <p>{d.overview}</p>
        <p className="product-details__price">
          Цена: {formatPrice(calculateFinalPrice(p))}
        </p>
        <h2 className="product-details__title">Для каких задач подходит</h2>
        <ul>
          {d.uses.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <a className="button button--primary" href={"order.html?id=" + p.id}>
          Оставить заявку
        </a>{" "}
        <a href="#specifications">Характеристики</a>
        <Actions shop={shop} p={p} />
      </section>
      <section className="section" id="specifications">
        <h2>Характеристики товара</h2>
        <table className="product-table">
          <caption>{p.name}</caption>
          <thead className="product-table__head">
            <tr>
              <th className="product-table__cell" scope="col">
                Параметр
              </th>
              <th className="product-table__cell" scope="col">
                Значение
              </th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(d.specs).map(([k, v]) => (
              <tr key={k}>
                <th className="product-table__cell" scope="row">
                  {k}
                </th>
                <td className="product-table__cell">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

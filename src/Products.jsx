import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  getProductStatus,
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
        <ProductCard key={p.id} p={p} shop={shop} order={order} />
      ))}
    </div>
  );
}
export function Catalog({ shop, recent, clear }) {
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("");
  const products = shop.products;
  const items = selectProducts(products, filters, sort);
  useEffect(() => {
    const desk = products.find((p) => p.id === "desk");
    if (desk)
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
        <Link to="/#faq">Частые вопросы</Link>
      </p>
      {recent.length > 0 && (
        <section className="recent">
          <h2>Недавно смотрели</h2>
          {recent.map((p) => (
            <Link key={p.id} to={p.href}>
              {p.name}
            </Link>
          ))}
          <button className="button" onClick={clear}>
            Очистить историю
          </button>
        </section>
      )}
      <div className="catalog-layout">
        <Filters
          categories={[...new Set(products.map((p) => p.category))]}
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
  if (!p)
    return (
      <>
        <h1>Товар не найден</h1>
        <Link to="/catalog">Вернуться в каталог</Link>
      </>
    );
  const d = p;
  return (
    <>
      <section className="section product-details">
        <h1>{p.name}</h1>
        <p>
          {p.category} · {getProductStatus(p)}
        </p>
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
        <Link className="button button--primary" to={"/order?id=" + p.id}>
          Оставить заявку
        </Link>{" "}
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

function ProductCard({ p, shop, order }) {
  return (
    <article
      data-product-id={p.id}
      className={
        "product-card" + (p.id === "quiet" ? " product-card--featured" : "")
      }
    >
      {p.id === "quiet" && (
        <span className="product-card__badge">Популярный</span>
      )}
      <h3 className="product-card__title">{p.name}</h3>
      <p className="product-card__description">{p.description}</p>
      <small>
        {p.category} · {getProductStatus(p)}
      </small>
      <p className="product-card__price">
        {p.discount > 0 && <del>{formatPrice(p.price)}</del>}{" "}
        {formatPrice(calculateFinalPrice(p))}
      </p>
      <div className="product-card__actions">
        <Link className="product-card__link" to={p.href}>
          Подробнее
        </Link>
        {order ? (
          <button className="button button--primary" onClick={() => order(p)}>
            Заказать
          </button>
        ) : (
          <Link className="button button--primary" to={"/order?id=" + p.id}>
            Заявка
          </Link>
        )}
      </div>
      <Actions p={p} shop={shop} />
    </article>
  );
}

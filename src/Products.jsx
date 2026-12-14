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

export function Photo({ p }) {
  return (
    <span className="photo">
      <img
        alt={p.name}
        src={import.meta.env.BASE_URL + "images/" + p.id + ".jpg"}
        loading="lazy"
      />
    </span>
  );
}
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
      {shop.cart[p.id] ? (
        <div
          className="quantity"
          role="group"
          aria-label={"В корзине: " + p.name}
        >
          <button
            type="button"
            aria-label={"Уменьшить количество: " + p.name}
            onClick={() => shop.adjust(p, -1)}
          >
            −
          </button>
          <span>{shop.cart[p.id]}</span>
          <button
            type="button"
            aria-label={"Увеличить количество: " + p.name}
            disabled={!p.inStock || shop.cart[p.id] >= 99}
            onClick={() => shop.adjust(p, 1)}
          >
            +
          </button>
        </div>
      ) : (
        <button
          className="button button--primary"
          disabled={!p.inStock}
          onClick={() => shop.adjust(p, 1)}
        >
          В корзину
        </button>
      )}
    </div>
  );
}
export function Cards({ items, shop, preview }) {
  return (
    <div className="products-grid">
      {items.map((p) => (
        <ProductCard key={p.id} p={p} shop={shop} preview={preview} />
      ))}
    </div>
  );
}
export function Catalog({ shop, recent, clear }) {
  const [show, setShow] = useState(false);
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
        <div className="filter-wrap">
          <button
            className="button filter-toggle"
            aria-expanded={show}
            onClick={() => setShow(!show)}
          >
            {show ? "Скрыть фильтры" : "Поиск и фильтры"}
          </button>
          <Filters
            categories={[...new Set(products.map((p) => p.category))]}
            apply={apply}
            reset={() => {
              setFilters({});
              setSort("");
            }}
          />
        </div>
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
        <Photo p={p} />
        <div>
          <h1>{p.name}</h1>
          <p>
            {p.category} · {getProductStatus(p)}
          </p>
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
          <Actions shop={shop} p={p} />
          <p className="detail-links">
            <Link to={"/order?id=" + p.id}>Оставить заявку</Link>{" "}
            <a href="#specifications">Характеристики</a>
          </p>
        </div>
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
        {p.id === "quiet" && <Keyboard />}
      </section>
    </>
  );
}

function ProductCard({ p, shop, preview }) {
  return (
    <article
      data-product-id={p.id}
      className={
        "product-card" + (p.id === "quiet" ? " product-card--featured" : "")
      }
    >
      <Link to={p.href} className="photo-link">
        <Photo p={p} />
      </Link>
      {p.id === "quiet" && (
        <span className="product-card__badge">Популярный</span>
      )}
      <h3 className="product-card__title">
        <Link className="product-card__link" to={p.href}>
          {p.name}
        </Link>
      </h3>
      <p className="product-card__description">{p.description}</p>
      <small>
        {p.category} · {getProductStatus(p)}
      </small>
      <p className="product-card__price">
        {p.discount > 0 && <del>{formatPrice(p.price)}</del>}{" "}
        {formatPrice(calculateFinalPrice(p))}
      </p>
      {preview ? (
        <Link className="preview-link" to={p.href}>
          Подробнее <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <Actions p={p} shop={shop} />
      )}
    </article>
  );
}

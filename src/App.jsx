import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { shopAccount } from "./account.js";
import { load, save, recordView } from "./store";
import {
  Routes,
  Route,
  useLocation,
  useParams,
  Navigate,
} from "react-router-dom";
import { getProducts, getProductById } from "./api/productsApi";
import { Account } from "./Account.jsx";
import { Order } from "./Order";
import { Cart } from "./Cart";
import { Cards, Catalog, Product } from "./Products";
import { Intro, Faq, Footer, Brand } from "./Sections";

const pages = {
  index: "Главная",
  catalog: "Каталог",
  order: "Заявка",
  favorites: "Избранное",
  cart: "Корзина",
  account: "Аккаунт",
  product: "Товар",
};

function Header({ page, count }) {
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("shopproject-theme") === "dark";
    } catch {
      return false;
    }
  });
  const [up, setUp] = useState(false);
  const header = useRef(null);
  const button = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      document.documentElement.style.setProperty(
        "--header-height",
        entry.target.offsetHeight + "px",
      ),
    );
    observer.observe(header.current);
    function scroll() {
      setUp(window.scrollY >= 240);
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("shopproject-theme", theme);
    } catch {}
  }, [dark]);
  return (
    <>
      <header
        ref={header}
        className="site-header"
        data-menu-ready=""
        data-menu-open={menu ? "" : undefined}
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            setMenu(false);
            button.current.focus();
          }
        }}
      >
        <div className="site-header__inner">
          <div className="site-header__toolbar">
            <Brand />
            <div className="site-header__controls">
              <button
                className="button theme-toggle"
                aria-label={dark ? "Светлая тема" : "Тёмная тема"}
                title={dark ? "Светлая тема" : "Тёмная тема"}
                onClick={() => {
                  document.documentElement.classList.add("theme-transition");
                  setDark(!dark);
                }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="21"
                  height="21"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  {dark ? (
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" />
                    </>
                  ) : (
                    <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />
                  )}
                </svg>
              </button>
              <button
                ref={button}
                className="button site-nav-toggle"
                aria-controls="site-menu"
                aria-expanded={menu}
                onClick={() => setMenu(!menu)}
              >
                Меню
              </button>
            </div>
          </div>
          <nav
            className="site-nav"
            id="site-menu"
            aria-label="Основная навигация"
            onClick={() => setMenu(false)}
          >
            <ul className="site-nav__list">
              {[
                "catalog",
                "order",
                "contacts",
                "favorites",
                "cart",
                "account",
              ].map((key) => (
                <li className="site-nav__item" key={key}>
                  <Link
                    className={
                      "site-nav__link" +
                      (page === key ? " site-nav__link--active" : "")
                    }
                    aria-current={page === key ? "page" : undefined}
                    to={key === "contacts" ? "#contacts" : "/" + key}
                  >
                    {pages[key] || "Контакты"}
                    {key === "cart" && count > 0 ? " (" + count + ")" : ""}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <a
        className="back-top"
        hidden={!up}
        href="#top"
        aria-label="Наверх"
        onClick={() => document.getElementById("top").focus()}
      >
        ↑
      </a>
    </>
  );
}

function Home({ shop }) {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  return (
    <>
      <Intro />
      <section className="section" id="popular">
        <div className="popular-heading">
          <h2 className="section__title">Популярные товары</h2>
          <Link to="/catalog">Все товары →</Link>
        </div>
        <Cards
          items={shop.products.filter((p) => p.popular)}
          shop={shop}
          order={(p) => {
            setSelected(p);
            dialog.current.showModal();
          }}
        />
      </section>
      <Faq />
      <dialog
        className="order-dialog"
        ref={dialog}
        aria-labelledby="dialog-title"
        onClose={() => setSelected(null)}
      >
        {selected && (
          <Order
            products={shop.products}
            login={shop.login}
            selected={selected}
            close={() => dialog.current.close()}
          />
        )}
      </dialog>
    </>
  );
}

export function App() {
  const [login, change] = useState(shopAccount.activeLogin);
  return (
    <Shop
      key={login ? "user:" + login : "guest"}
      login={login}
      change={change}
    />
  );
}
function Shop({ login, change }) {
  const url = useLocation();
  const page = url.pathname.split("/")[1].replace(".html", "") || "index";
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    setError(false);
    getProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [attempt]);
  useEffect(() => {
    document.title = (pages[page] || "404") + " — ShopProject";
    if (!products) return;
    if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView();
    else {
      window.scrollTo(0, 0);
      document.getElementById("top").focus({ preventScroll: true });
    }
  }, [url, products]);
  const [message, notify] = useState("");
  function useList(name, initial) {
    const key = "shopproject-" + name;
    const [value, setValue] = useState(() => load(login, key, initial));
    function update(next, text) {
      setValue(next);
      notify(
        save(login, key, next)
          ? text
          : "Не удалось сохранить данные в браузере.",
      );
    }
    return [value, update];
  }
  const [cart, setCart] = useList("cart", {});
  const [favorites, setFavorites] = useList("favorites", []);
  const [recent, setRecent] = useList("recent", []);
  function toggle(p) {
    const marked = favorites.includes(p.id);
    setFavorites(
      marked ? favorites.filter((id) => id !== p.id) : [...favorites, p.id],
      p.name + (marked ? " удалено из избранного" : " добавлено в избранное"),
    );
  }
  function adjust(p, delta) {
    const next = { ...cart };
    const qty = Math.min(99, (cart[p.id] || 0) + delta);
    if (qty > 0) next[p.id] = qty;
    else delete next[p.id];
    setCart(next, p.name + " в корзине: " + qty);
  }

  const [kits, setKits] = useList("kits", []);
  const shop = { cart, favorites, toggle, adjust, products, login };
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const id = new URLSearchParams(url.search).get("id");
  const selected = products?.find((p) => p.id === id);
  return (
    <>
      <Header page={page} count={count} />
      <main className="site-main" id="top" tabIndex={-1}>
        {page !== "index" && (
          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <Link className="breadcrumbs__link" to="/">
              Главная
            </Link>
            {page === "catalog" && url.pathname.split("/")[2] ? (
              <>
                <Link className="breadcrumbs__link" to="/catalog">
                  Каталог
                </Link>
                <span className="breadcrumbs__current" aria-current="page">
                  {products?.find(
                    (p) =>
                      String(p.number) === url.pathname.split("/")[2] ||
                      p.id === url.pathname.split("/")[2],
                  )?.name || "Товар"}
                </span>
              </>
            ) : (
              <span className="breadcrumbs__current" aria-current="page">
                {pages[page] || "404"}
              </span>
            )}
          </nav>
        )}
        {error ? (
          <section role="alert">
            <p>Не удалось загрузить каталог.</p>
            <button className="button" onClick={() => retry(attempt + 1)}>
              Повторить загрузку
            </button>
          </section>
        ) : !products ? (
          <p role="status">Загружаем товары…</p>
        ) : (
          <Routes>
            <Route path="/" element={<Home shop={shop} />} />
            <Route
              path="/catalog"
              element={
                <Catalog
                  shop={shop}
                  recent={recent
                    .map((id) => products.find((p) => p.id === id))
                    .filter(Boolean)}
                  clear={() => setRecent([], "История очищена")}
                />
              }
            />
            <Route
              path="/catalog/:productId"
              element={
                <ProductPage
                  shop={shop}
                  remember={(id) => setRecent(recordView(recent, id), "")}
                />
              }
            />
            <Route
              path="/order"
              element={
                <Order
                  key={id}
                  products={products}
                  login={login}
                  selected={selected}
                />
              }
            />
            <Route
              path="/account"
              element={<Account login={login} change={change} />}
            />
            <Route
              path="/cart"
              element={
                <Cart
                  products={products}
                  cart={cart}
                  adjust={adjust}
                  kits={kits}
                  setKits={setKits}
                  setCart={setCart}
                />
              }
            />
            <Route
              path="/favorites"
              element={
                <>
                  <h1>Избранное</h1>
                  {favorites.length ? (
                    <Cards
                      items={products.filter((p) => favorites.includes(p.id))}
                      shop={shop}
                    />
                  ) : (
                    <p>
                      Здесь пока нет товаров.{" "}
                      <Link to="/catalog">Открыть каталог</Link>
                    </p>
                  )}
                </>
              }
            />
            {Object.keys(pages).map((key) => (
              <Route
                key={key}
                path={"/" + key + ".html"}
                element={
                  <Navigate
                    replace
                    to={
                      (key === "index"
                        ? "/"
                        : key === "product"
                          ? "/catalog/" + encodeURIComponent(id || "quiet")
                          : "/" + key + url.search) + url.hash
                    }
                  />
                }
              />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>
      <Footer />
      <p className="shop-status" role="status">
        {message}
      </p>
    </>
  );
}
function NotFoundPage() {
  return (
    <>
      <h1>404 — Страница не найдена</h1>
      <Link to="/catalog">Открыть каталог</Link>
    </>
  );
}
function ProductPage({ shop, remember }) {
  const { productId } = useParams();
  const [item, setItem] = useState(null);
  useEffect(() => {
    let active = true;
    getProductById(productId, shop.products).then((p) => {
      if (!active) return;
      setItem(p);
      if (p) remember(p.id);
      document.title = (p?.name || "Товар не найден") + " — ShopProject";
    });
    return () => {
      active = false;
    };
  }, [productId, shop.products]);
  return item === null ? (
    <p role="status">Загрузка…</p>
  ) : (
    <Product p={item} shop={shop} />
  );
}

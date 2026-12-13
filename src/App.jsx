import { useEffect, useState, useRef } from "react";
import { shopAccount } from "./account.js";
import { load, save, recordView } from "./store";
import { products } from "./data";
import { Account } from "./Account";
import { Order } from "./Order";
import { Cart } from "./Cart";
import { Cards, Catalog, Product } from "./Products";
import { Intro, Faq, Footer } from "./Sections";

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
            <a className="site-header__logo" href="index.html">
              ShopProject
            </a>
            <div className="site-header__controls">
              <button
                className="button theme-toggle"
                onClick={() => {
                  document.documentElement.classList.add("theme-transition");
                  setDark(!dark);
                }}
              >
                {dark ? "Светлая тема" : "Тёмная тема"}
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
                  <a
                    className={
                      "site-nav__link" +
                      (page === key ? " site-nav__link--active" : "")
                    }
                    aria-current={page === key ? "page" : undefined}
                    href={key === "contacts" ? "#contacts" : key + ".html"}
                  >
                    {pages[key] || "Контакты"}
                    {key === "cart" && count > 0 ? " (" + count + ")" : ""}
                  </a>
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
        <h2 className="section__title">Популярные товары</h2>
        <Cards
          items={products.filter((p) => p.popular)}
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
          <Order selected={selected} close={() => dialog.current.close()} />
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
  const [url, setUrl] = useState(() => new URL(location.href));
  const page = url.pathname.split("/").pop().replace(".html", "") || "index";
  const selected = products.find(
    (p) =>
      p.id ===
      (url.searchParams.get("id") ?? (page === "product" ? "quiet" : null)),
  );
  const title =
    page === "product" ? selected?.name || "Товар не найден" : pages[page];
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
  const shop = { cart, favorites, toggle, adjust };
  const count = products.reduce((sum, p) => sum + (cart[p.id] || 0), 0);

  // Обычные ссылки сохраняют свои адреса и открываются в новой вкладке с Cmd/Ctrl.
  useEffect(() => {
    function back() {
      setUrl(new URL(location.href));
    }
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  function navigate(e) {
    const a = e.target.closest("a");
    if (
      !a ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      a.origin !== location.origin ||
      a.getAttribute("href").startsWith("#")
    )
      return;
    e.preventDefault();
    history.pushState(null, "", a.href);
    setUrl(new URL(location.href));
  }
  useEffect(() => {
    document.title = title + " — ShopProject";
    if (page === "product" && selected)
      setRecent(recordView(recent, selected.id), "");
    const fragment = location.hash.slice(1);
    if (fragment) document.getElementById(fragment)?.scrollIntoView();
    else {
      window.scrollTo(0, 0);
      document.getElementById("top").focus({ preventScroll: true });
    }
  }, [url]);

  return (
    <div onClick={navigate}>
      <Header page={page} count={count} />
      <main className="site-main" id="top" tabIndex={-1}>
        {page !== "index" && (
          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <a className="breadcrumbs__link" href="index.html">
              Главная
            </a>
            {page === "product" && (
              <a className="breadcrumbs__link" href="catalog.html">
                Каталог
              </a>
            )}
            <span className="breadcrumbs__current" aria-current="page">
              {title}
            </span>
          </nav>
        )}
        {page === "index" && <Home shop={shop} />}
        {page === "catalog" && (
          <Catalog
            shop={shop}
            recent={recent
              .map((id) => products.find((p) => p.id === id))
              .filter(Boolean)}
            clear={() => setRecent([], "История очищена")}
          />
        )}
        {page === "product" && <Product p={selected} shop={shop} />}
        {page === "order" && <Order key={selected?.id} selected={selected} />}
        {page === "account" && <Account login={login} change={change} />}
        {page === "cart" && <Cart cart={cart} adjust={adjust} />}
        {page === "favorites" && (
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
                <a href="catalog.html">Открыть каталог</a>
              </p>
            )}
          </>
        )}
      </main>
      <Footer />
      <p className="shop-status" role="status">
        {message}
      </p>
    </div>
  );
}

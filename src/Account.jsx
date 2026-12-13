import { Link } from "react-router-dom";
import { useState } from "react";
import { shopAccount } from "./account.js";
export function Account({ login, change }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.elements.username.value
      .trim()
      .normalize("NFC")
      .toLowerCase();
    const password = form.elements.password.value;
    setBusy(true);
    try {
      const error = await shopAccount.enter(
        name,
        password,
        form.dataset.accountForm === "register",
      );
      if (error) setMessage(error);
      else {
        change(name);
        setMessage("");
      }
    } catch {
      setMessage(
        "Не удалось открыть профиль. Проверьте доступ к хранилищу браузера.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="order-section">
      <h1>Аккаунт</h1>
      <p>
        Данные хранятся в этом браузере. Для регистрации придумайте отдельный
        пароль.
      </p>
      {login ? (
        <div className="account-form">
          <h2>{login}</h2>
          <p>
            <Link to="/favorites">Моё избранное</Link> ·{" "}
            <Link to="/cart">Моя корзина</Link>
          </p>
          <button
            className="button"
            onClick={() => {
              shopAccount.logout();
              change(null);
            }}
          >
            Выйти
          </button>
        </div>
      ) : (
        <div data-account-forms="">
          <form
            className="account-form"
            onSubmit={submit}
            data-account-form="login"
          >
            <h2>Вход</h2>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="login-name">
                Логин
              </label>
              <input
                className="order-form__input"
                id="login-name"
                name="username"
                autoComplete="username"
                maxLength="32"
                required
              />
            </div>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="login-password">
                Пароль
              </label>
              <input
                className="order-form__input"
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                maxLength="128"
                required
              />
            </div>
            <button
              className="button button--primary"
              type="submit"
              disabled={busy}
            >
              Войти
            </button>
          </form>
          <form
            className="account-form"
            onSubmit={submit}
            data-account-form="register"
          >
            <h2>Новый аккаунт</h2>
            <p id="register-help">
              Логин от 3 до 32 символов. Подойдут буквы, цифры, точка, дефис и
              подчёркивание. Пароль от 8 символов.
            </p>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="register-name">
                Логин для регистрации
              </label>
              <input
                className="order-form__input"
                id="register-name"
                name="username"
                autoComplete="username"
                minLength="3"
                maxLength="32"
                aria-describedby="register-help"
                required
              />
            </div>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="register-password">
                Новый пароль
              </label>
              <input
                className="order-form__input"
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength="8"
                maxLength="128"
                required
              />
            </div>
            <button
              className="button button--primary"
              type="submit"
              disabled={busy}
            >
              Создать аккаунт
            </button>
          </form>
        </div>
      )}
      <p role="status">{message}</p>
    </section>
  );
}

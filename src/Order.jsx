import { useState } from "react";
import { products } from "./data";
export function Order({ selected, close }) {
  const [done, setDone] = useState(false);
  function check(e) {
    e.preventDefault();
    e.currentTarget.reset();
    setDone(true);
  }
  return (
    <section className="section order-section">
      {close ? (
        <h2 id="dialog-title">Оформление заявки</h2>
      ) : (
        <h1>Оформление заявки</h1>
      )}
      <form
        className="order-form"
        id="order-form"
        onSubmit={check}
        onChange={() => setDone(false)}
      >
        <p className="order-form__note">
          Форма проверяет поля в браузере. Отправка недоступна. Поля со *
          обязательны.
        </p>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="selected-product">
            Интересующий товар
          </label>
          <select
            className="order-form__select"
            id="selected-product"
            name="selected-product"
            defaultValue={selected?.name || ""}
          >
            <option value="">Нужна помощь с выбором</option>
            {products.map((p) => (
              <option key={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="name">
            Имя *
          </label>
          <input
            className="order-form__input"
            id="name"
            name="name"
            type="text"
            minLength="2"
            autoComplete="name"
            required
          />
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="email">
            E-mail *
          </label>
          <input
            className="order-form__input"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="phone">
            Телефон *
          </label>
          <input
            className="order-form__input"
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (900) 000-00-00"
            pattern="^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$"
            aria-describedby="phone-hint"
            required
          />
          <small className="order-form__hint" id="phone-hint">
            Формат: +7 (900) 000-00-00
          </small>
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="date">
            Желаемая дата
          </label>
          <input
            className="order-form__input"
            id="date"
            name="date"
            type="date"
          />
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="topic">
            Тема обращения *
          </label>
          <select
            className="order-form__select"
            id="topic"
            name="topic"
            required
          >
            <option value="">Выберите тему</option>
            <option value="product">Заказ товара</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Доставка</option>
          </select>
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="comment">
            Комментарий
          </label>
          <textarea
            className="order-form__textarea"
            id="comment"
            name="comment"
            rows="3"
            placeholder="Комментарий к заявке"
          ></textarea>
        </div>
        <div className="order-form__field order-form__field--checkbox">
          <input
            className="order-form__input order-form__input--checkbox"
            id="agreement"
            name="agreement"
            type="checkbox"
            required
          />
          <label
            className="order-form__label order-form__label--checkbox"
            htmlFor="agreement"
          >
            Согласен на проверку введённых данных в браузере *
          </label>
        </div>
        <div className="order-form__actions">
          <button
            className="button button--primary"
            id="submit-order"
            type="submit"
          >
            Проверить заявку
          </button>
        </div>
        {close && (
          <button type="button" className="button" onClick={close}>
            Закрыть
          </button>
        )}
      </form>
      {done && <p role="status">Поля проверены. Заявка не отправлена.</p>}
    </section>
  );
}

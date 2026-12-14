import { useState } from "react";
const empty = {
  name: "",
  email: "",
  phone: "",
  date: "",
  topic: "",
  comment: "",
  agreement: false,
  "selected-product": "",
};
export function Order({ selected, close, products, login }) {
  const key = "shopproject-draft:" + JSON.stringify([login, selected?.id]);
  const initial = { ...empty, "selected-product": selected?.name || "" };
  const [fields, setFields] = useState(() => {
    try {
      return {
        ...initial,
        ...JSON.parse(localStorage.getItem(key)),
        agreement: false,
      };
    } catch {
      return initial;
    }
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  function clear() {
    setFields(initial);
    setErrors({});
    setDone(false);
    try {
      localStorage.removeItem(key);
    } catch {}
  }
  function bind(name) {
    return {
      ...(name === "agreement"
        ? { checked: fields[name] }
        : { value: fields[name] }),
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name]
        ? name + "-error"
        : name === "phone"
          ? "phone-hint"
          : undefined,
      onChange: (e) => {
        const next = {
          ...fields,
          [name]: name === "agreement" ? e.target.checked : e.target.value,
        };
        setFields(next);
        setDone(false);
        setErrors({ ...errors, [name]: null });
        try {
          localStorage.setItem(
            key,
            JSON.stringify({ ...next, agreement: false }),
          );
        } catch {}
      },
    };
  }
  function check(e) {
    e.preventDefault();
    const issues = {};
    if (fields.name.trim().length < 2)
      issues.name = "Укажите имя от двух символов.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      issues.email = "Укажите адрес вида name@example.ru.";
    if (!/^(\+7|8)\d{10}$/.test(fields.phone.replace(/[\s()-]/g, "")))
      issues.phone = "Введите номер из 11 цифр с +7 или 8.";
    if (!fields.topic) issues.topic = "Выберите тему обращения.";
    if (!fields.agreement)
      issues.agreement = "Подтвердите согласие на обработку данных.";
    if (Object.keys(issues).length) {
      setErrors(issues);
      e.currentTarget.elements[Object.keys(issues)[0]].focus();
      return;
    }
    clear();
    setDone(true);
  }
  return (
    <section className="section order-section">
      {close ? (
        <h2 id="dialog-title">Оформление заявки</h2>
      ) : (
        <h1>Оформление заявки</h1>
      )}
      <form className="order-form" id="order-form" onSubmit={check} noValidate>
        <p className="order-form__note">
          Черновик хранится в этом браузере. Для отправки свяжитесь с нами через
          контакты внизу страницы. Поля со * обязательны.
        </p>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="selected-product">
            Интересующий товар
          </label>
          <select
            className="order-form__select"
            id="selected-product"
            name="selected-product"
            {...bind("selected-product")}
          >
            <option value="">Нужна помощь с выбором</option>
            {products.map((p) => (
              <option key={p.id}>{p.name}</option>
            ))}
          </select>
          {errors["selected-product"] && (
            <p role="alert" id="selected-product-error">
              {errors["selected-product"]}
            </p>
          )}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="name">
            Имя *
          </label>
          <input
            className="order-form__input"
            id="name"
            name="name"
            {...bind("name")}
            type="text"
            minLength="2"
            autoComplete="name"
            required
          />
          {errors["name"] && (
            <p role="alert" id="name-error">
              {errors["name"]}
            </p>
          )}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="email">
            E-mail *
          </label>
          <input
            className="order-form__input"
            id="email"
            name="email"
            {...bind("email")}
            type="email"
            autoComplete="email"
            required
          />
          {errors["email"] && (
            <p role="alert" id="email-error">
              {errors["email"]}
            </p>
          )}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="phone">
            Телефон *
          </label>
          <input
            className="order-form__input"
            id="phone"
            name="phone"
            {...bind("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (900) 000-00-00"

            aria-describedby="phone-hint"
            required
          />
          <small className="order-form__hint" id="phone-hint">
            Формат: +7 (900) 000-00-00
          </small>
          {errors["phone"] && (
            <p role="alert" id="phone-error">
              {errors["phone"]}
            </p>
          )}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="date">
            Желаемая дата
          </label>
          <input
            className="order-form__input"
            id="date"
            name="date"
            {...bind("date")}
            type="date"
          />
          {errors["date"] && (
            <p role="alert" id="date-error">
              {errors["date"]}
            </p>
          )}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="topic">
            Тема обращения *
          </label>
          <select
            className="order-form__select"
            id="topic"
            name="topic"
            {...bind("topic")}
            required
          >
            <option value="">Выберите тему</option>
            <option value="product">Заказ товара</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Доставка</option>
          </select>
          {errors["topic"] && (
            <p role="alert" id="topic-error">
              {errors["topic"]}
            </p>
          )}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="comment">
            Комментарий
          </label>
          <textarea
            className="order-form__textarea"
            id="comment"
            name="comment"
            {...bind("comment")}
            rows="3"
            placeholder="Комментарий к заявке"
          ></textarea>
          {errors["comment"] && (
            <p role="alert" id="comment-error">
              {errors["comment"]}
            </p>
          )}
        </div>
        <div className="order-form__field order-form__field--checkbox">
          <input
            className="order-form__input order-form__input--checkbox"
            id="agreement"
            name="agreement"
            {...bind("agreement")}
            type="checkbox"
            required
          />
          <label
            className="order-form__label order-form__label--checkbox"
            htmlFor="agreement"
          >
            Согласен на обработку введённых данных в браузере *
          </label>
          {errors["agreement"] && (
            <p role="alert" id="agreement-error">
              {errors["agreement"]}
            </p>
          )}
        </div>
        <div className="order-form__actions">
          <button
            className="button button--primary"
            id="submit-order"
            type="submit"
          >
            Подготовить заявку
          </button>
        </div>
        <button type="button" className="button" onClick={clear}>
          Очистить черновик
        </button>
        {close && (
          <button type="button" className="button" onClick={close}>
            Закрыть
          </button>
        )}
      </form>
      {done && <p role="status">Заявка подготовлена. Данные не отправлены.</p>}
    </section>
  );
}

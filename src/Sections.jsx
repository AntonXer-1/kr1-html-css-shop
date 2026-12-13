import { Link } from "react-router-dom";
export function Intro() {
  return (
    <>
      <section className="hero">
        <h1 className="hero__title">Электроника и аксессуары</h1>
        <p className="hero__description">
          Клавиатуры, мыши и аксессуары для работы за компьютером.
        </p>
        <Link className="button button--primary" to="/catalog">
          Открыть каталог
        </Link>
      </section>
      <section className="section" id="advantages">
        <h2 className="section__title">Преимущества магазина</h2>
        <ul>
          <li>Понятные описания товаров</li>
          <li>Таблица характеристик</li>
          <li>Удобная навигация</li>
        </ul>
      </section>
    </>
  );
}
export function Faq() {
  return (
    <>
      <section className="section faq" id="faq" aria-labelledby="faq-title">
        <h2 className="section__title" id="faq-title">
          Частые вопросы
        </h2>
        <details className="faq__item">
          <summary className="faq__question">
            Можно ли купить товары на этом сайте?
          </summary>
          <p className="faq__answer">
            Оплата через сайт недоступна. В корзине можно собрать список товаров
            и посмотреть общую стоимость.
          </p>
        </details>
        <details className="faq__item">
          <summary className="faq__question">Куда отправляется заявка?</summary>
          <p className="faq__answer">
            Никуда. Форма проверяет заполнение полей в браузере, но не
            отправляет и не сохраняет данные на сервере.
          </p>
        </details>
        <details className="faq__item">
          <summary className="faq__question">
            Где подобрать комплект для рабочего места?
          </summary>
          <p className="faq__answer">
            Откройте{" "}
            <Link to="/catalog#comparison">
              сравнение комплектов в каталоге
            </Link>
            . Кнопка «Подробнее» у каждой карточки ведёт к её описанию.
          </p>
        </details>
      </section>
      <aside className="aside-info">
        <h2 className="aside-info__title">Помощь с выбором</h2>
        <p>Посмотрите готовые сочетания товаров и их общую стоимость.</p>
        <Link to="/catalog#comparison">Сравнение комплектов</Link> ·{" "}
        <a href="#popular">Популярные товары</a>
      </aside>
    </>
  );
}
export function Footer() {
  return (
    <>
      <footer className="site-footer" id="contacts">
        <div className="site-footer__inner">
          <p>
            <strong>ShopProject</strong> · Электроника и аксессуары
          </p>
          <p>© 2026 · Чернышев Антон Дмитриевич · ЭФБО-02-25</p>
          <address className="site-footer__contacts">
            <a href="https://t.me/AntonXer">
              Telegram <span>@AntonXer</span>
            </a>
            <a href="mailto:antonmister6@gmail.com">antonmister6@gmail.com</a>
          </address>
        </div>
      </footer>
    </>
  );
}
export function Bundles() {
  return (
    <>
      <section className="section" id="comparison">
        <h2 className="section__title">Комплекты для рабочего места</h2>
        <div
          className="table-scroll"
          role="region"
          aria-label="Сравнение комплектов"
          tabIndex="0"
        >
          <table className="product-table product-table--comparison">
            <caption className="product-table__caption">
              Во все комплекты входят{" "}
              <Link to="/catalog/1">клавиатура Quiet</Link> и
              <Link to="/catalog/2">мышь Motion</Link>.
            </caption>
            <thead className="product-table__head">
              <tr>
                <th className="product-table__cell" scope="col">
                  Параметр
                </th>
                <th className="product-table__cell" scope="col">
                  Базовый
                </th>
                <th className="product-table__cell" scope="col">
                  Работа за столом
                </th>
                <th className="product-table__cell" scope="col">
                  Видеовстречи
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="product-table__cell" scope="row">
                  Что добавлено
                </th>
                <td className="product-table__cell">
                  Только клавиатура и мышь
                </td>
                <td className="product-table__cell">
                  <Link to="/catalog/6">Коврик Desk</Link>
                </td>
                <td className="product-table__cell">
                  <Link to="/catalog/3">Наушники Focus</Link> и{" "}
                  <Link to="/catalog/4">веб-камера View</Link>
                </td>
              </tr>
              <tr>
                <th className="product-table__cell" scope="row">
                  Для каких задач
                </th>
                <td className="product-table__cell">
                  Документы и работа в браузере
                </td>
                <td className="product-table__cell">
                  Работа с мышью на общей поверхности
                </td>
                <td className="product-table__cell">
                  Звонки с видео и микрофоном
                </td>
              </tr>
              <tr>
                <th className="product-table__cell" scope="row">
                  Общая стоимость
                </th>
                <td className="product-table__cell">7 480 ₽</td>
                <td className="product-table__cell">8 470 ₽</td>
                <td className="product-table__cell">17 460 ₽</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
export function Keyboard() {
  return (
    <>
      <figure className="product-details__figure">
        <img
          className="product-details__image"
          src={import.meta.env.BASE_URL + "images/keyboard.svg"}
          srcSet={[384, 640, 1280]
            .map(
              (w) =>
                import.meta.env.BASE_URL +
                "images/keyboard-" +
                w +
                ".webp " +
                w +
                "w",
            )
            .join(", ")}
          sizes="(min-width: 688px) 640px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
          width="640"
          height="220"
          alt="Схематичное изображение клавиатуры Quiet"
        />
        <figcaption className="product-details__caption">
          Схема раскладки клавиатуры.
        </figcaption>
      </figure>
    </>
  );
}

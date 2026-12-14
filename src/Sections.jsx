import { Link } from "react-router-dom";
export function Brand() {
  return (
    <Link className="site-header__logo" to="/">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        aria-hidden="true"
      >
        <path d="M3 9 16 2l13 7-13 7zM3 9v14l13 7 13-7V9M16 16v14M10 5l13 7v7" />
      </svg>
      ShopProject
    </Link>
  );
}
export function Intro() {
  return (
    <section className="hero">
      <div>
        <h1 className="hero__title">Всё для рабочего стола</h1>
        <p className="hero__description">
          Клавиатуры, мыши и наушники для работы дома и в офисе.
        </p>
        <Link className="button button--primary" to="/catalog">
          Открыть каталог <span aria-hidden="true">→</span>
        </Link>
      </div>
      <img
        src={import.meta.env.BASE_URL + "images/work.jpg"}
        alt="Деревянный стол с ноутбуком, лампой и клавиатурой"
        width="1536"
        height="1024"
      />
    </section>
  );
}
export function Faq() {
  return (
    <section className="section faq" id="faq">
      <h2>Частые вопросы</h2>
      <details className="faq__item">
        <summary className="faq__question">
          Что выбрать для видеозвонков?
        </summary>
        <p>
          Для индивидуальных звонков подойдут наушники Focus со съёмным
          микрофоном. Если предпочитаете настольный микрофон, у Voice есть
          кнопка отключения звука. Для видео можно добавить камеру View.
        </p>
      </details>
      <details className="faq__item">
        <summary className="faq__question">
          Как собрать и сохранить комплект?
        </summary>
        <p>
          Добавьте товары в корзину, выберите количество и введите название в
          разделе «Мои комплекты». Сохранённые наборы доступны в этом браузере.
          Для начала можно{" "}
          <Link to="/catalog#comparison">сравнить три готовых комплекта</Link>.
        </p>
      </details>
      <details className="faq__item">
        <summary className="faq__question">
          Как рассчитывается доставка?
        </summary>
        <p>
          Самовывоз бесплатный. Курьерская доставка стоит 350 ₽, а при сумме от
          5 000 ₽ после скидок — бесплатно.
        </p>
      </details>
      <details className="faq__item">
        <summary className="faq__question">
          Как уточнить наличие и условия заказа?
        </summary>
        <p>
          Напишите нам в <a href="https://t.me/AntonXer">Telegram</a> или по{" "}
          <a href="mailto:antonmister6@gmail.com">почте</a>. Укажите название
          товара и количество. Онлайн-оплата недоступна.
        </p>
      </details>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="site-footer__inner">
        <div>
          <Brand />
          <p>
            Электроника и аксессуары
            <br />
            для рабочего места
          </p>
        </div>
        <nav aria-label="Разделы магазина">
          <strong>Магазин</strong>
          <Link to="/catalog">Каталог</Link>
          <Link to="/catalog#comparison">Сравнить комплекты</Link>
          <Link to="/#faq">Частые вопросы</Link>
        </nav>
        <nav aria-label="Покупателю">
          <strong>Покупателю</strong>
          <Link to="/account">Аккаунт</Link>
          <Link to="/favorites">Избранное</Link>
          <Link to="/cart">Корзина</Link>
        </nav>
        <address>
          <strong>Контакты</strong>
          <a href="https://t.me/AntonXer">Telegram · @AntonXer</a>
          <a href="mailto:antonmister6@gmail.com">antonmister6@gmail.com</a>
        </address>
        <small>© 2026 ShopProject · Все права защищены</small>
      </div>
    </footer>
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

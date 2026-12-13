export function Filters({ apply, reset, categories }) {
  return (
    <aside className="catalog-filters" aria-labelledby="filters-title">
      <h2 className="catalog-filters__title" id="filters-title">
        Фильтры
      </h2>
      <form
        className="filters-form"
        onInput={apply}
        onSubmit={apply}
        onReset={reset}
      >
        <div>
          <label className="filters-form__label" htmlFor="catalog-search">
            Поиск по названию
          </label>
          <input
            className="filters-form__input"
            id="catalog-search"
            type="search"
            name="search"
          />
        </div>
        <div>
          <label className="filters-form__label" htmlFor="catalog-category">
            Категория
          </label>
          <select
            className="filters-form__input"
            id="catalog-category"
            name="category"
          >
            <option value="all">Все товары</option>
            <option value="popular">Популярные</option>
            <option value="new">Новинки</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <fieldset className="filters-form__group">
          <legend className="filters-form__legend">Цена</legend>
          <div className="filters-form__prices">
            <div>
              <label className="filters-form__label" htmlFor="price-from">
                Цена от
              </label>
              <input
                className="filters-form__input"
                id="price-from"
                type="number"
                name="price_from"
                min="0"
                placeholder="0"
              />
            </div>
            <div>
              <label className="filters-form__label" htmlFor="price-to">
                Цена до
              </label>
              <input
                className="filters-form__input"
                id="price-to"
                type="number"
                name="price_to"
                min="0"
                placeholder="5000"
              />
            </div>
          </div>
        </fieldset>
        <div className="filters-form__actions">
          <button className="button button--primary" type="submit">
            Применить
          </button>
          <button
            className="button button--secondary"
            type="reset"
            name="clear_filters"
          >
            Сбросить
          </button>
        </div>
      </form>
    </aside>
  );
}

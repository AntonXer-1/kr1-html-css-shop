(() => {
    const favoritesKey = 'shopproject-favorites';
    const cartKey = 'shopproject-cart';
    const maxQuantity = 99;
    const fallback = {};
    const status = document.querySelector('[data-shop-status]');
    const favoritesList = document.querySelector('[data-favorites]');
    const cartList = document.querySelector('[data-cart]');
    const total = document.querySelector('[data-cart-total]');
    const cards = [...document.querySelectorAll('.product-card[data-product-id]')];

    function readStorage(key, initial) {
        const login = shopAccount.activeLogin();
        const fallbackKey = login ? key + ':' + login : key;
        if (Object.hasOwn(fallback, fallbackKey)) return fallback[fallbackKey];
        try {
            const saved = login ? shopAccount.getList(login, key) : JSON.parse(localStorage.getItem(key));
            return saved ?? initial;
        } catch {
            return initial;
        }
    }

    function saveStorage(key, value) {
        const login = shopAccount.activeLogin();
        const fallbackKey = login ? key + ':' + login : key;
        try {
            if (login) shopAccount.setList(login, key, value);
            else localStorage.setItem(key, JSON.stringify(value));
            delete fallback[fallbackKey];
        } catch {
            fallback[fallbackKey] = value;
            return false;
        }
        return true;
    }

    function getFavorites() {
        const stored = readStorage(favoritesKey, []);
        return Array.isArray(stored) ? stored : [];
    }

    function getCart() {
        const stored = readStorage(cartKey, {});
        return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
    }

    function getQuantity(cart, id) {
        const quantity = cart[id];
        return Number.isInteger(quantity) && quantity > 0 ? Math.min(quantity, maxQuantity) : 0;
    }

    function notify(message, persisted) {
        if (status) {
            status.textContent = persisted ? message : `${message} Хранилище браузера недоступно.`;
        }
    }

    function toggleFavorite(product) {
        const favorites = getFavorites();
        const selected = favorites.includes(product.id);
        const updated = selected ? favorites.filter(id => id !== product.id) : [...favorites, product.id];
        const persisted = saveStorage(favoritesKey, updated);
        updateFavoriteButtons();
        renderFavorites();
        notify(`${product.name}. ${selected ? 'Убрано из избранного.' : 'Добавлено в избранное.'}`, persisted);
    }

    function changeQuantity(product, delta) {
        const cart = getCart();
        const quantity = getQuantity(cart, product.id);
        const updated = delta === null ? 0 : Math.max(0, Math.min(maxQuantity, quantity + delta));
        if (updated === quantity) {
            notify(`Максимум ${maxQuantity} шт. одного товара.`, true);
            return;
        }
        if (updated) cart[product.id] = updated;
        else delete cart[product.id];
        const persisted = saveStorage(cartKey, cart);
        renderCart();
        notify(`${product.name}. ${updated ? `В корзине: ${updated} шт.` : 'Удалено из корзины.'}`, persisted);
    }

    function makeButton(text, handleClick, label) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button button--secondary';
        button.textContent = text;
        if (label) button.setAttribute('aria-label', label);
        button.addEventListener('click', handleClick);
        return button;
    }

    function addProductActions(container, product) {
        const bar = document.createElement('div');
        bar.className = 'shop-actions';
        const favorite = makeButton('В избранное', () => toggleFavorite(product));
        favorite.dataset.favorite = product.id;
        const add = makeButton('В корзину', () => changeQuantity(product, 1));
        add.dataset.addCart = product.id;
        bar.append(favorite, add);
        container.append(bar);
    }

    function updateFavoriteButtons() {
        const favorites = getFavorites();
        document.querySelectorAll('[data-favorite]').forEach(button => {
            const selected = favorites.includes(button.dataset.favorite);
            button.textContent = selected ? 'Убрать из избранного' : 'В избранное';
            button.toggleAttribute('data-selected', selected);
        });
    }

    function buildItem(product) {
        const item = document.createElement('li');
        item.className = 'shop-list__item';
        const title = document.createElement('h2');
        const link = document.createElement('a');
        link.href = product.href;
        link.textContent = product.name;
        title.append(link);
        item.append(title);
        return item;
    }

    function renderFavorites() {
        if (!favoritesList) return;
        const favorites = getFavorites();
        const items = products.filter(product => favorites.includes(product.id)).map(product => {
            const item = buildItem(product);
            const summary = document.createElement('p');
            summary.textContent = formatPrice(calculateFinalPrice(product));
            item.append(summary);
            addProductActions(item, product);
            return item;
        });
        const activeFavorite = favoritesList.contains(document.activeElement) &&
            document.activeElement.dataset.favorite;
        favoritesList.replaceChildren(...items);
        favoritesList.hidden = items.length === 0;
        document.querySelector('[data-favorites-empty]').hidden = items.length > 0;
        updateFavoriteButtons();
        if (activeFavorite) {
            (favoritesList.querySelector('[data-favorite]') ?? document.querySelector('[data-shop-back]')).focus();
        }
    }

    function renderCart() {
        const cart = getCart();
        const count = products.reduce((sum, product) => sum + getQuantity(cart, product.id), 0);
        const badge = document.querySelector('[data-cart-count]');
        badge.textContent = ` (${count})`;
        badge.hidden = count === 0;
        document.querySelectorAll('[data-add-cart]').forEach(button => {
            const quantity = getQuantity(cart, button.dataset.addCart);
            button.textContent = quantity ? `В корзину (${quantity})` : 'В корзину';
        });
        if (!cartList) return;
        let sum = 0;
        const items = [];
        for (const product of products) {
            const quantity = getQuantity(cart, product.id);
            if (!quantity) continue;
            const item = buildItem(product);
            const cost = calculateFinalPrice(product) * quantity;
            sum += cost;
            const line = document.createElement('p');
            line.textContent = `${formatPrice(calculateFinalPrice(product))} × ${quantity} = ${formatPrice(cost)}`;
            const controls = document.createElement('div');
            controls.className = 'cart-item__controls';
            const minus = makeButton('−', () => changeQuantity(product, -1), `Уменьшить количество: ${product.name}`);
            const plus = makeButton('+', () => changeQuantity(product, 1), `Увеличить количество: ${product.name}`);
            const remove = makeButton('Удалить', () => changeQuantity(product, null), `Удалить: ${product.name}`);
            controls.append(minus, plus, remove);
            item.append(line, controls);
            items.push(item);
        }
        const previousLabel = cartList.contains(document.activeElement) && document.activeElement.getAttribute('aria-label');
        cartList.replaceChildren(...items);
        if (previousLabel) {
            const next = [...cartList.querySelectorAll('button')].find(button => button.getAttribute('aria-label') === previousLabel);
            (next ?? cartList.querySelector('button') ?? document.querySelector('[data-shop-back]')).focus();
        }
        total.textContent = `Итого: ${formatPrice(sum)}`;
        document.querySelector('[data-cart-empty]').hidden = items.length > 0;
        cartList.hidden = items.length === 0;
        total.hidden = items.length === 0;
    }

    for (const card of cards) {
        const product = products.find(item => item.id === card.dataset.productId);
        if (product) addProductActions(card, product);
    }
    const detail = document.querySelector('.product-details[data-product-id]:not([hidden])');
    if (detail) {
        const product = products.find(item => item.id === detail.dataset.productId);
        if (product) addProductActions(detail.querySelector('[data-product-actions]'), product);
    }
    const select = document.querySelector('select#selected-product');
    const orderId = new URLSearchParams(location.search).get('id');
    const orderProduct = products.find(item => item.id === orderId);
    if (select && orderProduct) select.value = orderProduct.name;

    function renderShop() {
        const login = shopAccount.activeLogin();
        const accountHint = document.querySelector('[data-shop-account-hint]');
        if (accountHint) {
            accountHint.textContent = login ? 'Аккаунт: ' + login : 'Режим гостя.';
        }
        updateFavoriteButtons();
        renderFavorites();
        renderCart();
    }

    renderShop();
    window.addEventListener('shop-account-change', renderShop);
    window.addEventListener('pageshow', event => {
        if (event.persisted) renderShop();
    });
    window.addEventListener('storage', (event) => {
        if (event.key && event.key !== favoritesKey && event.key !== cartKey &&
            !event.key.startsWith('shopproject-profile:')) return;
        renderShop();
    });

    const filters = document.querySelector('.filters-form');
    if (filters) {
        const { elements } = filters;
        for (const field of elements) field.disabled = false;
        const result = document.querySelector('[data-filter-result]');
        const empty = document.querySelector('[data-filter-empty]');

        function filterProducts() {
            const query = elements.search.value.trim().toLocaleLowerCase('ru');
            const from = elements.price_from.valueAsNumber;
            const to = elements.price_to.valueAsNumber;
            const category = elements.category.value;
            let count = 0;
            for (const card of cards) {
                const product = products.find(item => item.id === card.dataset.productId);
                const price = calculateFinalPrice(product);
                const matchesCategory = category === 'all' || (category === 'popular' && product.popular) ||
                    (category === 'new' && product.isNew);
                const matchesPrice = (Number.isNaN(from) || price >= from) && (Number.isNaN(to) || price <= to);
                card.hidden = !(product.name.toLocaleLowerCase('ru').includes(query) && matchesCategory && matchesPrice);
                if (!card.hidden) count += 1;
            }
            result.textContent = `Найдено товаров: ${count}`;
            empty.hidden = count > 0;
        }

        filters.addEventListener('input', filterProducts);
        filters.addEventListener('submit', event => {
            event.preventDefault();
            filterProducts();
        });
        elements.clear_filters.addEventListener('click', () => {
            filters.reset();
            filterProducts();
        });
        filterProducts();

        // Практика №15. Пример со скидкой в консоли каталога.
        const example = products.find(product => product.discount > 0);
        console.log(createProductSummary(example), 'Скидка:', formatPrice(calculateDiscount(example)));
    }
})();

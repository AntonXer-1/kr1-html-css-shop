// Демонстрационные данные магазина. Цена и скидка хранятся числами.
const products = [
    { id: 'quiet', name: 'Клавиатура Quiet', price: 4990, discount: 0, inStock: true, popular: true, isNew: false, href: 'product.html?id=quiet' },
    { id: 'motion', name: 'Мышь Motion', price: 2490, discount: 0, inStock: true, popular: true, isNew: false, href: 'product.html?id=motion' },
    { id: 'focus', name: 'Наушники Focus', price: 6990, discount: 0, inStock: true, popular: true, isNew: false, href: 'product.html?id=focus' },
    { id: 'view', name: 'Веб-камера View', price: 2990, discount: 0, inStock: true, popular: false, isNew: true, href: 'product.html?id=view' },
    { id: 'hub', name: 'USB-концентратор Hub', price: 1790, discount: 0, inStock: true, popular: false, isNew: true, href: 'product.html?id=hub' },
    { id: 'desk', name: 'Коврик Desk', price: 1100, discount: 10, inStock: true, popular: false, isNew: true, href: 'product.html?id=desk' },
    { id: 'rise', name: 'Подставка для ноутбука Rise', price: 2290, discount: 0, inStock: true, popular: false, isNew: true, href: 'product.html?id=rise' },
    { id: 'link', name: 'Кабель USB-C Link', price: 790, discount: 0, inStock: true, popular: false, isNew: true, href: 'product.html?id=link' },
    { id: 'voice', name: 'Микрофон Voice', price: 3490, discount: 0, inStock: true, popular: false, isNew: true, href: 'product.html?id=voice' },
];

const priceFormatter = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
});

function formatPrice(price) {
    return priceFormatter.format(price);
}

function calculateDiscount(product) {
    return Math.round(product.price * product.discount) / 100;
}

function calculateFinalPrice(product) {
    return product.price - calculateDiscount(product);
}

function getProductStatus(product) {
    return product.inStock && product.price > 0 ? 'В наличии' : 'Недоступен';
}

function createProductSummary(product) {
    return `${product.name} · ${formatPrice(calculateFinalPrice(product))} · ${getProductStatus(product)}`;
}

// Демонстрационные данные магазина. Цена и скидка хранятся числами.
const products = [
    { id: 'quiet', name: 'Клавиатура Quiet', price: 4990, discount: 0, inStock: true, popular: true, isNew: false, href: 'product.html' },
    { id: 'motion', name: 'Мышь Motion', price: 2490, discount: 0, inStock: true, popular: true, isNew: false, href: 'catalog.html#mouse-details' },
    { id: 'focus', name: 'Наушники Focus', price: 6990, discount: 0, inStock: true, popular: true, isNew: false, href: 'catalog.html#headphones-details' },
    { id: 'view', name: 'Веб-камера View', price: 2990, discount: 0, inStock: true, popular: false, isNew: true, href: 'catalog.html#camera-details' },
    { id: 'hub', name: 'USB-концентратор Hub', price: 1790, discount: 0, inStock: true, popular: false, isNew: true, href: 'catalog.html#hub-details' },
    { id: 'desk', name: 'Коврик Desk', price: 1100, discount: 10, inStock: true, popular: false, isNew: true, href: 'catalog.html#mat-details' },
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

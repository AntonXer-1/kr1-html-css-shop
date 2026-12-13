const priceFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(price) {
  return priceFormatter.format(price);
}

export function calculateDiscount(product) {
  return Math.round(product.price * product.discount) / 100;
}

export function calculateFinalPrice(product) {
  return product.price - calculateDiscount(product);
}

export function getProductStatus(product) {
  return product.inStock && product.price > 0 ? "В наличии" : "Недоступен";
}

export function createProductSummary(product) {
  return `${product.name} · ${formatPrice(calculateFinalPrice(product))} · ${getProductStatus(product)}`;
}

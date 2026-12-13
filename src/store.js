import { shopAccount } from "./account.js";
import { calculateFinalPrice } from "./data.js";

export function load(login, key, initial) {
  try {
    const value = login
      ? shopAccount.getList(login, key)
      : JSON.parse(localStorage.getItem(key));
    if (
      value &&
      typeof value === "object" &&
      Array.isArray(value) === Array.isArray(initial)
    )
      return value;
  } catch {}
  return initial;
}
export function save(login, key, value) {
  try {
    if (login) shopAccount.setList(login, key, value);
    else localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function selectProducts(products, filters, sort) {
  const result = products.filter((p) => {
    const price = calculateFinalPrice(p);
    return (
      p.name
        .toLowerCase()
        .includes((filters.search || "").trim().toLowerCase()) &&
      (!filters.category ||
        filters.category === "all" ||
        (filters.category === "new"
          ? p.isNew
          : filters.category === "popular"
            ? p.popular
            : p.category === filters.category)) &&
      price >= Number(filters.price_from || 0) &&
      price <= Number(filters.price_to || Infinity)
    );
  });
  if (sort === "name")
    result.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  if (sort === "asc" || sort === "desc")
    result.sort(
      (a, b) =>
        (calculateFinalPrice(a) - calculateFinalPrice(b)) *
        (sort === "asc" ? 1 : -1),
    );
  return result;
}

export function recordView(ids, id) {
  return [id, ...ids.filter((old) => old !== id)].slice(0, 3);
}

export function totals(subtotal, promo, method) {
  const discount = promo ? Math.round(subtotal * 0.1) : 0;
  const delivery =
    method === "courier" && subtotal > 0 && subtotal - discount < 5000
      ? 350
      : 0;
  return { discount, delivery, total: subtotal - discount + delivery };
}

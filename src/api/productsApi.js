export async function getProducts() {
  const response = await fetch(import.meta.env.BASE_URL + "products.json");
  if (!response.ok) throw new Error("Каталог недоступен");
  const data = await response.json();
  if (
    !Array.isArray(data) ||
    data.some(
      (p) =>
        !p?.id ||
        !p.name ||
        !p.specs ||
        !Array.isArray(p.uses) ||
        !Number.isFinite(p.price),
    )
  )
    throw new Error("Ошибка данных каталога");
  return data;
}
export async function getProductById(productId, items) {
  const products = items ?? (await getProducts());
  return products.find(
    (p) => String(p.number) === productId || p.id === productId,
  );
}

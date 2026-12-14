import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";
copyFileSync("dist/app.js", "js/app.js");
copyFileSync("dist/products.json", "products.json");
const html = readFileSync("index.html", "utf8")
  .replaceAll('href="css/', 'href="/kr1-html-css-shop/css/')
  .replace('src="js/', 'src="/kr1-html-css-shop/js/');
writeFileSync("404.html", html);
for (const page of [
  "catalog",
  "cart",
  "favorites",
  "account",
  "product",
  "order",
]) {
  writeFileSync(
    page + ".html",
    readFileSync(page + ".html", "utf8").replace(
      /js\/app.js[^"]*/,
      "js/app.js?v=kr5-gray",
    ),
  );
}
// Статические точки входа позволяют обновлять страницу по прямой ссылке на Pages.
const items = JSON.parse(readFileSync("public/products.json", "utf8"));
for (const path of [
  "catalog",
  "order",
  "cart",
  "favorites",
  "account",
  ...items.map((p) => "catalog/" + p.number),
]) {
  mkdirSync(path, { recursive: true });
  writeFileSync(path + "/index.html", html);
}

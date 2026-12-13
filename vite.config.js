import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages публикует корень main. В режиме разработки подключаем исходный JSX.
export default defineConfig(({ command }) => ({
  base: command === "serve" ? "/" : "/kr1-html-css-shop/",
  plugins: [
    react(),
    {
      name: "shop-entry",
      apply: "serve",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html
            .replaceAll("/kr1-html-css-shop/", "")
            .replace(
              /<script defer src="js\/app.js[^"]*"><\/script>/,
              '<script type="module" src="/src/main.jsx"></script>',
            )
            .replaceAll('href="css/', 'href="/css/');
        },
      },
    },
  ],
  build: {
    rollupOptions: {
      input: "src/main.jsx",
      output: { entryFileNames: "app.js" },
    },
  },
}));

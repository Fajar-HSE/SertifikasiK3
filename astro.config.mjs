import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://sertifikasik3.my.id",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  compressHTML: true,
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !/\/(404|lingkungan|it)\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

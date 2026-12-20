import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sertifikasik3.my.id",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) =>
        !/\/(404|lingkungan|it)\/?$/.test(page),
    }),
  ],
});

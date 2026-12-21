import { defineConfig } from "astro/config";
import { readdirSync, readFileSync } from "node:fs";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// lastmod hanya untuk artikel, dari updatedDate (atau pubDate). Halaman lain tidak diberi lastmod
// karena tidak ada tanggal ubah yang andal.
const lastmodArtikel = new Map();
for (const f of readdirSync("./src/content/artikel").filter((n) => n.endsWith(".md"))) {
  const fm = readFileSync(`./src/content/artikel/${f}`, "utf8").split("---")[1] ?? "";
  const tgl = fm.match(/^updatedDate:\s*(\S+)/m)?.[1] ?? fm.match(/^pubDate:\s*(\S+)/m)?.[1];
  if (tgl) lastmodArtikel.set(`https://sertifikasik3.my.id/k3/artikel/${f.replace(/\.md$/, "")}/`, new Date(tgl).toISOString());
}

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
      serialize(item) {
        const lastmod = lastmodArtikel.get(item.url);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

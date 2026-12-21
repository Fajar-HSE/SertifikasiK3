// Salin bundel Decap CMS dari node_modules ke public/admin/decap supaya disajikan dari domain sendiri.
// Hanya file yang dibutuhkan browser (tanpa source map dan duplikat cms.js).
// Dengan begitu CSP admin tidak perlu mengizinkan CDN pihak ketiga.
import { cpSync, mkdirSync, readdirSync, rmSync, existsSync } from "node:fs";

const srcDir = "node_modules/decap-cms/dist";
const destDir = "public/admin/decap";

if (!existsSync(srcDir)) {
  console.error(`[copy-decap] ${srcDir} tidak ditemukan. Jalankan "npm ci" dulu.`);
  process.exit(1);
}

rmSync(destDir, { recursive: true, force: true });
mkdirSync(destDir, { recursive: true });

let count = 0;
for (const name of readdirSync(srcDir)) {
  const dipakai =
    name === "decap-cms.js" ||
    /^\d+\.decap-cms\.js$/.test(name) ||
    name.endsWith(".wasm") ||
    name === "decap-cms.js.LICENSE.txt";
  if (!dipakai) continue;
  cpSync(`${srcDir}/${name}`, `${destDir}/${name}`);
  count += 1;
}
console.log(`[copy-decap] ${count} file disalin ke ${destDir}`);

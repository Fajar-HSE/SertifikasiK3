// Kirim URL baru atau berubah ke Bing (dan mesin pencari lain) lewat IndexNow.
//
// Cara pakai:
//   node scripts/indexnow.mjs                      kirim URL dengan lastmod 3 hari terakhir
//   node scripts/indexnow.mjs --mode all           kirim semua URL di sitemap
//   node scripts/indexnow.mjs --dry                hanya tampilkan, tidak mengirim
//   node scripts/indexnow.mjs --expect slug1,slug2 tunggu sampai slug itu muncul di sitemap live
//   node scripts/indexnow.mjs --sitemap dist/sitemap-0.xml --dry   uji dengan file lokal
//
// Kunci IndexNow tidak rahasia. Kunci dibaca dari file public/<kunci>.txt
// yang isinya sama dengan nama filenya.

import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SITE = (process.env.SITE_URL || "https://sertifikasik3.my.id").replace(/\/$/, "");
const HOST = new URL(SITE).host;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1] ?? true;
};
const flag = (name) => args.includes(`--${name}`);

const mode = opt("mode", "recent");
const days = Number(opt("days", 3));
const waitMinutes = Number(opt("wait", 20));
const sitemapSource = opt("sitemap", `${SITE}/sitemap-0.xml`);
const expect = String(opt("expect", ""))
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const dry = flag("dry");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findKey() {
  const dir = "public";
  const kandidat = readdirSync(dir)
    .map((f) => f.match(/^([A-Za-z0-9-]{8,128})\.txt$/))
    .filter(Boolean)
    .map((m) => m[1])
    .filter((k) => readFileSync(join(dir, `${k}.txt`), "utf8").trim() === k);
  if (kandidat.length === 0) {
    throw new Error("File kunci IndexNow tidak ditemukan di public/. Nama file harus <kunci>.txt dan isinya sama dengan kunci.");
  }
  if (kandidat.length > 1) {
    throw new Error(`Ada ${kandidat.length} file kunci di public/. Sisakan satu.`);
  }
  return kandidat[0];
}

async function bacaSitemap() {
  if (!/^https?:/.test(sitemapSource)) {
    if (!existsSync(sitemapSource)) throw new Error(`Sitemap tidak ada: ${sitemapSource}`);
    return readFileSync(sitemapSource, "utf8");
  }
  const res = await fetch(`${sitemapSource}?t=${Date.now()}`, { headers: { "cache-control": "no-cache" } });
  if (!res.ok) throw new Error(`Sitemap gagal dibuka: HTTP ${res.status}`);
  return res.text();
}

function urai(xml) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: (m[1].match(/<loc>(.*?)<\/loc>/) || [])[1],
    lastmod: (m[1].match(/<lastmod>(.*?)<\/lastmod>/) || [])[1] || null,
  }));
}

function pilih(entri) {
  if (mode === "all") return entri.map((e) => e.loc);
  const batas = Date.now() - days * 86400000;
  const baru = entri.filter((e) => e.lastmod && new Date(e.lastmod).getTime() >= batas).map((e) => e.loc);
  // Halaman daftar ikut dikirim karena isinya berubah saat ada artikel baru.
  if (baru.length) baru.push(`${SITE}/`, `${SITE}/k3/artikel/`);
  return [...new Set(baru)];
}

async function main() {
  const key = findKey();
  let entri = urai(await bacaSitemap());

  if (expect.length && /^https?:/.test(sitemapSource)) {
    const target = expect.map((s) => `${SITE}/k3/artikel/${s}/`);
    const batas = Date.now() - days * 86400000;
    const siap = () =>
      target.every((u) => entri.some((e) => e.loc === u && e.lastmod && new Date(e.lastmod).getTime() >= batas));
    const akhir = Date.now() + waitMinutes * 60000;
    while (!siap() && Date.now() < akhir) {
      console.log("Menunggu deploy: artikel belum muncul di sitemap live. Coba lagi 30 detik.");
      await sleep(30000);
      entri = urai(await bacaSitemap());
    }
    if (!siap()) console.log("Peringatan: batas tunggu habis. URL artikel tetap dikirim.");
  }

  let urls = pilih(entri);
  if (expect.length) urls = [...new Set([...urls, ...expect.map((s) => `${SITE}/k3/artikel/${s}/`)])];

  if (urls.length === 0) {
    console.log(`Tidak ada URL dengan lastmod ${days} hari terakhir. Tidak ada yang dikirim.`);
    return;
  }

  console.log(`Mode ${mode}: ${urls.length} URL`);
  urls.forEach((u) => console.log(`  ${u}`));
  if (dry) {
    console.log(`Dry run. Kunci terbaca: ${key.slice(0, 4)}…  Tidak ada yang dikirim.`);
    return;
  }

  for (let i = 0; i < urls.length; i += 10000) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key,
        keyLocation: `${SITE}/${key}.txt`,
        urlList: urls.slice(i, i + 10000),
      }),
    });
    const teks = await res.text();
    console.log(`IndexNow membalas HTTP ${res.status}${teks ? `: ${teks}` : ""}`);
    if (![200, 202].includes(res.status)) {
      throw new Error(`Pengiriman ditolak (HTTP ${res.status}). 403 = kunci tidak cocok, 422 = URL tidak sesuai host.`);
    }
  }
}

main().catch((err) => {
  console.error(`Gagal: ${err.message}`);
  process.exit(1);
});

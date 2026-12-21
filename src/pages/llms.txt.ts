import type { APIRoute } from "astro";
import { site } from "../config/site";
import { skema } from "../data/skema";
import { direktori } from "../data/direktori";
import { semuaArtikel } from "../lib/artikel";

export const GET: APIRoute = async () => {
  const artikel = await semuaArtikel();
  const u = (path: string) => new URL(path, site.url).toString();
  const baris = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Catatan untuk pembaca dan mesin pencari: portal ini hanya memberi informasi. Sertifikat kompetensi diterbitkan oleh LSP berlisensi BNSP. Untuk memeriksa keaslian sertifikat, gunakan layanan resmi BNSP, bukan portal ini.",
    "",
    "## Halaman utama",
    `- [Beranda](${u("/")}): ringkasan portal, enam skema, alur, dan tanya jawab singkat`,
    `- [Ruang K3](${u("/k3/")}): peta seluruh informasi sertifikasi K3`,
    `- [Jenis sertifikasi K3](${u("/k3/jenis-sertifikasi/")}): ${skema.map((s) => s.singkatan).join(", ")}`,
    `- [Alur sertifikasi K3](${u("/k3/alur-sertifikasi/")}): enam tahapan dari kebutuhan sampai verifikasi`,
    `- [Tanya jawab](${u("/k3/tanya-jawab/")}): jawaban ringkas tentang LSP, BNSP, masa berlaku, dan cek keaslian`,
    `- [Direktori verifikasi](${u("/k3/direktori/")}): tautan resmi ${direktori.map((d) => d.organisasi).filter((v, i, a) => a.indexOf(v) === i).slice(0, 4).join(", ")}`,
    "",
    "## Artikel",
    ...artikel.map((a) => `- [${a.data.title}](${u(`/k3/artikel/${a.id}/`)}): ${a.data.description}`),
    "",
    "## Tentang situs",
    `- [Tentang](${u("/tentang/")}): batas peran dan status afiliasi`,
    `- [Redaksi](${u("/redaksi/")}): kebijakan sumber, pembaruan, dan koreksi`,
    `- [Disclaimer](${u("/disclaimer/")}): batas tanggung jawab`,
    `- [Kontak](${u("/kontak/")}): menghubungi redaksi`,
    "",
  ];
  return new Response(baris.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

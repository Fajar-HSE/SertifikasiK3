/**
 * Identitas dan kontak terpusat.
 *
 * STATUS KONTAK:
 * 1. whatsappNumber: sudah diisi (0853 2888 3511) dalam format internasional tanpa plus.
 *    Label CTA otomatis menjadi "Tanya lewat WhatsApp". Bila dikosongkan lagi, CTA
 *    berubah menjadi "Hubungi redaksi" dan menuju /kontak/.
 * 2. email: alamat surel resmi. Saat ini masih memakai alamat placeholder di domain sendiri.
 * 3. lspAffiliation: nama LSP mitra beserta nomor lisensi BNSP. Selama null,
 *    halaman /tentang/ menyatakan bahwa nama mitra akan dicantumkan di halaman itu.
 * 4. analyticsToken: token Cloudflare Web Analytics (opsional). Selama kosong, tidak
 *    ada skrip analitik yang dimuat.
 */
export const site = {
  name: "SertifikasiK3",
  domain: "sertifikasik3.my.id",
  url: "https://sertifikasik3.my.id",
  tagline: "Portal informasi pelatihan dan sertifikasi kompetensi K3",
  description:
    "Portal informasi tentang skema, tahapan, dokumen, dan regulasi sertifikasi kompetensi K3 di Indonesia, dikelola Training Jogja. Bukan lembaga sertifikasi resmi.",
  lang: "id",
  locale: "id_ID",
  themeColor: "#F6F4EE",
  ogImage: "/og-default.jpg",
  foundedYear: "2026",
  // Pengelola portal. Badan hukum dan alamat diisi setelah datanya dikonfirmasi pemilik.
  operator: {
    name: "Training Jogja",
    url: "https://training-jogja.com",
    alamat: "Jl. Patangpuluhan No. 26A, Wirobrajan, Yogyakarta",
    jalan: "Jl. Patangpuluhan No. 26A, Wirobrajan",
    kota: "Yogyakarta",
  },
  whatsappNumber: "6285328883511",
  whatsappDefaultMessage:
    "Halo SertifikasiK3, saya ingin bertanya tentang sertifikasi K3.",
  email: "halo@sertifikasik3.my.id",
  lspAffiliation: null as null | {
    name: string;
    licenseNumber: string;
    scope: string;
  },
  analyticsToken: "",
  // Akun X/Twitter resmi. Kosongkan sampai handle asli tersedia; meta twitter:site
  // tidak akan ditulis selama nilai ini kosong agar tidak mengarang identitas.
  twitterHandle: "" as string,
  editorialTeam: "Tim Redaksi SertifikasiK3",
} as const;

export const whatsappDigits = site.whatsappNumber.replace(/\D/g, "");
export const whatsappReady = /^[1-9]\d{7,14}$/.test(whatsappDigits);

/** Satu label untuk satu tindakan di seluruh situs. */
export const ctaLabel = whatsappReady ? "Tanya lewat WhatsApp" : "Hubungi redaksi";

export function waLink(message: string = site.whatsappDefaultMessage): string {
  if (!whatsappReady) return "/kontak/";
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Pesan WhatsApp per topik, dengan penanda halaman asal di akhir pesan
 * (teks biasa, tanpa alat pelacak) supaya tim tahu dari mana pertanyaan datang.
 */
export function waLinkTopik(topik: string, asal: string): string {
  const pesan = `Halo SertifikasiK3, saya ingin bertanya tentang ${topik}. (dari: ${asal})`;
  return waLink(pesan);
}

export function mailLink(subject = "Pertanyaan dari situs SertifikasiK3"): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

export const whatsappIsExternal = whatsappReady;

export const navMain = [
  { href: "/k3/", label: "Ruang K3" },
  { href: "/k3/jenis-sertifikasi/", label: "Skema" },
  { href: "/k3/alur-sertifikasi/", label: "Alur" },
  { href: "/k3/tanya-jawab/", label: "Tanya jawab" },
  { href: "/k3/artikel/", label: "Artikel" },
] as const;

export const navFooterPortal = [
  { href: "/tentang/", label: "Tentang" },
  { href: "/redaksi/", label: "Redaksi" },
  { href: "/kontak/", label: "Kontak" },
  { href: "/disclaimer/", label: "Disclaimer" },
  { href: "/kebijakan-privasi/", label: "Kebijakan privasi" },
] as const;

export const navFooterK3 = [
  { href: "/k3/", label: "Ruang K3" },
  { href: "/k3/jenis-sertifikasi/", label: "Jenis sertifikasi" },
  { href: "/k3/alur-sertifikasi/", label: "Alur sertifikasi" },
  { href: "/k3/tanya-jawab/", label: "Tanya jawab" },
  { href: "/k3/direktori/", label: "Direktori verifikasi" },
  { href: "/k3/artikel/", label: "Artikel" },
] as const;

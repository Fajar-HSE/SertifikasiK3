export type DirektoriItem = {
  id: string;
  nama: string;
  organisasi: string;
  jenis: "Verifikasi" | "Regulasi" | "Lembaga" | "Standar";
  url: string;
  ringkas: string;
  untuk: string[];
};

export const direktori: DirektoriItem[] = [
  {
    id: "bnsp-verifikasi",
    nama: "Verifikasi Sertifikat Kompetensi",
    organisasi: "BNSP",
    jenis: "Verifikasi",
    url: "https://bnsp.go.id/check-certification",
    ringkas:
      "Layanan resmi untuk memeriksa nomor blanko atau nomor sertifikat kompetensi kerja yang tercatat di sistem BNSP.",
    untuk: [
      "Masukkan nomor blanko atau nomor sertifikat.",
      "Cocokkan nama, skema, dan LSP penerbit.",
      "Simpan hasil pemeriksaan bila diperlukan untuk verifikasi lanjutan.",
    ],
  },
  {
    id: "bnsp",
    nama: "Situs resmi BNSP",
    organisasi: "Badan Nasional Sertifikasi Profesi",
    jenis: "Lembaga",
    url: "https://bnsp.go.id/",
    ringkas:
      "Informasi kelembagaan, pedoman, pengumuman, dan tautan layanan sertifikasi kompetensi kerja.",
    untuk: [
      "Mencari pedoman dan pengumuman terbaru.",
      "Memeriksa informasi resmi sebelum menghubungi LSP.",
    ],
  },
  {
    id: "kemnaker",
    nama: "Situs resmi Kementerian Ketenagakerjaan",
    organisasi: "Kementerian Ketenagakerjaan RI",
    jenis: "Lembaga",
    url: "https://kemnaker.go.id/",
    ringkas:
      "Berita, program, dan informasi kebijakan ketenagakerjaan serta keselamatan dan kesehatan kerja nasional.",
    untuk: [
      "Memantau kebijakan K3 terbaru.",
      "Menemukan kanal pengaduan dan layanan publik Kemnaker.",
    ],
  },
  {
    id: "jdih-kemnaker",
    nama: "JDIH Kementerian Ketenagakerjaan",
    organisasi: "Kementerian Ketenagakerjaan RI",
    jenis: "Regulasi",
    url: "https://jdih.kemnaker.go.id/",
    ringkas:
      "Jaringan dokumentasi dan informasi hukum yang memuat peraturan di bidang ketenagakerjaan.",
    untuk: [
      "Mencari peraturan menteri dan keputusan terkait K3.",
      "Memeriksa status dan lampiran regulasi.",
    ],
  },
  {
    id: "pp-50-2012",
    nama: "PP No. 50 Tahun 2012 tentang Penerapan SMK3",
    organisasi: "Jaringan Dokumentasi dan Informasi Hukum Nasional",
    jenis: "Regulasi",
    url: "https://peraturan.go.id/id/pp-no-50-tahun-2012",
    ringkas:
      "Salinan resmi Peraturan Pemerintah Nomor 50 Tahun 2012 tentang Penerapan Sistem Manajemen Keselamatan dan Kesehatan Kerja.",
    untuk: [
      "Membaca pasal asli, termasuk kewajiban perusahaan dan penilaian SMK3.",
      "Mengunduh lampiran pedoman audit dan format laporan.",
    ],
  },
  {
    id: "pp-50-2012-bpk",
    nama: "PP No. 50 Tahun 2012 di JDIH BPK",
    organisasi: "Badan Pemeriksa Keuangan RI",
    jenis: "Regulasi",
    url: "https://peraturan.bpk.go.id/Details/5263/pp-no-50-tahun-2012",
    ringkas:
      "Arsip peraturan yang sama di JDIH BPK, berguna sebagai pembanding bila satu situs sedang sulit diakses.",
    untuk: [
      "Memeriksa riwayat dan status peraturan.",
      "Mengunduh dokumen dari sumber pemerintah lain.",
    ],
  },
  {
    id: "iso-45001",
    nama: "ISO 45001: Occupational health and safety management systems",
    organisasi: "International Organization for Standardization",
    jenis: "Standar",
    url: "https://www.iso.org/iso-45001-occupational-health-and-safety.html",
    ringkas:
      "Halaman resmi ISO untuk standar internasional sistem manajemen keselamatan dan kesehatan kerja.",
    untuk: [
      "Memahami ruang lingkup standar dari sumber utamanya.",
      "Menemukan informasi versi dan publikasi terkait.",
    ],
  },
];

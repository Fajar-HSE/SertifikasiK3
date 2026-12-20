export type Skema = {
  id: string;
  nomor: string;
  nama: string;
  singkatan: string;
  sektor: string;
  ringkas: string;
  untukSiapa: string[];
  fokus: string[];
  catatan: string;
  image: string;
  imageAlt: string;
  artikelSlug: string;
  artikelJudul: string;
};

export const skema: Skema[] = [
  {
    id: "ahli-k3-umum",
    nomor: "01",
    nama: "Ahli K3 Umum",
    singkatan: "AK3 Umum",
    sektor: "Lintas sektor",
    ringkas:
      "Fondasi kompetensi K3 yang dipakai di banyak tempat kerja. Cocok bagi orang yang perlu membaca bahaya, memahami regulasi, dan menggerakkan program K3 di lapangan.",
    untukSiapa: [
      "Calon ahli K3 atau pengawas K3 di perusahaan",
      "Anggota P2K3 dan pengurus keselamatan",
      "Supervisor lini yang ikut menangani keselamatan kerja",
    ],
    fokus: [
      "Kebijakan dan sistem manajemen K3",
      "Identifikasi bahaya, penilaian risiko, dan pengendalian",
      "Investigasi insiden serta pelaporan",
      "Regulasi K3 utama di Indonesia",
    ],
    catatan:
      "Sebutan AK3 Umum sering dipakai untuk dua jalur yang mirip tetapi tidak identik: pelatihan dan penunjukan oleh Kementerian Ketenagakerjaan, serta sertifikasi kompetensi oleh LSP berlisensi BNSP. Tanyakan dokumen apa yang diterbitkan dan siapa penerbitnya.",
    image: "training-class.jpg",
    imageAlt:
      "Peserta pelatihan keselamatan duduk di kelas dengan bahan paparan di dinding.",
    artikelSlug: "syarat-dan-alur-ak3-umum",
    artikelJudul: "Syarat dan Alur AK3 Umum: Apa yang Perlu Disiapkan",
  },
  {
    id: "ahli-k3-konstruksi",
    nomor: "02",
    nama: "Ahli K3 Konstruksi",
    singkatan: "AK3 Konstruksi",
    sektor: "Konstruksi dan infrastruktur",
    ringkas:
      "Kompetensi K3 untuk proyek yang berubah cepat: pekerja di ketinggian, galian, alat angkat, perancah, dan lalu lintas proyek. Fokusnya penerapan Sistem Manajemen Keselamatan Konstruksi.",
    untukSiapa: [
      "Site engineer, safety officer, dan supervisor lapangan",
      "Personel kontraktor dan subkontraktor pekerjaan konstruksi",
      "Perencana dan pengawas proyek infrastruktur",
    ],
    fokus: [
      "Penerapan SMKK dan rencana keselamatan konstruksi",
      "Pengendalian pekerjaan ketinggian, galian, dan pengangkatan",
      "Inspeksi perancah, alat, dan area kerja",
      "Koordinasi keselamatan antar kontraktor",
    ],
    catatan:
      "Ketentuan kompetensi dan kewajiban personel mengikuti regulasi sektor pekerjaan umum dan perumahan rakyat. Pastikan skema LSP sesuai dengan peran proyek yang Anda incar.",
    image: "scaffold-silhouette.jpg",
    imageAlt:
      "Dua pekerja berada di antara rangka perancah di lokasi konstruksi saat matahari terbit.",
    artikelSlug: "perbedaan-ak3-umum-konstruksi-migas",
    artikelJudul: "Perbedaan AK3 Umum, Konstruksi, dan Migas",
  },
  {
    id: "ahli-k3-migas",
    nomor: "03",
    nama: "Ahli K3 Migas",
    singkatan: "AK3 Migas",
    sektor: "Minyak dan gas bumi",
    ringkas:
      "Kompetensi untuk lingkungan kerja dengan bahaya proses tinggi: tekanan, gas beracun, mudah terbakar, dan operasi kontraktor yang padat. Penekanannya pada pencegahan kehilangan kendali proses.",
    untukSiapa: [
      "Operator, supervisor, dan HSE officer di fasilitas migas",
      "Personel kontraktor yang bekerja di area operasi migas",
      "Pengelola instalasi dan kegiatan pengolahan migas",
    ],
    fokus: [
      "Keselamatan proses dan integritas instalasi",
      "Sistem izin kerja dan analisis kerja aman",
      "Atmosfer berbahaya, termasuk gas beracun dan mudah terbakar",
      "Kesiapsiagaan darurat dan pengelolaan kontraktor",
    ],
    catatan:
      "Sektor migas memiliki ketentuan keselamatan tersendiri. Selain sertifikat kompetensi, peran tertentu dapat memerlukan pemenuhan persyaratan dari regulator atau operator. Konfirmasi keduanya sebelum mendaftar.",
    image: "oil-gas.jpg",
    imageAlt:
      "Pekerja berseragam keselamatan berjalan di fasilitas industri minyak dan gas.",
    artikelSlug: "perbedaan-ak3-umum-konstruksi-migas",
    artikelJudul: "Perbedaan AK3 Umum, Konstruksi, dan Migas",
  },
  {
    id: "ahli-k3-lingkungan-kerja",
    nomor: "04",
    nama: "Ahli K3 Lingkungan Kerja",
    singkatan: "AK3 Lingkungan Kerja",
    sektor: "Lintas sektor dan higiene industri",
    ringkas:
      "Kompetensi membaca bahaya di sekitar pekerja: bising, panas, debu, bahan kimia, getaran, dan faktor biologi. Fokusnya pengukuran, pemantauan, dan pengendalian paparan.",
    untukSiapa: [
      "Petugas K3 dan pengelola higiene industri",
      "Anggota tim pengendalian bahaya kerja",
      "Pengawas area produksi dan laboratorium",
    ],
    fokus: [
      "Identifikasi bahaya fisik, kimia, biologi, dan ergonomi",
      "Dasar pengukuran serta interpretasi data lingkungan kerja",
      "Hierarki pengendalian teknis dan administratif",
      "Pemantauan paparan dan komunikasi risiko",
    ],
    catatan:
      "Skema ini adalah kompetensi K3 untuk lingkungan kerja. Ini berbeda dari sertifikasi kompetensi pengelolaan lingkungan hidup atau penyusunan dokumen lingkungan seperti AMDAL.",
    image: "hazmat-briefing.jpg",
    imageAlt:
      "Petugas mengenakan pakaian pelindung bahan berbahaya mengikuti pengarahan di depan rekan kerja.",
    artikelSlug: "apa-itu-sertifikasi-k3",
    artikelJudul: "Apa Itu Sertifikasi K3? Dasar yang Perlu Dipahami",
  },
  {
    id: "ahli-k3-kebakaran",
    nomor: "05",
    nama: "Ahli K3 Kebakaran",
    singkatan: "AK3 Kebakaran",
    sektor: "Industri, gedung, dan fasilitas",
    ringkas:
      "Kompetensi mencegah dan menanggulangi kebakaran di tempat kerja: mengenali sumber api, menjaga sistem proteksi, dan memimpin evakuasi saat keadaan darurat.",
    untukSiapa: [
      "Petugas K3 dan tim tanggap darurat",
      "Pengelola gedung serta teknisi proteksi kebakaran",
      "Pengawas area dengan bahan mudah terbakar",
    ],
    fokus: [
      "Pencegahan kebakaran dan pengelolaan bahan mudah terbakar",
      "Sistem proteksi aktif dan pasif",
      "Penggunaan alat pemadam serta latihan evakuasi",
      "Investigasi awal dan pelaporan kejadian kebakaran",
    ],
    catatan:
      "Untuk peran teknis tertentu, ketentuan dinas penanggulangan kebakaran setempat atau regulator sektor dapat berlaku. Periksa ruang lingkup skema dan persyaratan daerah Anda.",
    image: "fire-training.jpg",
    imageAlt:
      "Peserta latihan memadamkan api simulasi dengan alat pemadam api ringan.",
    artikelSlug: "apa-itu-sertifikasi-k3",
    artikelJudul: "Apa Itu Sertifikasi K3? Dasar yang Perlu Dipahami",
  },
  {
    id: "ahli-k3-ketinggian",
    nomor: "06",
    nama: "Ahli K3 Ketinggian",
    singkatan: "AK3 Ketinggian",
    sektor: "Konstruksi, industri, dan fasilitas",
    ringkas:
      "Kompetensi untuk pekerjaan vertikal: memilih sistem proteksi jatuh, memeriksa tali dan penambat, serta menyelamatkan rekan yang tergantung setelah jatuh.",
    untukSiapa: [
      "Teknisi dan pekerja akses tali",
      "Supervisor pekerjaan di ketinggian",
      "Tim penyelamatan dan pemeliharaan fasilitas tinggi",
    ],
    fokus: [
      "Identifikasi bahaya jatuh dan pemilihan sistem proteksi",
      "Pemeriksaan harness, tali, konektor, dan titik tambat",
      "Teknik akses serta prosedur kerja aman",
      "Rencana penyelamatan di ketinggian",
    ],
    catatan:
      "Ketersediaan dan penamaan skema dapat berbeda antar LSP. Untuk pekerjaan tertentu, kompetensi teknis khusus atau lisensi tambahan mungkin diminta oleh pemberi kerja.",
    image: "rope-access.jpg",
    imageAlt:
      "Pekerja menggunakan tali dan harness turun dari langit-langit fasilitas latihan penyelamatan.",
    artikelSlug: "apa-itu-sertifikasi-k3",
    artikelJudul: "Apa Itu Sertifikasi K3? Dasar yang Perlu Dipahami",
  },
];

export type FaqItem = {
  id: string;
  pertanyaan: string;
  jawaban: string[];
  tautan?: { label: string; href: string }[];
};

export type FaqGroup = {
  id: string;
  label: string;
  ringkas: string;
  items: FaqItem[];
};

export const faqGroups: FaqGroup[] = [
  {
    id: "dasar",
    label: "Dasar dan istilah",
    ringkas: "Empat belas pertanyaan pertama yang paling sering muncul.",
    items: [
      {
        id: "apa-itu-sertifikasi-k3",
        pertanyaan: "Apa itu sertifikasi K3?",
        jawaban: [
          "Sertifikasi K3 adalah proses penilaian dan pengakuan kompetensi kerja seseorang di bidang keselamatan dan kesehatan kerja. Pengakuan diberikan setelah peserta memenuhi persyaratan skema dan dinyatakan kompeten pada unit-unit kompetensi yang diujikan.",
          "Bentuk paling umum adalah sertifikat kompetensi kerja yang diterbitkan oleh Lembaga Sertifikasi Profesi (LSP) berlisensi BNSP. Ada juga dokumen kewenangan atau lisensi dari instansi sektor untuk peran tertentu. Keduanya sering disebut sertifikat K3, tetapi dasar dan penerbitnya bisa berbeda.",
        ],
        tautan: [
          {
            label: "Baca artikel: Apa itu sertifikasi K3?",
            href: "/k3/artikel/apa-itu-sertifikasi-k3/",
          },
        ],
      },
      {
        id: "penerbit-sertifikat",
        pertanyaan: "Siapa yang berwenang menerbitkan sertifikat kompetensi K3?",
        jawaban: [
          "Sertifikat kompetensi kerja diterbitkan oleh LSP yang telah memperoleh lisensi BNSP untuk ruang lingkup skema tertentu. BNSP berperan sebagai lembaga yang melisensikan LSP dan menyediakan layanan verifikasi sertifikat.",
          "Kementerian Ketenagakerjaan mengatur norma dan pembinaan K3 secara nasional. Untuk sektor tertentu, regulator sektor dapat menetapkan persyaratan tambahan. Portal ini tidak menerbitkan dokumen apa pun.",
        ],
      },
      {
        id: "beda-sertifikat-pelatihan-lisensi",
        pertanyaan:
          "Apa bedanya sertifikat kompetensi, sertifikat pelatihan, dan lisensi?",
        jawaban: [
          "Sertifikat pelatihan menandakan seseorang telah menyelesaikan program pelatihan. Sertifikat kompetensi menandakan seseorang telah dinilai kompeten terhadap standar atau skema tertentu, biasanya melalui uji oleh asesor.",
          "Lisensi atau surat izin biasanya menandai kewenangan yang diberikan otoritas untuk melakukan fungsi tertentu. Dalam percakapan sehari-hari ketiganya sering tertukar. Karena itu, periksa nama dokumen, penerbit, dasar skema, dan cara memverifikasinya.",
        ],
      },
      {
        id: "apa-itu-lsp-bnsp",
        pertanyaan: "Apa itu LSP dan BNSP?",
        jawaban: [
          "LSP adalah Lembaga Sertifikasi Profesi, yaitu badan yang melaksanakan sertifikasi kompetensi kerja setelah memenuhi persyaratan dan memperoleh lisensi BNSP.",
          "BNSP adalah Badan Nasional Sertifikasi Profesi, lembaga negara yang bertugas melaksanakan sertifikasi kompetensi kerja dan melisensikan LSP. Daftar dan ruang lingkup lisensi LSP dapat berubah, jadi cocokkan informasi di kanal resmi BNSP.",
        ],
      },
      {
        id: "masa-berlaku",
        pertanyaan: "Berapa lama masa berlaku sertifikat K3?",
        jawaban: [
          "Masa berlaku sertifikat kompetensi mengikuti ketentuan skema dan LSP yang menerbitkan. Beberapa skema memiliki masa berlaku serta mekanisme pemeliharaan atau sertifikasi ulang.",
          "Jangan berpegang pada klaim bahwa semua sertifikat K3 berlaku seumur hidup. Periksa tanggal berlaku di dokumen Anda dan tanyakan prosedur perpanjangan kepada LSP penerbit sebelum masa berlaku berakhir.",
        ],
      },
      {
        id: "jaminan-kerja",
        pertanyaan: "Apakah sertifikat K3 menjamin seseorang mendapat pekerjaan?",
        jawaban: [
          "Tidak. Sertifikat adalah bukti pengakuan kompetensi, bukan jaminan kerja. Pemberi kerja tetap menilai pengalaman, kondisi kesehatan, kesesuaian bidang, dan kebutuhan organisasi.",
          "Sertifikat yang relevan membantu menunjukkan bahwa Anda memahami risiko dan cara kerja yang aman. Namun kompetensi perlu dibuktikan terus di lapangan.",
        ],
      },
      {
        id: "beda-smk3-iso",
        pertanyaan: "Apa beda sertifikasi K3 dengan SMK3 atau ISO 45001?",
        jawaban: [
          "Sertifikasi K3 untuk individu menilai kompetensi seseorang. SMK3 dan ISO 45001 menilai sistem manajemen di organisasi atau perusahaan.",
          "SMK3 di Indonesia berangkat dari PP No. 50 Tahun 2012 tentang Penerapan Sistem Manajemen Keselamatan dan Kesehatan Kerja. ISO 45001 adalah standar internasional sistem manajemen keselamatan dan kesehatan kerja. Keduanya dapat berjalan berdampingan, tetapi bukan hal yang sama.",
        ],
        tautan: [
          {
            label: "Baca artikel: SMK3 dan ISO 45001",
            href: "/k3/artikel/smk3-vs-iso-45001/",
          },
        ],
      },
    ],
  },
  {
    id: "proses",
    label: "Proses dan persiapan",
    ringkas: "Dari memilih jalur sampai menghadapi uji kompetensi.",
    items: [
      {
        id: "syarat-umum",
        pertanyaan: "Apa syarat umum mengikuti sertifikasi K3?",
        jawaban: [
          "Persyaratan ditentukan oleh skema LSP. Yang umum diminta antara lain usia atau jenjang pendidikan tertentu, pengalaman kerja di bidang terkait, bukti pelatihan bila skema mensyaratkan, kondisi sehat, serta kelengkapan dokumen identitas.",
          "Karena setiap skema dapat berbeda, minta salinan persyaratan peserta dari LSP tujuan sebelum membayar atau mendaftar. Jangan mengandalkan daftar syarat dari grup percakapan.",
        ],
      },
      {
        id: "wajib-pelatihan",
        pertanyaan: "Apakah wajib ikut pelatihan sebelum uji kompetensi?",
        jawaban: [
          "Tidak selalu. Banyak LSP menjadikan pelatihan sebagai bagian dari jalur persiapan, tetapi sebagian skema membuka jalur pengakuan kompetensi sebelumnya atau uji langsung bagi peserta yang memenuhi syarat pengalaman.",
          "Tanyakan secara tertulis: apakah pelatihan termasuk dalam skema, apakah ada jalur tanpa pelatihan, dan bukti apa yang perlu disiapkan untuk jalur tersebut.",
        ],
      },
      {
        id: "asesor-dan-penilaian",
        pertanyaan: "Apa itu asesor kompetensi dan apa yang dinilai?",
        jawaban: [
          "Asesor kompetensi adalah orang yang memenuhi persyaratan dan memiliki kewenangan untuk melakukan penilaian kompetensi. Pelatih belum tentu asesor, dan asesor belum tentu mengajar di kelas Anda.",
          "Penilaian mencakup bukti pengetahuan, keterampilan, dan sikap kerja sesuai unit kompetensi. Metodenya dapat berupa uji tertulis, wawancara, observasi praktik, penilaian portofolio, atau kombinasi. Minta penjelasan metode uji di awal.",
        ],
      },
      {
        id: "belum-lulus",
        pertanyaan: "Apa yang terjadi jika belum lulus uji kompetensi?",
        jawaban: [
          "Jika asesor menyatakan peserta belum kompeten, peserta biasanya menerima umpan balik tentang unit atau aspek yang belum terpenuhi. Kesempatan uji ulang mengikuti kebijakan dan prosedur LSP.",
          "Tanyakan sejak awal: berapa kali kesempatan uji ulang, apakah ada biaya tambahan, dan berapa lama jeda sebelum uji ulang. Ketentuan ini harus jelas di dalam dokumen pendaftaran.",
        ],
      },
      {
        id: "memilih-lsp",
        pertanyaan: "Bagaimana memilih LSP yang tepat?",
        jawaban: [
          "Mulai dari kebutuhan pekerjaan Anda, lalu cocokkan dengan ruang lingkup skema yang dilisensikan BNSP kepada LSP tersebut. Pastikan LSP dapat menjelaskan unit kompetensi, metode uji, jadwal, biaya resmi, dan kebijakan banding.",
          "Waspadai janji lulus pasti, sertifikat tanpa uji, atau tekanan untuk segera membayar. Sertifikat yang tidak dapat diverifikasi di kanal resmi tidak layak dijadikan pegangan.",
        ],
        tautan: [
          { label: "Lihat direktori tautan verifikasi", href: "/k3/direktori/" },
        ],
      },
    ],
  },
  {
    id: "verifikasi",
    label: "Dokumen dan verifikasi",
    ringkas: "Cara mencocokkan dokumen sebelum Anda memercayainya.",
    items: [
      {
        id: "cek-keaslian",
        pertanyaan: "Bagaimana cara memeriksa keaslian sertifikat kompetensi?",
        jawaban: [
          "Gunakan layanan verifikasi sertifikat kompetensi pada situs resmi BNSP. Masukkan nomor blanko atau nomor sertifikat, lalu cocokkan nama pemilik, skema, LSP penerbit, dan masa berlaku.",
          "Jangan hanya menilai dari tampilan sertifikat atau tangkapan layar. Jika data tidak muncul atau berbeda, tanyakan kepada LSP penerbit melalui kanal resminya.",
        ],
        tautan: [
          {
            label: "Buka layanan verifikasi BNSP",
            href: "https://bnsp.go.id/check-certification",
          },
        ],
      },
      {
        id: "apa-itu-skkni",
        pertanyaan: "Apa itu SKKNI dan hubungannya dengan skema?",
        jawaban: [
          "SKKNI adalah Standar Kompetensi Kerja Nasional Indonesia, yaitu rumusan kompetensi kerja yang disusun untuk bidang atau okupasi tertentu. Standar ini menjadi rujukan pengembangan skema sertifikasi.",
          "Skema LSP menjabarkan unit kompetensi, persyaratan peserta, metode uji, dan ketentuan sertifikasi. Satu okupasi dapat memiliki lebih dari satu skema atau penamaan, tergantung ruang lingkup LSP.",
        ],
      },
    ],
  },
  {
    id: "portal",
    label: "Tentang portal ini",
    ringkas: "Batas peran SertifikasiK3 dan cara memakai situs ini.",
    items: [
      {
        id: "portal-resmi",
        pertanyaan: "Apakah SertifikasiK3 lembaga sertifikasi resmi?",
        jawaban: [
          "Bukan. SertifikasiK3 adalah portal informasi independen. Kami tidak menerbitkan sertifikat, tidak menjadi LSP, tidak mewakili BNSP atau instansi pemerintah, dan tidak menetapkan biaya pelatihan.",
          "Tugas kami adalah membantu Anda memahami pilihan, membaca dokumen, dan menemukan kanal verifikasi resmi. Keputusan mendaftar tetap Anda ambil bersama penyelenggara yang Anda pilih.",
        ],
        tautan: [
          { label: "Baca disclaimer lengkap", href: "/disclaimer/" },
          { label: "Kenali redaksi", href: "/tentang/" },
        ],
      },
    ],
  },
];

export const semuaFaq = faqGroups.flatMap((group) => group.items);

import type { ImageMetadata } from "astro";

import pabrik from "../assets/photos/foto-bersama-kunjungan-lapangan-pabrik.jpg";
import kelasPapanTulis from "../assets/photos/kelas-pelatihan-k3-instruktur-papan-tulis.jpg";
import kelasFotoBersama from "../assets/photos/foto-bersama-peserta-pelatihan-ruang-kelas.jpg";
import latihan from "../assets/photos/peserta-pelatihan-mengerjakan-latihan.jpg";
import p3kSesi from "../assets/photos/sesi-materi-pelatihan-sertifikasi-petugas-p3k.jpg";
import p3kFotoBersama from "../assets/photos/foto-bersama-pelatihan-sertifikasi-petugas-p3k.jpg";
import manufaktur from "../assets/photos/sesi-materi-manufaktur-logam-dr-lilik-dwi-setyana-ugm.jpg";
import pubtFotoBersama from "../assets/photos/foto-bersama-pelatihan-k3-pubt-sasongko-yunianto.jpg";
import kelasBiru from "../assets/photos/sesi-materi-kelas-pelatihan-k3.jpg";
import briefing from "../assets/photos/safety-briefing-pelatihan-k3-industri.jpg";
import bengkel from "../assets/photos/pelatihan-sertifikasi-k3-industri.jpg";
import kelasLebar from "../assets/photos/sesi-materi-pelatihan-k3-ir-benny-josep-emanto.jpg";
import crane from "../assets/photos/praktik-lapangan-overhead-crane-rigging-k3.jpg";

export type Foto = { src: ImageMetadata; alt: string; cap: string };

/** Alt dan keterangan hanya menjelaskan apa yang terlihat di foto. */
export const foto = {
  pabrik: {
    src: pabrik,
    alt: "Sekelompok peserta berseragam biru dan helm kuning berpose bersama di halaman sebuah pabrik, dengan pipa dan bangunan industri di belakang mereka.",
    cap: "Peserta berfoto bersama di area pabrik.",
  },
  kelasPapanTulis: {
    src: kelasPapanTulis,
    alt: "Ruang kelas pelatihan: peserta berseragam biru duduk di meja berderet, seorang pengajar berdiri dekat papan tulis di sisi kanan.",
    cap: "Sesi kelas dengan pengajar di depan papan tulis.",
  },
  kelasFotoBersama: {
    src: kelasFotoBersama,
    alt: "Peserta berseragam biru berfoto bersama di ruang kelas, sebagian mengacungkan jempol dan tanda OK.",
    cap: "Foto bersama di ruang kelas.",
  },
  latihan: {
    src: latihan,
    alt: "Peserta duduk di meja berderet dan menulis di atas kertas dalam ruang kelas.",
    cap: "Peserta mengerjakan latihan tertulis.",
  },
  p3kSesi: {
    src: p3kSesi,
    alt: "Peserta duduk berderet di meja berpelat nama dalam ruang pertemuan, mengikuti sesi materi.",
    cap: "Sesi materi di ruang pertemuan.",
  },
  p3kFotoBersama: {
    src: p3kFotoBersama,
    alt: "Peserta berfoto bersama sambil memegang pelat nama di ruang pertemuan, dengan spanduk pelatihan petugas P3K di belakang mereka.",
    cap: "Foto bersama peserta pelatihan petugas P3K.",
  },
  manufaktur: {
    src: manufaktur,
    alt: "Ruang kelas berdinding biru: peserta duduk di meja menghadap layar proyektor yang menampilkan materi.",
    cap: "Sesi materi di ruang kelas berdinding biru.",
  },
  pubtFotoBersama: {
    src: pubtFotoBersama,
    alt: "Peserta dan pengajar berfoto bersama di ruang kelas, banyak yang mengacungkan jempol.",
    cap: "Peserta dan pengajar berfoto bersama.",
  },
  kelasBiru: {
    src: kelasBiru,
    alt: "Peserta duduk di meja berderet dalam ruang kelas berdinding biru dengan proyektor di langit-langit.",
    cap: "Peserta mengikuti sesi materi.",
  },
  briefing: {
    src: briefing,
    alt: "Seorang instruktur memberi pengarahan kepada peserta berhelm putih yang berdiri berjajar di bengkel dengan overhead crane.",
    cap: "Pengarahan keselamatan sebelum praktik di bengkel.",
  },
  bengkel: {
    src: bengkel,
    alt: "Peserta berhelm putih dan berseragam abu-abu berbaris di lantai hijau bengkel; seorang instruktur berdiri di depan barisan.",
    cap: "Peserta berbaris di bengkel sebelum praktik.",
  },
  kelasLebar: {
    src: kelasLebar,
    alt: "Ruang kelas luas: peserta duduk di meja dengan laptop, pengajar berdiri di depan kelas di sisi kanan.",
    cap: "Kelas dengan peserta berlaptop.",
  },
  crane: {
    src: crane,
    alt: "Peserta berhelm putih dan seragam abu-abu berdiri berjajar di bengkel, di depan sebuah kait besar overhead crane.",
    cap: "Praktik lapangan pengangkatan dengan overhead crane.",
  },
} satisfies Record<string, Foto>;

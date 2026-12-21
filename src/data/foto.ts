import type { ImageMetadata } from "astro";

import pabrik from "../assets/photos/foto-bersama-kunjungan-lapangan-pabrik.jpg";
import kelasPapanTulis from "../assets/photos/kelas-pelatihan-k3-instruktur-papan-tulis.jpg";
import kelasFotoBersama from "../assets/photos/foto-bersama-peserta-pelatihan-ruang-kelas.jpg";
import latihan from "../assets/photos/peserta-pelatihan-mengerjakan-latihan.jpg";
import p3kSesi from "../assets/photos/sesi-materi-pelatihan-sertifikasi-petugas-p3k.jpg";
import p3kFotoBersama from "../assets/photos/foto-bersama-pelatihan-sertifikasi-petugas-p3k.jpg";
import manufaktur from "../assets/photos/sesi-materi-pelatihan-k3-layar-proyektor.jpg";
import pubtFotoBersama from "../assets/photos/foto-bersama-peserta-instruktur-pelatihan-k3.jpg";
import kelasBiru from "../assets/photos/sesi-materi-kelas-pelatihan-k3.jpg";
import briefing from "../assets/photos/safety-briefing-pelatihan-k3-industri.jpg";
import bengkel from "../assets/photos/pelatihan-sertifikasi-k3-industri.jpg";
import kelasLebar from "../assets/photos/sesi-materi-pelatihan-k3-peserta-berlaptop.jpg";
import crane from "../assets/photos/praktik-lapangan-overhead-crane-rigging-k3.jpg";

export type Foto = { src: ImageMetadata; alt: string; cap: string };

/** Alt menjelaskan apa yang terlihat di foto, dengan konteks pelatihan K3. Jangan menambah nama orang atau klaim yang tidak tampak. */
export const foto = {
  pabrik: {
    src: pabrik,
    alt: "Peserta pelatihan K3 berseragam biru dan berhelm kuning berfoto bersama dalam kunjungan lapangan di area pabrik",
    cap: "Peserta berfoto bersama dalam kunjungan lapangan ke pabrik.",
  },
  kelasPapanTulis: {
    src: kelasPapanTulis,
    alt: "Instruktur mengajar di depan papan tulis dalam kelas pelatihan K3, peserta berseragam biru duduk di meja berderet",
    cap: "Sesi kelas dengan instruktur di depan papan tulis.",
  },
  kelasFotoBersama: {
    src: kelasFotoBersama,
    alt: "Peserta pelatihan K3 berseragam biru berfoto bersama di ruang kelas sambil mengacungkan jempol dan tanda OK",
    cap: "Foto bersama peserta di ruang kelas.",
  },
  latihan: {
    src: latihan,
    alt: "Peserta pelatihan K3 mengerjakan latihan tertulis di meja berderet dalam ruang kelas",
    cap: "Peserta mengerjakan latihan tertulis.",
  },
  p3kSesi: {
    src: p3kSesi,
    alt: "Peserta pelatihan petugas P3K duduk di meja berpelat nama mengikuti sesi materi di ruang pertemuan",
    cap: "Sesi materi pelatihan petugas P3K.",
  },
  p3kFotoBersama: {
    src: p3kFotoBersama,
    alt: "Peserta pelatihan dan sertifikasi petugas P3K berfoto bersama memegang pelat nama di depan spanduk pelatihan",
    cap: "Foto bersama peserta pelatihan petugas P3K.",
  },
  manufaktur: {
    src: manufaktur,
    alt: "Peserta pelatihan K3 menyimak materi di layar proyektor dalam ruang kelas berdinding biru",
    cap: "Sesi materi dengan layar proyektor.",
  },
  pubtFotoBersama: {
    src: pubtFotoBersama,
    alt: "Peserta dan instruktur pelatihan K3 berfoto bersama di ruang kelas, banyak yang mengacungkan jempol",
    cap: "Peserta dan instruktur berfoto bersama.",
  },
  kelasBiru: {
    src: kelasBiru,
    alt: "Peserta pelatihan K3 duduk di meja berderet dalam ruang kelas berdinding biru dengan proyektor di langit-langit",
    cap: "Peserta mengikuti sesi materi di kelas.",
  },
  briefing: {
    src: briefing,
    alt: "Instruktur memberi pengarahan keselamatan kepada peserta pelatihan K3 berhelm putih di bengkel dengan overhead crane",
    cap: "Pengarahan keselamatan sebelum praktik di bengkel.",
  },
  bengkel: {
    src: bengkel,
    alt: "Peserta pelatihan sertifikasi K3 berhelm putih berbaris di bengkel berlantai hijau, instruktur berdiri di depan barisan",
    cap: "Peserta berbaris di bengkel sebelum praktik.",
  },
  kelasLebar: {
    src: kelasLebar,
    alt: "Peserta pelatihan K3 membawa laptop duduk di kelas luas, pengajar berdiri di sisi kanan ruangan",
    cap: "Kelas dengan peserta berlaptop.",
  },
  crane: {
    src: crane,
    alt: "Peserta praktik pengangkatan dengan overhead crane berhelm putih berdiri berjajar di depan kait crane besar di bengkel",
    cap: "Praktik lapangan pengangkatan dengan overhead crane.",
  },
} satisfies Record<string, Foto>;

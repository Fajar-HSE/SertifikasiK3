# Sistem tampilan "Berkas Resmi, versi lembut"

Kertas hangat, tinta pekat, satu warna aksen. Semua permukaan bersudut membulat. Gerak halus lewat Lenis dan ScrollCraft.

## Warna
- Kertas `#F4F0E8`, kertas-2 `#EAE5D9`, kartu `#FBF9F4`, garis `#D6CFBF`
- Tinta `#171512`, tinta-lembut `#4A453C`, tinta-redup `#6B6558`
- Aksen tunggal: oranye sinyal `#B93608` (di latar gelap `#FF6A2E`)
- Tidak ada warna kedua. Jangan memakai biru bawaan Tailwind.

## Huruf
- Satu keluarga: Outfit (variabel), dipakai untuk judul, isi, dan label.
- Judul: bobot 560, jarak huruf rapat (-0.03 sampai -0.045em). Label: huruf kapital kecil dengan jarak huruf lebar.
- Tidak ada huruf mono.

## Bentuk
- Skala sudut di `:root`: `--r-sm` 0.75rem, `--r-md` 1.25rem, `--r-lg` 1.75rem, `--r-xl` 2.25rem. Tombol, label, dan header berbentuk pil.
- Header melayang berbentuk pil, menempel di atas saat digulir.
- Bagian gelap dan kertas-2 adalah blok bersudut besar (`.block`), bukan pita penuh lebar. Footer dan pita CTA sama.
- Foto selalu di dalam bingkai membulat (`.photo-frame`), ada keterangan `Gbr. NN`.
- Kartu (stat, langkah, skema, tanya jawab) bergaris tipis dengan bayangan lembut. Efek angkat saat hover memakai properti `translate`, supaya tidak bentrok dengan `transform` milik ScrollCraft.

## Gerak
- Gulir lembut: Lenis (`lerp 0.085`), dimuat di `BaseLayout`. Mati bila `prefers-reduced-motion`. Layar sentuh tetap gulir bawaan.
- ScrollCraft (`public/scrollcraft/scrollcraft.js`) hanya dimuat di halaman dengan prop `motion` (beranda). Atribut yang dipakai:
  - `data-sc-act="flow"` pada bagian, `data-sc-cue` + `data-sc-kinetic="lines"` pada h2
  - `data-sc-reveal` dan `data-sc-parallax` pada foto
  - `data-sc-in` + `data-sc-stagger` pada grid dan daftar
  - `data-sc-count` pada angka fakta
  - `data-sc-act="pan"` untuk rel foto horizontal (§ 05)
  - `data-sc-magnet` pada tombol, `data-sc-spotlight` pada kartu skema
- CSS mekanisme ada di `src/styles/scrollcraft-devices.css`. Bila mesin gagal dimuat, kelas `sc-fail` melepas semua penyembunyian awal.
- Mode kurangi gerak: semua konten tampil langsung, rel foto menjadi area geser horizontal biasa.

## Pustaka
- Tailwind CSS 4 (plugin Vite) dan DaisyUI 5 (tema `berkas`, radius membulat)
- shadcn/ui (Radix) untuk menu ponsel (`Sheet`, ada `data-lenis-prevent`) dan tanya jawab (`Accordion`)
- Three.js untuk helm 3D di hero. Dimuat malas, hanya saat panel terlihat. Ada gambar SVG cadangan.
- Lenis untuk gulir lembut.

## Aturan
- Jangan ubah `public/admin/*` dan CSP `/admin/*`: dipakai Decap CMS.
- Build dengan `astro build`. Jangan jalankan `astro check` (memindai berkas Decap yang diminifikasi).
- Menambah animasi ke halaman lain: beri `motion` pada `BaseLayout`, lalu pakai atribut `data-sc-*` di atas.

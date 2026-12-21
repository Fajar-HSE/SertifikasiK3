# Sistem tampilan "Berkas Resmi"

Tampilan portal meniru dokumen resmi: kertas hangat, tinta pekat, garis tipis, satu warna aksen.

## Warna
- Kertas `#F2EEE5`, kertas-2 `#E9E4D8`, garis `#CFC8B8`
- Tinta `#171512`, tinta-lembut `#4A453C`, tinta-redup `#6B6558`
- Aksen tunggal: oranye sinyal `#B93608` (di latar gelap `#FF6A2E`)
- Tidak ada warna kedua. Jangan memakai biru bawaan Tailwind.

## Huruf
- Tampilan: Fraunces (variabel, opsz)
- Isi: Instrument Sans
- Label dan keterangan gambar: IBM Plex Mono

## Tata letak
- Lebar isi maksimum satu kolom `.wrap`, 12 kolom di layar besar.
- Sudut tajam (radius 0), garis rambut 1 px, tanpa bayangan.
- Setiap bagian beranda bernomor `§ 01` sampai `§ 06` dengan label mono.
- Foto selalu ada keterangan `Gbr. NN`. Alt teks hanya menggambarkan yang terlihat.
- Gerak: muncul saat digulir (`[data-reveal]`), mati bila `prefers-reduced-motion`.

## Pustaka
- Tailwind CSS 4 (plugin Vite) dan DaisyUI 5 (tema `berkas`, semua radius 0)
- shadcn/ui (Radix) untuk menu ponsel (`Sheet`) dan tanya jawab (`Accordion`), disesuaikan ke token DaisyUI
- Three.js untuk helm 3D di hero. Dimuat malas, hanya saat panel terlihat. Ada gambar SVG cadangan.

## Aturan
- Jangan ubah `public/admin/*` dan CSP `/admin/*`: dipakai Decap CMS.
- Build dengan `astro build`. Jangan jalankan `astro check` (memindai berkas Decap yang diminifikasi).

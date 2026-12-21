// Isi base_url dengan domain yang sedang dibuka, sehingga login OAuth jalan
// di sertifikasik3.my.id maupun di alamat *.pages.dev. Sisa konfigurasi dari config.yml.
CMS.init({
  config: {
    backend: { base_url: window.location.origin },
  },
});

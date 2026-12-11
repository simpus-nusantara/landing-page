<p align="center">
  <img src="assets/img/Maskot%20Simpus%20Nusantara%20Ceria.png" alt="Maskot SIMPUS Nusantara: karakter anak muda bertopi dan berjaket hijau tosca, mengacungkan jempol sambil membawa laptop" width="280">
</p>

<h1 align="center">SIMPUS Nusantara — Landing Page</h1>

<p align="center"><b>Aplikasi SIMPUS Open Source, dibangun bersama untuk puskesmas Indonesia.</b></p>

---

Repositori ini berisi **situs perkenalan (landing page) SIMPUS Nusantara**: sistem informasi puskesmas open source yang dibangun bersama puskesmas, Dinkes, kampus, dan pengembang dari seluruh Indonesia.

> Repositori ini hanya berisi **halaman web promosi dan informasi**. Ini bukan kode aplikasi SIMPUS itu sendiri.

🌐 **Situs:** https://simpus-nusantara.github.io/landing-page/

## Apa yang dijelaskan di situs ini

| Bagian | Isi | Tautan |
|---|---|---|
| Hero | Ringkasan proyek, pesan open source & kolaborasi | [/](https://simpus-nusantara.github.io/landing-page/) |
| Open Source | Prinsip keterbukaan, alur usulan fitur, cara berkontribusi | [#opensource](https://simpus-nusantara.github.io/landing-page/#opensource) |
| Fitur & Integrasi | BPJS P-Care, Antrean Mobile JKN, SATUSEHAT, ASIK, kepatuhan regulasi | [#integrasi](https://simpus-nusantara.github.io/landing-page/#integrasi) |
| Umum & Premium | Perbandingan versi gratis (mandiri) dan versi berlayanan terkelola | [#versi](https://simpus-nusantara.github.io/landing-page/#versi) |
| Migrasi | Tahapan pindah dari sistem lama | [#migrasi](https://simpus-nusantara.github.io/landing-page/#migrasi) |
| Untuk Dinkes | Dashboard monitoring puskesmas | [#dinkes](https://simpus-nusantara.github.io/landing-page/#dinkes) |
| **Komunitas** | Forum, klinik bug & usulan fitur, program developer lokal | [#mitra](https://simpus-nusantara.github.io/landing-page/#mitra) |
| FAQ | Lisensi, biaya, data pasien, cara jadi mitra | [#faq](https://simpus-nusantara.github.io/landing-page/#faq) |
| Kontak | Jadwalkan demo, WhatsApp, email | [#kontak](https://simpus-nusantara.github.io/landing-page/#kontak) |

Bagian **Komunitas** ([`#mitra`](https://simpus-nusantara.github.io/landing-page/#mitra)) adalah pintu masuk untuk developer lokal, konsultan IT, dan kampus yang ingin memasang dan mendampingi SIMPUS Nusantara di wilayahnya.

## Struktur repositori

```
.
├── index.html     Seluruh konten halaman (satu halaman, bahasa Indonesia)
├── style.css      Gaya tampilan (responsif, tanpa framework)
├── script.js      Interaksi: menu mobile, animasi grafik dashboard, tahun footer
├── assets/img/    Gambar dan ikon
├── Dockerfile     Opsional, untuk menyajikan situs dengan Nginx
└── README.md
```

Situs ini **statis**: HTML, CSS, dan JavaScript biasa, tanpa proses build dan tanpa dependensi. Satu-satunya sumber daya eksternal adalah font *Plus Jakarta Sans* dari Google Fonts.

## Menjalankan di komputer sendiri

```bash
git clone https://github.com/simpus-nusantara/landing-page.git
cd landing-page
python3 -m http.server 8080
```

Buka http://localhost:8080. Perubahan pada berkas langsung terlihat setelah halaman di-refresh.

## Panduan mengubah konten

| Ingin mengubah | Cari di |
|---|---|
| Teks, harga, FAQ, tautan | `index.html`, cari id bagiannya (`id="versi"`, `id="faq"`, `id="mitra"`, dll.) |
| Menu navigasi | `index.html`, elemen `<nav id="site-nav">` di bagian atas |
| Warna, jarak, tipografi | `style.css`, variabel di bagian `:root` |
| Perilaku menu mobile dan animasi | `script.js` |
| Nomor WhatsApp dan email kontak | `index.html`, cari `wa.me` dan `mailto:` |

Beberapa tempat di `index.html` diberi komentar `TODO` (tautan repositori aplikasi, nama lisensi, tautan forum dan issue tracker). Isi ini begitu tersedia.

## Publikasi (GitHub Pages)

Situs disajikan oleh GitHub Pages dari branch `main`, folder root. Setiap *push* ke `main` otomatis dipublikasikan dalam beberapa menit.

Pengaturan: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.

## Cara berkontribusi

Perbaikan teks, tampilan, aksesibilitas, dan terjemahan sangat disambut.

1. *Fork* repositori ini dan buat branch baru dari `main`.
2. Ubah berkas yang perlu dan cek hasilnya secara lokal.
3. Kirim *pull request* dengan penjelasan singkat apa yang berubah dan alasannya.

Menemukan salah ketik atau informasi yang keliru? Buka *issue*. Pastikan klaim di situs sesuai dengan kondisi proyek yang sebenarnya.

## Kontak

- WhatsApp: [+62 896-9993-5552](https://wa.me/6289699935552)
- Email: info@kliksimpus.com
- YouTube: [@kliksimpus](https://www.youtube.com/@kliksimpus)

SIMPUS Nusantara dikoordinasikan oleh PT Mitra Bestari Teknologi bersama komunitas.

## Lisensi

<!-- TODO: cantumkan nama lisensi dan tambahkan berkas LICENSE -->
Lisensi belum dicantumkan. Tambahkan berkas `LICENSE` di repositori ini.

# Dokumentasi SIMPUS Nusantara

Situs dokumentasi statis (HTML, CSS, JavaScript biasa) tanpa proses build. Letaknya di luar proyek `simpus-laravel`.

## Melihat

Buka `index.html` di browser, atau jalankan server statis:

```bash
cd dokumentasi
php -S localhost:8080
```

## Struktur

```
index.html            Beranda
panduan/*.html        Halaman panduan
assets/docs.css       Gaya (terang dan gelap)
assets/docs.js        Navigasi, pencarian, daftar isi, tema
assets/img/           Gambar
```

## Menambah halaman

1. Salin `panduan/memulai.html` menjadi `panduan/<nama>.html`, ubah judul dan isi.
2. Atur `data-halaman="panduan/<nama>.html"` pada `<body>`.
3. Di `assets/docs.js`, cari halaman itu di `NAV` lalu tambahkan `siap: true`. Sidebar, pencarian, dan tombol sebelumnya/berikutnya mengikuti.

Komponen yang tersedia: `.langkah` (daftar bernomor), `.catatan` (`.tip`, `.awas`, `.bahaya`), `.kartu-grid`/`.kartu`, tabel, `figure`, dan `kbd`.

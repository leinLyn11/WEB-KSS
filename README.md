# Versi Web (Node.js + Express + MongoDB)

## Persiapan
1. Pasang Node.js 18 atau lebih baru (https://nodejs.org) dan pastikan MongoDB menyala.
2. Jalankan `database/siapkan_database.js` (lihat README di folder induk).

## Menjalankan
```
cd web
npm install
npm start
```
Buka http://localhost:3000

Opsi lingkungan (boleh dilewati): `MONGO_URI` (default `mongodb://localhost:27017`), `DB_NAME`
(default `klinik_sehat_sentosa`), `PORT` (default 3000), `SESSION_SECRET`.

## Demo tiga peran sekaligus
Halaman awal (`/`) menyediakan tiga pintu masuk: `/login/pasien`, `/login/dokter`, dan `/login/admin`.
Seluruh aplikasi memakai satu sesi dan satu cookie, tetapi tiap peran punya "guard" (slot login) sendiri
di dalam sesi itu, mirip guard `web` dan `admin` pada Laravel. Karena itu pasien, dokter, dan admin bisa login
**bersamaan di satu browser dan satu alamat** (buka tiga tab). Guard dipilih dari alamat (`/pasien`, `/dokter`,
`/admin`), dan tombol Keluar hanya mengeluarkan peran di tab itu.

## Struktur
```
server.js            titik masuk, session, pemasangan route
config/db.js         koneksi MongoDB
lib/                 helpers, password (PBKDF2), id otomatis, konfigurasi data master
middleware/auth.js   guard per peran (tentukanGuard), cek login dan peran, logout
services/            logika bisnis: kunjungan, pengadaan, laporan (aggregation)
routes/              auth (pilih peran, login, daftar), pasien (+ api dropdown berantai), dokter, admin
views/               halaman EJS per peran + partials
public/              css dan js sisi browser
```

## Tampilan (redesain)
- Home publik `/` khusus pasien (Tailwind CDN + GSAP + Material Symbols). Bagian ada di `views/home/sections/*.ejs`, konten statis di `lib/konten.js`, data poli & dokter diambil dari MongoDB.
- Admin & dokter tidak ditautkan dari home: buka `/admin` atau `/dokter` langsung, lalu login di `/login/admin` / `/login/dokter`.
- Palet: #F8FCFB (snow), #C9FDD7 (mint), #79D1C3 (teal), #6892D5 (sky) — diatur di `resources/css/theme.css`.

## Struktur (dipisah per file seperti game_store)
```
resources/css/app.css            pintu masuk CSS -> import theme, base, components/*
resources/css/theme.css          warna palet, font, bayangan
resources/css/base.css           gaya elemen HTML dasar
resources/css/components/*.css   satu file per komponen (button, card, table, ...)

resources/js/app.js              pintu masuk JS -> daftarkan semua modul
resources/js/core/boot.js        pemasang modul lewat atribut data-js="nama"
resources/js/core/gsap.js        GSAP + ScrollTrigger + helper animasi masuk
resources/js/modules/*.js        satu file per perilaku (navbar, hero, counter, reveal,
                                 stagger, doctor-slider, page-anim, flash, dynamic-rows,
                                 cost-estimate, visit-form)

views/partials/head.ejs, foot.ejs    kerangka halaman login/pasien/dokter/admin/pemasok
views/partials/header/*.ejs          topbar, menu per peran, menu akun
views/partials/layout/*.ejs          aset <head> (font, CSS) dan <script>
views/partials/flash.ejs, footer.ejs
views/components/ui/*.ejs            komponen kecil dipakai ulang (brand, section-title, ...)
views/home/index.ejs + sections/*    halaman home per bagian
```
- `npm start` otomatis menjalankan `npm run build` (CSS -> public/css/app.css, JS -> public/js/app.js).
- Saat mengubah tampilan jalankan `npm run dev:css` dan `npm run dev:js` di terminal terpisah.

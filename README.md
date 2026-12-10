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





- `npm start` otomatis menjalankan `npm run build` (CSS -> public/css/app.css, JS -> public/js/app.js).
- Saat mengubah tampilan jalankan `npm run dev:css` dan `npm run dev:js` di terminal terpisah.

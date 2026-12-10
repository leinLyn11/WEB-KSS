# Klinik Sehat Sentosa (Web)

Aplikasi web klinik untuk pasien, dokter, admin, dan pemasok.

## Alat yang digunakan

| Alat | Fungsi |
|------|--------|
| Node.js (versi 18 atau lebih baru) | Menjalankan aplikasi |
| npm | Memasang paket dan menjalankan perintah |
| Express | Framework server web |
| express-session | Sesi login |
| EJS | Template halaman |
| MongoDB | Database |
| Driver `mongodb` | Penghubung Node.js ke MongoDB |
| Tailwind CSS | Gaya tampilan |
| esbuild | Membundel JavaScript |
| GSAP | Animasi |
| Git | Pengelolaan versi kode |

## Cara menjalankan

1. Pasang Node.js (https://nodejs.org) dan MongoDB, lalu pastikan MongoDB sudah menyala.
2. Siapkan database dengan menjalankan `database/siapkan_database.js` (ada di folder induk proyek, bukan di folder ini).
3. Pasang paket:
   ```
   npm install
   ```
4. Jalankan aplikasi:
   ```
   npm start
   ```
5. Buka http://localhost:3000

`npm start` otomatis membangun CSS dan JS terlebih dahulu.

## Pengaturan opsional

Atur lewat environment variable bila perlu:

| Variabel | Bawaan |
|----------|--------|
| `MONGO_URI` | `mongodb://localhost:27017` |
| `DB_NAME` | `klinik_sehat_sentosa` |
| `PORT` | `3000` |
| `SESSION_SECRET` | nilai bawaan di `server.js` (ganti saat dipakai sungguhan) |

## Saat mengubah tampilan

Jalankan dua perintah ini di terminal terpisah:

```
npm run dev:css
npm run dev:js
```

## Halaman login

| Peran | Alamat |
|-------|--------|
| Pasien | `/login/pasien` |
| Dokter | `/login/dokter` |
| Admin | `/login/admin` |
| Pemasok | `/login/pemasok` (tidak ditautkan dari halaman awal) |

Setiap peran punya sesi login sendiri, jadi beberapa peran bisa login bersamaan di satu browser (buka tab berbeda).

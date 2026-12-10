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
2. Siapkan database: buka `database/seeder.js`, lalu salin seluruh isinya ke mongosh (jangan lewat `load()`).
   Jalankan hanya pada database kosong agar data tidak dobel. Jika sudah pernah diisi, jalankan dulu perintah ini
   (menghapus semua isi database tersebut):
   ```
   use klinik_sehat_sentosa
   db.dropDatabase()
   ```
   Seeder mengisi 17 collection utama.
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
| `SESSION_SECRET` | nilai bawaan di `server.js` |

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
| Pemasok | `/login/pemasok` |

Setiap peran punya sesi login sendiri, jadi beberapa peran bisa login bersamaan di satu browser.

## Akun contoh dari seeder

| Peran | Username | Password |
|-------|----------|----------|
| Admin | `admin` | `admin123` |
| Dokter | `dokter1` sampai `dokter6` | `dokter123` |
| Pasien | `pasien1` sampai `pasien11` | `pasien123` |
| Pemasok | `pemasok1` sampai `pemasok3` | `pemasok123` |

## PDM DAN ERD
mohon untuk mengunduh file pdm dan erd yang sudah ternomalisasi hinga 3NF yang sudah dijelaskan di laporan terlebih dahulu untuk meihatnya, dikarenakan jika di masukkan di laporan gambarnya menjadi buram

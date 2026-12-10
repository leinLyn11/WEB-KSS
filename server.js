const express = require('express');
const session = require('express-session');
const path = require('path');
const { connect } = require('./config/db');
const helpers = require('./lib/helpers');
const { tentukanGuard } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET = process.env.SESSION_SECRET || 'klinik-sehat-sentosa-rahasia';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.locals.fmt = helpers;                      // fungsi format tersedia di semua tampilan

// Satu sesi dan satu cookie. Tiap peran (pasien, dokter, admin) punya "guard" sendiri di dalam
// sesi itu (req.session.guards), jadi ketiganya bisa login bersamaan di satu browser.
app.use(session({
  name: 'klinik_sid',
  secret: SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 8, httpOnly: true, sameSite: 'lax' }
}));
app.use(tentukanGuard);

// data untuk tampilan: akun peran yang sedang dipakai dan pesan sekali tampil milik peran itu
app.use((req, res, next) => {
  res.locals.user = req.akun || null;
  res.locals.flash = null;
  res.locals.currentPath = req.originalUrl.split('?')[0];
  const f = req.session.flash;
  if (req.guard && f && f[req.guard]) {
    res.locals.flash = f[req.guard];
    delete f[req.guard];
  }
  next();
});

app.use('/pasien', require('./routes/pasien'));
app.use('/dokter', require('./routes/dokter'));
app.use('/admin', require('./routes/admin'));
app.use('/pemasok', require('./routes/pemasok'));
app.use('/', require('./routes/home'));
app.use('/', require('./routes/auth'));

app.use((req, res) => {
  res.status(404).render('error', { kode: 404, pesan: 'Halaman tidak ditemukan.' });
});
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { kode: 500, pesan: 'Terjadi kesalahan pada server: ' + err.message });
});

connect()
  .then(() => app.listen(PORT, () => console.log(`Klinik Sehat Sentosa berjalan di http://localhost:${PORT}`)))
  .catch((e) => {
    console.error('Gagal terhubung ke MongoDB:', e.message);
    console.error('Pastikan MongoDB menyala di localhost:27017 (atau atur MONGO_URI).');
    process.exit(1);
  });

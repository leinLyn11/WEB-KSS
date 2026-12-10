const express = require('express');
const { getDb } = require('../config/db');
const password = require('../lib/password');
const { nextId } = require('../lib/ids');
const { UserError, parseTgl, wrap, flash, aksi } = require('../lib/helpers');
const { homeFor } = require('../middleware/auth');

const router = express.Router();
const ROLES = ['pasien', 'dokter', 'admin', 'pemasok'];
const NAMA = { pasien: 'Pasien', dokter: 'Dokter', admin: 'Admin', pemasok: 'Pemasok' };

async function namaTampil(db, p) {
  if (p.role === 'pasien' && p.id_pasien != null) {
    const x = await db.collection('pasien').findOne({ id_pasien: p.id_pasien });
    return x ? x.nama_pasien : p.username;
  }
  if (p.role === 'dokter' && p.id_dokter != null) {
    const x = await db.collection('dokter').findOne({ id_dokter: p.id_dokter });
    return x ? x.nama_dokter : p.username;
  }
  if (p.role === 'pemasok' && p.id_pemasok != null) {
    const x = await db.collection('pemasok').findOne({ id_pemasok: p.id_pemasok });
    return x ? x.nama_pemasok : p.username;
  }
  return 'Administrator';
}

// "guard" per peran: login satu peran mengisi slotnya sendiri di sesi yang sama
async function masukkan(req, db, p) {
  req.session.guards = req.session.guards || {};
  req.session.guards[p.role] = { id_akun: p.id_akun, username: p.username, role: p.role,
    id_pasien: p.id_pasien == null ? null : p.id_pasien, id_dokter: p.id_dokter == null ? null : p.id_dokter,
    id_klinik: p.id_klinik == null ? null : p.id_klinik, id_pemasok: p.id_pemasok == null ? null : p.id_pemasok,
    nama: await namaTampil(db, p) };
  req.akun = req.session.guards[p.role];
}

function cekRole(req, res, next) {
  if (!ROLES.includes(req.params.role)) {
    return res.status(404).render('error', { kode: 404, pesan: 'Peran tidak dikenal.' });
  }
  next();
}

// home ada di routes/home.js; /login polos diarahkan ke login pasien
router.get('/login', (req, res) => res.redirect('/login/pasien'));

router.get('/login/:role', cekRole, (req, res) => {
  if (req.akun) return res.redirect(homeFor(req.akun));
  res.render('auth/login', { role: req.params.role, namaPeran: NAMA[req.params.role] });
});

router.post('/login/:role', cekRole, wrap(async (req, res) => {
  const db = getDb(), role = req.params.role, kembali = '/login/' + role;
  const p = await db.collection('akun').findOne({ username: String(req.body.username || '').trim() });
  if (!p || !password.verify(req.body.password || '', p.password_hash)) {
    flash(req, 'error', 'Username atau password salah.');
    return res.redirect(kembali);
  }
  if (p.role !== role) {
    flash(req, 'error', `Akun ini adalah akun ${NAMA[p.role] || p.role}. Silakan masuk lewat halaman ${NAMA[p.role] || p.role}.`);
    return res.redirect(kembali);
  }
  await masukkan(req, db, p);
  res.redirect(homeFor(req.akun));
}));

router.get('/register', (req, res) => {
  if (req.akun) return res.redirect(homeFor(req.akun));
  res.render('auth/register');
});

router.post('/register', wrap(async (req, res) => {
  const db = getDb();
  await aksi(req, res, '/register', async () => {
    const b = req.body;
    const nama = (b.nama_pasien || '').trim();
    const username = (b.username || '').trim().toLowerCase();
    const lahir = parseTgl(b.tgl_lahir);
    if (!nama || nama.length > 50) throw new UserError('Nama wajib diisi (maksimal 50 karakter).');
    if (!lahir) throw new UserError('Tanggal lahir tidak valid.');
    if (!/^[a-z0-9_]{4,20}$/.test(username)) throw new UserError('Username 4-20 karakter: huruf kecil, angka, atau garis bawah.');
    if ((b.password || '').length < 6) throw new UserError('Password minimal 6 karakter.');
    if (b.password !== b.konfirmasi) throw new UserError('Konfirmasi password tidak sama.');
    if (await db.collection('akun').findOne({ username })) throw new UserError('Username sudah dipakai.');

    const idPasien = await nextId(db, 'pasien', 'id_pasien');
    await db.collection('pasien').insertOne({ id_pasien: idPasien, nama_pasien: nama, tgl_lahir: lahir, alamat: (b.alamat || '').trim().slice(0, 100) });
    const idAkun = await nextId(db, 'akun', 'id_akun');
    const akun = { id_akun: idAkun, username, password_hash: password.hash(b.password), role: 'pasien', id_pasien: idPasien, id_dokter: null, id_klinik: null, id_pemasok: null };
    await db.collection('akun').insertOne(akun);
    await masukkan(req, db, akun);
    flash(req, 'ok', 'Pendaftaran berhasil. Selamat datang!');
    res.redirect('/pasien');
  });
}));

module.exports = router;

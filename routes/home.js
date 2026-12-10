// Halaman home publik: hanya untuk pasien. Tidak ada tautan ke /admin atau /dokter.
const express = require('express');
const { getDb } = require('../config/db');
const { wrap } = require('../lib/helpers');
const fs = require('fs');
const path = require('path');
const konten = require('../lib/konten');

// cek file gambar di folder public; kalau tidak ada, view memakai ikon cadangan
const PUBLIC = path.join(__dirname, '..', 'public');
const ada = (url) => (url && fs.existsSync(path.join(PUBLIC, url)) ? url : null);

const router = express.Router();

router.get('/', wrap(async (req, res) => {
  const db = getDb();
  const [klinik, poli, dokter, totalPasien] = await Promise.all([
    db.collection('klinik').findOne({}, { sort: { id_klinik: 1 } }),
    db.collection('poli').find().sort({ id_poli: 1 }).toArray(),
    db.collection('dokter').find().sort({ nama_dokter: 1 }).toArray(),
    db.collection('pasien').countDocuments()
  ]);
  const namaPoli = Object.fromEntries(poli.map((p) => [p.id_poli, p.nama_poli]));
  // nama, alamat, dan telepon diambil dari collection klinik (sesuai PDM); sisanya konten statis
  const k = { ...konten, klinik: { ...konten.klinik,
    ...(klinik ? { nama: klinik.nama_klinik, alamat: klinik.alamat, telp: klinik.no_telp } : {}) } };
  res.render('home/index', {
    k, totalPasien,
    foto: { hero: ada(k.gambar.hero), tentang1: ada(k.gambar.tentang1), tentang2: ada(k.gambar.tentang2) },
    poli: poli.map((p) => ({ ...p, foto: ada(k.gambarPoli(p.id_poli)) })),
    dokter: dokter.map((d) => ({ ...d, nama_poli: namaPoli[d.id_poli] || '-' })),
    pasien: req.session.guards ? req.session.guards.pasien || null : null
  });
}));

module.exports = router;

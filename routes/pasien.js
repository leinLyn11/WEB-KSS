const express = require('express');
const { getDb } = require('../config/db');
const { requireRole, logout } = require('../middleware/auth');
const { wrap, flash, aksi } = require('../lib/helpers');
const svc = require('../services/kunjunganService');

const router = express.Router();
router.use(requireRole('pasien'));
router.post('/logout', logout);
router.use('/api', require('./api'));

router.get('/', wrap(async (req, res) => {
  const daftar = await svc.daftarKunjungan(getDb(), { id_pasien: req.akun.id_pasien });
  res.render('pasien/dashboard', { daftar });
}));

router.get('/buat', wrap(async (req, res) => {
  res.render('pasien/buat', { poli: await svc.daftarPoli(getDb()) });
}));

router.post('/buat', wrap(async (req, res) => {
  await aksi(req, res, '/pasien/buat', async () => {
    const id = await svc.buatKunjungan(getDb(), {
      idPasien: req.akun.id_pasien, idDokter: req.body.id_dokter, idJadwal: req.body.id_jadwal, keluhan: req.body.keluhan
    });
    flash(req, 'ok', 'Kunjungan berhasil dibuat. Tiket Anda sudah diterima dokter.');
    res.redirect('/pasien/kunjungan/' + id);
  });
}));

router.get('/kunjungan/:id', wrap(async (req, res) => {
  const d = await svc.detail(getDb(), req.params.id);
  if (!d || d.kunjungan.id_pasien !== req.akun.id_pasien) {
    return res.status(404).render('error', { kode: 404, pesan: 'Kunjungan tidak ditemukan.' });
  }
  res.render('pasien/detail', { d, metode: svc.METODE });
}));

router.post('/kunjungan/:id/bayar', wrap(async (req, res) => {
  const kembali = '/pasien/kunjungan/' + req.params.id;
  await aksi(req, res, kembali, async () => {
    await svc.bayar(getDb(), { idKunjungan: req.params.id, idPasien: req.akun.id_pasien, metode: req.body.metode });
    flash(req, 'ok', 'Pembayaran berhasil. Terima kasih!');
    res.redirect(kembali);
  });
}));

module.exports = router;

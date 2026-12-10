// Halaman pemasok: hanya lewat URL /pemasok (tidak ditautkan dari home), wajib login peran pemasok.
const express = require('express');
const { getDb } = require('../config/db');
const { requireRole, logout } = require('../middleware/auth');
const { wrap } = require('../lib/helpers');
const svc = require('../services/pengadaanService');

const router = express.Router();
router.use(requireRole('pemasok'));
router.post('/logout', logout);

router.get('/', wrap(async (req, res) => {
  const db = getDb();
  const [pemasok, daftar] = await Promise.all([
    db.collection('pemasok').findOne({ id_pemasok: req.akun.id_pemasok }),
    svc.riwayat(db, { id_pemasok: req.akun.id_pemasok })
  ]);
  const total = daftar.reduce((a, p) => a + (p.total || 0), 0);
  res.render('pemasok/dashboard', { pemasok, daftar, total });
}));

router.get('/pengadaan/:id', wrap(async (req, res) => {
  const db = getDb();
  const p = await db.collection('pengadaan').findOne({ id_pengadaan: Number(req.params.id), id_pemasok: req.akun.id_pemasok });
  if (!p) return res.status(404).render('error', { kode: 404, pesan: 'Pengadaan tidak ditemukan.' });
  const detail = await db.collection('detail_pengadaan').aggregate([
    { $match: { id_pengadaan: p.id_pengadaan } },
    { $lookup: { from: 'obat', localField: 'id_obat', foreignField: 'id_obat', as: 'obat' } },
    { $unwind: '$obat' },
    { $addFields: { subtotal: { $multiply: ['$jumlah', '$harga_satuan'] } } }
  ]).toArray();
  res.render('pemasok/detail', { p, detail });
}));

module.exports = router;

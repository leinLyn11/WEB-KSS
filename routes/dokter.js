const express = require('express');
const { getDb } = require('../config/db');
const { requireRole, logout } = require('../middleware/auth');
const { wrap, flash, aksi, toArray, todayUTC } = require('../lib/helpers');
const svc = require('../services/kunjunganService');

const router = express.Router();
router.use(requireRole('dokter'));
router.post('/logout', logout);

router.get('/', wrap(async (req, res) => {
  const db = getDb();
  const idDokter = req.akun.id_dokter;
  const antrian = await svc.daftarKunjungan(db, { id_dokter: idDokter, status_kunjungan: { $ne: 'selesai' } },
    { tgl_kunjungan: 1, no_antrian: 1 });
  const riwayat = await svc.daftarKunjungan(db, { id_dokter: idDokter, status_kunjungan: 'selesai' });
  const jadwal = await svc.jadwalTersedia(db, idDokter);
  res.render('dokter/dashboard', { antrian, riwayat: riwayat.slice(0, 10), jadwal: jadwal.slice(0, 7) });
}));

router.get('/kunjungan/:id', wrap(async (req, res) => {
  const db = getDb();
  const d = await svc.detail(db, req.params.id);
  if (!d || d.kunjungan.id_dokter !== req.akun.id_dokter) {
    return res.status(404).render('error', { kode: 404, pesan: 'Kunjungan tidak ditemukan.' });
  }
  let penyakit = [], obat = [];
  if (d.kunjungan.status_kunjungan === 'diperiksa') {
    penyakit = await db.collection('penyakit').find().sort({ nama_penyakit: 1 }).toArray();
    obat = await db.collection('obat').aggregate([
      { $lookup: { from: 'stok_obat', localField: 'id_obat', foreignField: 'id_obat', as: 'stok' } },
      { $addFields: { stok: { $ifNull: [{ $arrayElemAt: ['$stok.stok', 0] }, 0] } } },
      { $sort: { nama_obat: 1 } }
    ]).toArray();
  }
  res.render('dokter/kunjungan', { d, penyakit, obat, tarif: d.poli ? d.poli.tarif_jasa || 0 : 0 });
}));

router.post('/kunjungan/:id/mulai', wrap(async (req, res) => {
  const kembali = '/dokter/kunjungan/' + req.params.id;
  await aksi(req, res, kembali, async () => {
    await svc.mulaiPeriksa(getDb(), req.params.id, req.akun.id_dokter);
    flash(req, 'ok', 'Pemeriksaan dimulai. Silakan isi diagnosa dan resep.');
    res.redirect(kembali);
  });
}));

router.post('/kunjungan/:id/periksa', wrap(async (req, res) => {
  const kembali = '/dokter/kunjungan/' + req.params.id;
  await aksi(req, res, kembali, async () => {
    const b = req.body;
    const penyakit = toArray(b.penyakit), tindakan = toArray(b.tindakan);
    const namaBaru = toArray(b.nama_baru), jenisBaru = toArray(b.jenis_baru);
    const obat = toArray(b.obat), jumlah = toArray(b.jumlah), aturan = toArray(b.aturan);
    await svc.simpanPemeriksaan(getDb(), {
      idKunjungan: req.params.id, idDokter: req.akun.id_dokter,
      diagnosa: penyakit.map((p, i) => ({ id_penyakit: p, tindakan: tindakan[i], nama_baru: namaBaru[i], jenis_baru: jenisBaru[i] })),
      resep: obat.map((o, i) => ({ id_obat: o, jumlah: jumlah[i], aturan_pakai: aturan[i] })),
      biayaJasa: b.biaya_jasa
    });
    flash(req, 'ok', 'Pemeriksaan tersimpan. Tagihan sudah dikirim ke pasien.');
    res.redirect(kembali);
  });
}));

router.post('/kunjungan/:id/selesai', wrap(async (req, res) => {
  const kembali = '/dokter/kunjungan/' + req.params.id;
  await aksi(req, res, kembali, async () => {
    await svc.selesaikan(getDb(), req.params.id, req.akun.id_dokter);
    flash(req, 'ok', 'Kunjungan diselesaikan.');
    res.redirect('/dokter');
  });
}));

module.exports = router;

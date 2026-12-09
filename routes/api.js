// Data JSON untuk dropdown berantai pada form buat kunjungan (dipasang di /pasien/api).
const express = require('express');
const { getDb } = require('../config/db');
const { wrap, tglInput, tgl } = require('../lib/helpers');
const svc = require('../services/kunjunganService');

const router = express.Router();

router.get('/dokter', wrap(async (req, res) => {
  const list = await svc.dokterByPoli(getDb(), req.query.poli);
  res.json(list.map((d) => ({ id: d.id_dokter, nama: d.nama_dokter })));
}));

router.get('/jadwal', wrap(async (req, res) => {
  const list = await svc.jadwalTersedia(getDb(), req.query.dokter);
  res.json(list.map((j) => ({
    id: j.id_jadwal, tanggal: tglInput(j.tgl_praktik), tampil: tgl(j.tgl_praktik),
    jam: `${String(j.jam_mulai).slice(0, 5)} - ${String(j.jam_selesai).slice(0, 5)}`, sisa: j.sisa, kuota: j.kuota
  })));
}));

module.exports = router;

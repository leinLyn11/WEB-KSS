const express = require('express');
const { getDb } = require('../config/db');
const { requireRole, logout } = require('../middleware/auth');
const { UserError, wrap, flash, aksi, toArray, parseTgl } = require('../lib/helpers');
const { nextId } = require('../lib/ids');
const password = require('../lib/password');
const entities = require('../lib/entities');
const kunjungan = require('../services/kunjunganService');
const pengadaan = require('../services/pengadaanService');
const laporan = require('../services/laporanService');

const router = express.Router();
router.use(requireRole('admin'));
router.post('/logout', logout);

// ---------------------------------------------------------------- dashboard dan laporan
router.get('/', wrap(async (req, res) => const express = require('express');
const { getDb } = require('../config/db');
const { requireRole, logout } = require('../middleware/auth');
const { UserError, wrap, flash, aksi, toArray, parseTgl } = require('../lib/helpers');
const { nextId } = require('../lib/ids');
const password = require('../lib/password');
const entities = require('../lib/entities');
const kunjungan = require('../services/kunjunganService');
const pengadaan = require('../services/pengadaanService');
const laporan = require('../services/laporanService');

const router = express.Router();
router.use(requireRole('admin'));
router.post('/logout', logout);

// ---------------------------------------------------------------- dashboard dan laporan
router.get('/', wrap(async (req, res) => {
  res.render('admin/dashboard', { data: await laporan.dashboard(getDb()) });
}));

router.get('/laporan', wrap(async (req, res) => {
  res.render('admin/laporan', { data: await laporan.laporan(getDb()) });
}));

// ---------------------------------------------------------------- semua kunjungan (tiket masuk)
router.get('/kunjungan', wrap(async (req, res) => {
  const status = ['menunggu', 'diperiksa', 'menunggu_bayar', 'selesai'].includes(req.query.status) ? req.query.status : '';
  const daftar = await kunjungan.daftarKunjungan(getDb(), status ? { status_kunjungan: status } : {});
  res.render('admin/kunjungan', { daftar, status });
}));

// ---------------------------------------------------------------- pengadaan dan stok
router.get('/pengadaan', wrap(async (req, res) => {
  const db = getDb();
  res.render('admin/pengadaan', {
    pemasok: await db.collection('pemasok').find({ status_kontrak: 'aktif' }).sort({ nama_pemasok: 1 }).toArray(),
    obat: await db.collection('obat').find().sort({ nama_obat: 1 }).toArray(),
    riwayat: await pengadaan.riwayat(db)
  });
}));

router.post('/pengadaan', wrap(async (req, res) => {
  await aksi(req, res, '/admin/pengadaan', async () => {
    const b = req.body;
    const obat = toArray(b.obat), jumlah = toArray(b.jumlah), harga = toArray(b.harga);
    const id = await pengadaan.buatPengadaan(getDb(), {
      idPemasok: b.id_pemasok,
      items: obat.map((o, i) => ({ id_obat: o, jumlah: jumlah[i], harga_satuan: harga[i] }))
    });
    flash(req, 'ok', `Pengadaan #${id} tersimpan dan stok obat sudah bertambah.`);
    res.redirect('/admin/pengadaan');
  });
}));

router.get('/stok', wrap(async (req, res) => {
  res.render('admin/stok', { stok: await pengadaan.stokLengkap(getDb()) });
}));

// ---------------------------------------------------------------- data master (CRUD generik)
function entitas(req, res, next) {
  const ent = entities[req.params.entity];
  if (!ent) return res.status(404).render('error', { kode: 404, pesan: 'Data master tidak dikenal.' });
  req.ent = ent;
  req.key = req.params.entity;
  next();
}

// ambil opsi dropdown untuk field bertipe select
async function siapkanOpsi(db, ent) {
  const opsi = {};
  for (const f of ent.fields) {
    if (f.type !== 'select') continue;
    if (f.options) opsi[f.name] = f.options.map((o) => ({ value: o, label: o }));
    else {
      const rows = await db.collection(f.ref.col).find().sort({ [f.ref.label]: 1 }).toArray();
      opsi[f.name] = rows.map((r) => ({ value: r[f.ref.id], label: r[f.ref.label] }));
    }
  }
  return opsi;
}

// ubah isian form menjadi dokumen sesuai tipe field
function bacaForm(ent, body) {
  const doc = {};
  for (const f of ent.fields) {
    const v = String(body[f.name] === undefined ? '' : body[f.name]).trim();
    if (f.required && v === '') throw new UserError(`${f.label} wajib diisi.`);
    if (f.type === 'number') {
      if (v === '') doc[f.name] = null;
      else {
        const n = Number(v);
        if (isNaN(n) || n < 0) throw new UserError(`${f.label} harus berupa angka (tidak negatif).`);
        doc[f.name] = n;
      }
    } else if (f.type === 'date') {
      if (v === '') doc[f.name] = null;
      else {
        const d = parseTgl(v);
        if (!d) throw new UserError(`${f.label} tidak valid.`);
        doc[f.name] = d;
      }
    } else if (f.type === 'time') {
      doc[f.name] = v.length === 5 ? v + ':00' : v;
    } else if (f.type === 'select') {
      doc[f.name] = f.ref ? Number(v) : v;
      if (f.ref && isNaN(doc[f.name])) throw new UserError(`${f.label} tidak valid.`);
    } else {
      if (f.max && v.length > f.max) throw new UserError(`${f.label} maksimal ${f.max} karakter.`);
      doc[f.name] = v;
    }
  }
  return doc;
}

// kolom penghubung akun -> data induknya
const KOLOM_AKUN = { pasien: 'id_pasien', dokter: 'id_dokter', pemasok: 'id_pemasok' };

// field bertanda unik (mis. No. SIP) dicek di sini agar pesannya ramah, bukan error duplikat dari MongoDB
async function cekUnik(db, ent, doc, kecuali) {
  for (const f of ent.fields) {
    if (!f.unik || doc[f.name] === '' || doc[f.name] == null) continue;
    const filter = { [f.name]: doc[f.name] };
    if (kecuali != null) filter[ent.id] = { $ne: kecuali };
    if (await db.collection(ent.col).findOne(filter)) throw new UserError(`${f.label} sudah dipakai.`);
  }
}

// satu dokter hanya boleh punya satu jadwal per hari (UNIQUE gabungan id_dokter + tgl_praktik)
async function cekJadwalGanda(db, doc, kecualiId) {
  const filter = { id_dokter: doc.id_dokter, tgl_praktik: doc.tgl_praktik };
  if (kecualiId != null) filter.id_jadwal = { $ne: kecualiId };
  if (await db.collection('jadwal_praktik').findOne(filter)) {
    throw new UserError('Dokter ini sudah punya jadwal pada tanggal tersebut. Satu dokter hanya boleh punya satu jadwal per hari.');
  }
}

router.get('/master/:entity', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent;
  const rows = await db.collection(ent.col).find().sort(ent.sort || { [ent.id]: 1 }).toArray();
  const opsi = await siapkanOpsi(db, ent);
  res.render('admin/master_list', { key: req.key, ent, rows, opsi });
}));

router.get('/master/:entity/baru', entitas, wrap(async (req, res) => {
  res.render('admin/master_form', { key: req.key, ent: req.ent, row: null, opsi: await siapkanOpsi(getDb(), req.ent) });
}));

router.post('/master/:entity', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent;
  await aksi(req, res, `/admin/master/${req.key}/baru`, async () => {
    const doc = bacaForm(ent, req.body);
    await cekUnik(db, ent, doc, null);
    if (req.key === 'jadwal') await cekJadwalGanda(db, doc, null);
    const id = await nextId(db, ent.col, ent.id);
    await db.collection(ent.col).insertOne({ [ent.id]: id, ...(ent.defaults || {}), ...doc });
    let info = '';
    if (ent.akun) {                       // dokter/pasien/pemasok baru otomatis mendapat akun login
      const username = ent.akun + id, pw = ent.akun + '123';
      if (!(await db.collection('akun').findOne({ username }))) {
        await db.collection('akun').insertOne({
          id_akun: await nextId(db, 'akun', 'id_akun'), username, password_hash: password.hash(pw), role: ent.akun,
          id_pasien: ent.akun === 'pasien' ? id : null, id_dokter: ent.akun === 'dokter' ? id : null,
          id_klinik: null, id_pemasok: ent.akun === 'pemasok' ? id : null
        });
        info = ` Akun login: ${username} / ${pw}`;
      }
    }
    if (req.key === 'obat') {             // obat baru: siapkan baris stok = 0
      await db.collection('stok_obat').insertOne({ id_stok: await nextId(db, 'stok_obat', 'id_stok'), id_klinik: 1, id_obat: id, stok: 0 });
    }
    flash(req, 'ok', `${ent.title} berhasil ditambahkan.${info}`);
    res.redirect('/admin/master/' + req.key);
  });
}));

router.get('/master/:entity/:id/edit', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent;
  const row = await db.collection(ent.col).findOne({ [ent.id]: Number(req.params.id) });
  if (!row) return res.status(404).render('error', { kode: 404, pesan: 'Data tidak ditemukan.' });
  res.render('admin/master_form', { key: req.key, ent, row, opsi: await siapkanOpsi(db, ent) });
}));

router.post('/master/:entity/:id', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent;
  await aksi(req, res, `/admin/master/${req.key}/${req.params.id}/edit`, async () => {
    const doc = bacaForm(ent, req.body);
    await cekUnik(db, ent, doc, Number(req.params.id));
    if (req.key === 'jadwal') {           // jadwal yang sudah dipakai kunjungan tidak boleh berubah dokter/tanggalnya
      await cekJadwalGanda(db, doc, Number(req.params.id));
      const lama = await db.collection('jadwal_praktik').findOne({ id_jadwal: Number(req.params.id) });
      const terpakai = lama ? await kunjungan.kunjunganJadwal(db, lama) : 0;
      if (terpakai > 0) {
        if (lama.id_dokter !== doc.id_dokter || lama.tgl_praktik.getTime() !== doc.tgl_praktik.getTime()) {
          throw new UserError('Dokter dan tanggal tidak bisa diubah karena sudah ada kunjungan pada jadwal ini.');
        }
        if (doc.kuota < terpakai) throw new UserError(`Kuota tidak boleh kurang dari jumlah kunjungan (${terpakai}).`);
      }
    }
    await db.collection(ent.col).updateOne({ [ent.id]: Number(req.params.id) }, { $set: doc });
    flash(req, 'ok', `${ent.title} berhasil diubah.`);
    res.redirect('/admin/master/' + req.key);
  });
}));

router.post('/master/:entity/:id/hapus', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent, id = Number(req.params.id);
  await aksi(req, res, '/admin/master/' + req.key, async () => {
    if (req.key === 'jadwal') {           // FK gabungan: kunjungan memakai jadwal lewat id_dokter + tanggal
      const j = await db.collection('jadwal_praktik').findOne({ id_jadwal: id });
      if (j && await kunjungan.kunjunganJadwal(db, j) > 0) {
        throw new UserError('Jadwal Praktik tidak bisa dihapus karena masih dipakai di data kunjungan.');
      }
    }
    for (const [col, field] of ent.refs) {
      if (await db.collection(col).findOne({ [field]: id })) {
        throw new UserError(`${ent.title} tidak bisa dihapus karena masih dipakai di data ${col.replace('_', ' ')}.`);
      }
    }
    await db.collection(ent.col).deleteOne({ [ent.id]: id });
    if (ent.akun) await db.collection('akun').deleteMany({ [KOLOM_AKUN[ent.akun]]: id });
    if (req.key === 'obat') await db.collection('stok_obat').deleteMany({ id_obat: id });
    flash(req, 'ok', `${ent.title} berhasil dihapus.`);
    res.redirect('/admin/master/' + req.key);
  });
}));

module.exports = router;{
  res.render('admin/dashboard', { data: await laporan.dashboard(getDb()) });
}));

router.get('/laporan', wrap(async (req, res) => {
  res.render('admin/laporan', { data: await laporan.laporan(getDb()) });
}));

// ---------------------------------------------------------------- semua kunjungan (tiket masuk)
router.get('/kunjungan', wrap(async (req, res) => {
  const status = ['menunggu', 'diperiksa', 'menunggu_bayar', 'selesai'].includes(req.query.status) ? req.query.status : '';
  const daftar = await kunjungan.daftarKunjungan(getDb(), status ? { status_kunjungan: status } : {});
  res.render('admin/kunjungan', { daftar, status });
}));

// ---------------------------------------------------------------- pengadaan dan stok
router.get('/pengadaan', wrap(async (req, res) => {
  const db = getDb();
  res.render('admin/pengadaan', {
    pemasok: await db.collection('pemasok').find({ status_kontrak: 'aktif' }).sort({ nama_pemasok: 1 }).toArray(),
    obat: await db.collection('obat').find().sort({ nama_obat: 1 }).toArray(),
    riwayat: await pengadaan.riwayat(db)
  });
}));

router.post('/pengadaan', wrap(async (req, res) => {
  await aksi(req, res, '/admin/pengadaan', async () => {
    const b = req.body;
    const obat = toArray(b.obat), jumlah = toArray(b.jumlah), harga = toArray(b.harga);
    const id = await pengadaan.buatPengadaan(getDb(), {
      idPemasok: b.id_pemasok,
      items: obat.map((o, i) => ({ id_obat: o, jumlah: jumlah[i], harga_satuan: harga[i] }))
    });
    flash(req, 'ok', `Pengadaan #${id} tersimpan dan stok obat sudah bertambah.`);
    res.redirect('/admin/pengadaan');
  });
}));

router.get('/stok', wrap(async (req, res) => {
  res.render('admin/stok', { stok: await pengadaan.stokLengkap(getDb()) });
}));

// ---------------------------------------------------------------- data master (CRUD generik)
function entitas(req, res, next) {
  const ent = entities[req.params.entity];
  if (!ent) return res.status(404).render('error', { kode: 404, pesan: 'Data master tidak dikenal.' });
  req.ent = ent;
  req.key = req.params.entity;
  next();
}

// ambil opsi dropdown untuk field bertipe select
async function siapkanOpsi(db, ent) {
  const opsi = {};
  for (const f of ent.fields) {
    if (f.type !== 'select') continue;
    if (f.options) opsi[f.name] = f.options.map((o) => ({ value: o, label: o }));
    else {
      const rows = await db.collection(f.ref.col).find().sort({ [f.ref.label]: 1 }).toArray();
      opsi[f.name] = rows.map((r) => ({ value: r[f.ref.id], label: r[f.ref.label] }));
    }
  }
  return opsi;
}

// ubah isian form menjadi dokumen sesuai tipe field
function bacaForm(ent, body) {
  const doc = {};
  for (const f of ent.fields) {
    const v = String(body[f.name] === undefined ? '' : body[f.name]).trim();
    if (f.required && v === '') throw new UserError(`${f.label} wajib diisi.`);
    if (f.type === 'number') {
      if (v === '') doc[f.name] = null;
      else {
        const n = Number(v);
        if (isNaN(n) || n < 0) throw new UserError(`${f.label} harus berupa angka (tidak negatif).`);
        doc[f.name] = n;
      }
    } else if (f.type === 'date') {
      if (v === '') doc[f.name] = null;
      else {
        const d = parseTgl(v);
        if (!d) throw new UserError(`${f.label} tidak valid.`);
        doc[f.name] = d;
      }
    } else if (f.type === 'time') {
      doc[f.name] = v.length === 5 ? v + ':00' : v;
    } else if (f.type === 'select') {
      doc[f.name] = f.ref ? Number(v) : v;
      if (f.ref && isNaN(doc[f.name])) throw new UserError(`${f.label} tidak valid.`);
    } else {
      if (f.max && v.length > f.max) throw new UserError(`${f.label} maksimal ${f.max} karakter.`);
      doc[f.name] = v;
    }
  }
  return doc;
}

// kolom penghubung akun -> data induknya
const KOLOM_AKUN = { pasien: 'id_pasien', dokter: 'id_dokter', pemasok: 'id_pemasok' };

// field bertanda unik (mis. No. SIP) dicek di sini agar pesannya ramah, bukan error duplikat dari MongoDB
async function cekUnik(db, ent, doc, kecuali) {
  for (const f of ent.fields) {
    if (!f.unik || doc[f.name] === '' || doc[f.name] == null) continue;
    const filter = { [f.name]: doc[f.name] };
    if (kecuali != null) filter[ent.id] = { $ne: kecuali };
    if (await db.collection(ent.col).findOne(filter)) throw new UserError(`${f.label} sudah dipakai.`);
  }
}

router.get('/master/:entity', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent;
  const rows = await db.collection(ent.col).find().sort(ent.sort || { [ent.id]: 1 }).toArray();
  const opsi = await siapkanOpsi(db, ent);
  res.render('admin/master_list', { key: req.key, ent, rows, opsi });
}));

router.get('/master/:entity/baru', entitas, wrap(async (req, res) => {
  res.render('admin/master_form', { key: req.key, ent: req.ent, row: null, opsi: await siapkanOpsi(getDb(), req.ent) });
}));

router.post('/master/:entity', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent;
  await aksi(req, res, `/admin/master/${req.key}/baru`, async () => {
    const doc = bacaForm(ent, req.body);
    await cekUnik(db, ent, doc, null);
    const id = await nextId(db, ent.col, ent.id);
    await db.collection(ent.col).insertOne({ [ent.id]: id, ...(ent.defaults || {}), ...doc });
    let info = '';
    if (ent.akun) {                       // dokter/pasien/pemasok baru otomatis mendapat akun login
      const username = ent.akun + id, pw = ent.akun + '123';
      if (!(await db.collection('akun').findOne({ username }))) {
        await db.collection('akun').insertOne({
          id_akun: await nextId(db, 'akun', 'id_akun'), username, password_hash: password.hash(pw), role: ent.akun,
          id_pasien: ent.akun === 'pasien' ? id : null, id_dokter: ent.akun === 'dokter' ? id : null,
          id_klinik: null, id_pemasok: ent.akun === 'pemasok' ? id : null
        });
        info = ` Akun login: ${username} / ${pw}`;
      }
    }
    if (req.key === 'obat') {             // obat baru: siapkan baris stok = 0
      await db.collection('stok_obat').insertOne({ id_stok: await nextId(db, 'stok_obat', 'id_stok'), id_klinik: 1, id_obat: id, stok: 0 });
    }
    flash(req, 'ok', `${ent.title} berhasil ditambahkan.${info}`);
    res.redirect('/admin/master/' + req.key);
  });
}));

router.get('/master/:entity/:id/edit', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent;
  const row = await db.collection(ent.col).findOne({ [ent.id]: Number(req.params.id) });
  if (!row) return res.status(404).render('error', { kode: 404, pesan: 'Data tidak ditemukan.' });
  res.render('admin/master_form', { key: req.key, ent, row, opsi: await siapkanOpsi(db, ent) });
}));

router.post('/master/:entity/:id', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent;
  await aksi(req, res, `/admin/master/${req.key}/${req.params.id}/edit`, async () => {
    const doc = bacaForm(ent, req.body);
    await cekUnik(db, ent, doc, Number(req.params.id));
    if (req.key === 'jadwal') {           // jadwal yang sudah dipakai kunjungan tidak boleh berubah dokter/tanggalnya
      const lama = await db.collection('jadwal_praktik').findOne({ id_jadwal: Number(req.params.id) });
      const terpakai = lama ? await db.collection('kunjungan').countDocuments({ id_jadwal: lama.id_jadwal }) : 0;
      if (terpakai > 0) {
        if (lama.id_dokter !== doc.id_dokter || lama.tgl_praktik.getTime() !== doc.tgl_praktik.getTime()) {
          throw new UserError('Dokter dan tanggal tidak bisa diubah karena sudah ada kunjungan pada jadwal ini.');
        }
        if (doc.kuota < terpakai) throw new UserError(`Kuota tidak boleh kurang dari jumlah kunjungan (${terpakai}).`);
      }
    }
    await db.collection(ent.col).updateOne({ [ent.id]: Number(req.params.id) }, { $set: doc });
    flash(req, 'ok', `${ent.title} berhasil diubah.`);
    res.redirect('/admin/master/' + req.key);
  });
}));

router.post('/master/:entity/:id/hapus', entitas, wrap(async (req, res) => {
  const db = getDb(), ent = req.ent, id = Number(req.params.id);
  await aksi(req, res, '/admin/master/' + req.key, async () => {
    for (const [col, field] of ent.refs) {
      if (await db.collection(col).findOne({ [field]: id })) {
        throw new UserError(`${ent.title} tidak bisa dihapus karena masih dipakai di data ${col.replace('_', ' ')}.`);
      }
    }
    await db.collection(ent.col).deleteOne({ [ent.id]: id });
    if (ent.akun) await db.collection('akun').deleteMany({ [KOLOM_AKUN[ent.akun]]: id });
    if (req.key === 'obat') await db.collection('stok_obat').deleteMany({ id_obat: id });
    flash(req, 'ok', `${ent.title} berhasil dihapus.`);
    res.redirect('/admin/master/' + req.key);
  });
}));

module.exports = router;

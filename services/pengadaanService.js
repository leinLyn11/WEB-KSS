// Pengadaan obat lewat tiket ke pemasok:
//   admin membuat permintaan (status menunggu, stok belum berubah)
//   -> pemasok menyetujui (status selesai, stok bertambah, tgl_terima diisi) atau menolak (status ditolak).
// Alurnya mirip kunjungan dokter dan pasien.
const { UserError, todayUTC } = require('../lib/helpers');
const { nextId } = require('../lib/ids');

const ID_KLINIK = 1;
const STATUS = ['menunggu', 'selesai', 'ditolak'];

// Admin membuat permintaan: hanya mencatat pengadaan + detailnya, stok TIDAK berubah.
async function buatPermintaan(db, { idPemasok, items }) {
  const pemasok = await db.collection('pemasok').findOne({ id_pemasok: Number(idPemasok) });
  if (!pemasok) throw new UserError('Pilih pemasok.');
  if (pemasok.status_kontrak !== 'aktif') throw new UserError('Pemasok ini tidak aktif, pilih pemasok lain.');

  // gabungkan obat yang sama agar unik per pengadaan
  const gabung = new Map();
  for (const it of items) {
    if (!it.id_obat) continue;
    const jumlah = parseInt(it.jumlah, 10);
    const harga = Number(it.harga_satuan);
    if (!(jumlah > 0)) throw new UserError('Jumlah harus lebih dari 0.');
    if (!(harga >= 0) || it.harga_satuan === '') throw new UserError('Harga satuan tidak valid.');
    const idObat = Number(it.id_obat);
    const cur = gabung.get(idObat) || { id_obat: idObat, jumlah: 0, harga_satuan: harga };
    cur.jumlah += jumlah;
    gabung.set(idObat, cur);
  }
  if (!gabung.size) throw new UserError('Minimal satu obat harus diisi.');
  for (const it of gabung.values()) {
    if (!(await db.collection('obat').findOne({ id_obat: it.id_obat }))) throw new UserError('Obat tidak valid.');
  }

  const idPengadaan = await nextId(db, 'pengadaan', 'id_pengadaan');
  await db.collection('pengadaan').insertOne({
    id_pengadaan: idPengadaan, id_klinik: ID_KLINIK, id_pemasok: pemasok.id_pemasok,
    tgl_pengadaan: todayUTC(), status_pengadaan: 'menunggu', tgl_terima: null
  });
  let idDet = await nextId(db, 'detail_pengadaan', 'id_detail_pengadaan');
  await db.collection('detail_pengadaan').insertMany([...gabung.values()].map((it) => ({
    id_detail_pengadaan: idDet++, id_pengadaan: idPengadaan, id_obat: it.id_obat, jumlah: it.jumlah, harga_satuan: it.harga_satuan
  })));
  return idPengadaan;
}

// Pemasok menyetujui: status diubah DULU (dengan syarat masih menunggu), baru stok bertambah.
// Dengan begitu klik ganda tidak bisa menambah stok dua kali (pola sama dengan mulaiPeriksa).
async function setujui(db, idPengadaan, idPemasok) {
  const r = await db.collection('pengadaan').updateOne(
    { id_pengadaan: Number(idPengadaan), id_pemasok: idPemasok, status_pengadaan: 'menunggu' },
    { $set: { status_pengadaan: 'selesai', tgl_terima: todayUTC() } });
  if (r.matchedCount === 0) throw new UserError('Permintaan tidak dapat disetujui (sudah diproses atau tidak ditemukan).');

  const details = await db.collection('detail_pengadaan').find({ id_pengadaan: Number(idPengadaan) }).toArray();
  let idStok = await nextId(db, 'stok_obat', 'id_stok');
  for (const d of details) {
    // baris stok dibuat bila belum ada
    const s = await db.collection('stok_obat').updateOne(
      { id_klinik: ID_KLINIK, id_obat: d.id_obat },
      { $inc: { stok: d.jumlah }, $setOnInsert: { id_stok: idStok } },
      { upsert: true });
    if (s.upsertedCount) idStok++;
  }
}

// Pemasok menolak: hanya mengubah status, stok tidak berubah.
async function tolak(db, idPengadaan, idPemasok) {
  const r = await db.collection('pengadaan').updateOne(
    { id_pengadaan: Number(idPengadaan), id_pemasok: idPemasok, status_pengadaan: 'menunggu' },
    { $set: { status_pengadaan: 'ditolak' } });
  if (r.matchedCount === 0) throw new UserError('Permintaan tidak dapat ditolak (sudah diproses atau tidak ditemukan).');
}

// Admin membatalkan permintaan yang masih menunggu (data permintaan dihapus; belum ada efek ke stok).
async function batalkan(db, idPengadaan) {
  const id = Number(idPengadaan);
  const r = await db.collection('pengadaan').deleteOne({ id_pengadaan: id, status_pengadaan: 'menunggu' });
  if (r.deletedCount === 0) throw new UserError('Hanya permintaan berstatus menunggu yang bisa dibatalkan.');
  await db.collection('detail_pengadaan').deleteMany({ id_pengadaan: id });
}

// Data lama (sebelum ada kolom status) dianggap sudah selesai. Aman dijalankan berulang.
async function migrasiDataLama(db) {
  const r = await db.collection('pengadaan').updateMany(
    { status_pengadaan: { $exists: false } },
    [{ $set: { status_pengadaan: 'selesai', tgl_terima: '$tgl_pengadaan' } }]);
  return r.modifiedCount;
}

async function riwayat(db, filter = {}) {
  return db.collection('pengadaan').aggregate([
    { $match: filter },
    { $lookup: { from: 'pemasok', localField: 'id_pemasok', foreignField: 'id_pemasok', as: 'pemasok' } },
    { $unwind: { path: '$pemasok', preserveNullAndEmptyArrays: true } },
    { $lookup: { from: 'detail_pengadaan', localField: 'id_pengadaan', foreignField: 'id_pengadaan', as: 'detail' } },
    { $addFields: {
        jenis_obat: { $size: '$detail' },
        total: { $sum: { $map: { input: '$detail', as: 'd', in: { $multiply: ['$$d.jumlah', '$$d.harga_satuan'] } } } }
    } },
    { $project: { detail: 0 } },
    { $sort: { tgl_pengadaan: -1, id_pengadaan: -1 } }
  ]).toArray();
}

async function stokLengkap(db) {
  return db.collection('stok_obat').aggregate([
    { $lookup: { from: 'obat', localField: 'id_obat', foreignField: 'id_obat', as: 'obat' } },
    { $unwind: '$obat' },
    { $project: { _id: 0, id_obat: 1, stok: 1, nama_obat: '$obat.nama_obat', kategori_obat: '$obat.kategori_obat', harga_jual: '$obat.harga_jual' } },
    { $sort: { stok: 1, nama_obat: 1 } }
  ]).toArray();
}

module.exports = { STATUS, buatPermintaan, setujui, tolak, batalkan, migrasiDataLama, riwayat, stokLengkap };

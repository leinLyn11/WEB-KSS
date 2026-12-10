// Laporan dan dashboard admin: semuanya memakai aggregation pipeline.
const { todayUTC } = require('../lib/helpers');

const LUNAS = { status_bayar: 'lunas' };
const TOTAL = { $add: ['$biaya_jasa', '$biaya_obat'] };

async function ringkasan(db) {
  const hariIni = todayUTC();
  const pendapatan = await db.collection('pembayaran').aggregate([
    { $match: LUNAS },
    { $group: { _id: null, total: { $sum: TOTAL }, jumlah: { $sum: 1 } } }
  ]).toArray();
  return {
    totalPasien: await db.collection('pasien').countDocuments(),
    totalDokter: await db.collection('dokter').countDocuments(),
    kunjunganHariIni: await db.collection('kunjungan').countDocuments({ tgl_kunjungan: hariIni }),
    menungguBayar: await db.collection('kunjungan').countDocuments({ status_kunjungan: 'menunggu_bayar' }),
    pengadaanMenunggu: await db.collection('pengadaan').countDocuments({ status_pengadaan: 'menunggu' }),
    pendapatan: pendapatan.length ? pendapatan[0].total : 0,
    transaksiLunas: pendapatan.length ? pendapatan[0].jumlah : 0
  };
}

const kunjunganPerStatus = (db) =>
  db.collection('kunjungan').aggregate([{ $sortByCount: '$status_kunjungan' }]).toArray();

const pendapatanPerMetode = (db) =>
  db.collection('pembayaran').aggregate([
    { $match: LUNAS },
    { $group: { _id: '$metode_bayar', transaksi: { $sum: 1 }, total: { $sum: TOTAL } } },
    { $sort: { total: -1 } }
  ]).toArray();

const pendapatanPerHari = (db, batas) =>
  db.collection('pembayaran').aggregate([
    { $match: { status_bayar: 'lunas', tgl_bayar: { $ne: null } } },
    { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$tgl_bayar' } }, transaksi: { $sum: 1 }, total: { $sum: TOTAL } } },
    { $sort: { _id: -1 } },
    { $limit: batas || 7 }
  ]).toArray();

const obatTerlaris = (db, batas) =>
  db.collection('detail_resep').aggregate([
    { $group: { _id: '$id_obat', terjual: { $sum: '$jumlah' } } },
    { $lookup: { from: 'obat', localField: '_id', foreignField: 'id_obat', as: 'obat' } },
    { $unwind: '$obat' },
    { $project: { _id: 0, nama_obat: '$obat.nama_obat', terjual: 1 } },
    { $sort: { terjual: -1 } },
    { $limit: batas || 5 }
  ]).toArray();

const stokMenipis = (db, batas) =>
  db.collection('stok_obat').aggregate([
    { $match: { stok: { $lte: batas || 50 } } },
    { $lookup: { from: 'obat', localField: 'id_obat', foreignField: 'id_obat', as: 'obat' } },
    { $unwind: '$obat' },
    { $project: { _id: 0, nama_obat: '$obat.nama_obat', stok: 1 } },
    { $sort: { stok: 1 } },
    { $limit: 10 }
  ]).toArray();

const kunjunganPerPoli = (db) =>
  db.collection('kunjungan').aggregate([
    { $lookup: { from: 'dokter', localField: 'id_dokter', foreignField: 'id_dokter', as: 'dokter' } },
    { $unwind: '$dokter' },
    { $group: { _id: '$dokter.id_poli', kunjungan: { $sum: 1 } } },
    { $lookup: { from: 'poli', localField: '_id', foreignField: 'id_poli', as: 'poli' } },
    { $unwind: '$poli' },
    { $project: { _id: 0, nama_poli: '$poli.nama_poli', kunjungan: 1 } },
    { $sort: { kunjungan: -1 } }
  ]).toArray();

const kunjunganPerDokter = (db) =>
  db.collection('kunjungan').aggregate([
    { $group: { _id: '$id_dokter', kunjungan: { $sum: 1 } } },
    { $lookup: { from: 'dokter', localField: '_id', foreignField: 'id_dokter', as: 'dokter' } },
    { $unwind: '$dokter' },
    { $project: { _id: 0, nama_dokter: '$dokter.nama_dokter', kunjungan: 1 } },
    { $sort: { kunjungan: -1 } }
  ]).toArray();

// hanya pengadaan yang sudah selesai (disetujui pemasok); yang menunggu atau ditolak tidak dihitung
const pengeluaranPerPemasok = (db) =>
  db.collection('pengadaan').aggregate([
    { $match: { status_pengadaan: 'selesai' } },
    { $lookup: { from: 'detail_pengadaan', localField: 'id_pengadaan', foreignField: 'id_pengadaan', as: 'detail' } },
    { $unwind: '$detail' },
    { $group: { _id: '$id_pemasok', pengadaan: { $addToSet: '$id_pengadaan' },
                total: { $sum: { $multiply: ['$detail.jumlah', '$detail.harga_satuan'] } } } },
    { $lookup: { from: 'pemasok', localField: '_id', foreignField: 'id_pemasok', as: 'pemasok' } },
    { $unwind: '$pemasok' },
    { $project: { _id: 0, nama_pemasok: '$pemasok.nama_pemasok', jumlah_pengadaan: { $size: '$pengadaan' }, total: 1 } },
    { $sort: { total: -1 } }
  ]).toArray();

async function dashboard(db) {
  const [r, status, metode, hari, terlaris, menipis, poli] = await Promise.all([
    ringkasan(db), kunjunganPerStatus(db), pendapatanPerMetode(db), pendapatanPerHari(db, 7),
    obatTerlaris(db, 5), stokMenipis(db, 50), kunjunganPerPoli(db)
  ]);
  return { ringkasan: r, status, metode, hari, terlaris, menipis, poli };
}

async function laporan(db) {
  const [hari, dokter, poli, pemasok, terlaris] = await Promise.all([
    pendapatanPerHari(db, 30), kunjunganPerDokter(db), kunjunganPerPoli(db), pengeluaranPerPemasok(db), obatTerlaris(db, 10)
  ]);
  return { hari, dokter, poli, pemasok, terlaris };
}

module.exports = { dashboard, laporan };

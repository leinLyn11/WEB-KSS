// Seluruh logika alur kunjungan: buat tiket -> periksa -> tagihan -> bayar -> selesai.
const { UserError, todayUTC } = require('../lib/helpers');
const { nextId } = require('../lib/ids');

const ID_KLINIK = 1;
const METODE = ['tunai', 'qris', 'transfer'];
const PENYAKIT_BARU = '__baru__';   // nilai dropdown "+ Penyakit baru" di form pemeriksaan

async function daftarPoli(db) {
  return db.collection('poli').find().sort({ id_poli: 1 }).toArray();
}

async function dokterByPoli(db, idPoli) {
  return db.collection('dokter').find({ id_poli: Number(idPoli) }).sort({ nama_dokter: 1 }).toArray();
}

// Aturan sistem: satu dokter hanya punya satu jadwal per hari, jadi kunjungan milik sebuah jadwal
// adalah kunjungan dengan id_dokter dan tgl_kunjungan yang sama dengan jadwal itu (FK gabungan).
const kunjunganJadwal = (db, jadwal) =>
  db.collection('kunjungan').countDocuments({ id_dokter: jadwal.id_dokter, tgl_kunjungan: jadwal.tgl_praktik });

// jadwal mendatang seorang dokter beserta sisa kuotanya
async function jadwalTersedia(db, idDokter) {
  const jadwal = await db.collection('jadwal_praktik')
    .find({ id_dokter: Number(idDokter), tgl_praktik: { $gte: todayUTC() } })
    .sort({ tgl_praktik: 1 }).toArray();
  for (const j of jadwal) {
    j.terpakai = await kunjunganJadwal(db, j);
    j.sisa = Math.max(0, (j.kuota || 0) - j.terpakai);
  }
  return jadwal;
}

// daftar kunjungan lengkap dengan data pasien, dokter, poli, dan pembayaran ($lookup)
async function daftarKunjungan(db, filter, sort) {
  return db.collection('kunjungan').aggregate([
    { $match: filter || {} },
    { $lookup: { from: 'pasien', localField: 'id_pasien', foreignField: 'id_pasien', as: 'pasien' } },
    { $unwind: { path: '$pasien', preserveNullAndEmptyArrays: true } },
    { $lookup: { from: 'dokter', localField: 'id_dokter', foreignField: 'id_dokter', as: 'dokter' } },
    { $unwind: { path: '$dokter', preserveNullAndEmptyArrays: true } },
    { $lookup: { from: 'poli', localField: 'dokter.id_poli', foreignField: 'id_poli', as: 'poli' } },
    { $unwind: { path: '$poli', preserveNullAndEmptyArrays: true } },
    { $lookup: { from: 'pembayaran', localField: 'id_kunjungan', foreignField: 'id_kunjungan', as: 'pembayaran' } },
    { $unwind: { path: '$pembayaran', preserveNullAndEmptyArrays: true } },
    { $sort: sort || { tgl_kunjungan: -1, id_kunjungan: -1 } }
  ]).toArray();
}

async function buatKunjungan(db, { idPasien, idDokter, idJadwal, keluhan }) {
  keluhan = (keluhan || '').trim();
  if (!keluhan) throw new UserError('Keluhan wajib diisi.');
  if (keluhan.length > 100) throw new UserError('Keluhan maksimal 100 karakter.');
  const jadwal = await db.collection('jadwal_praktik').findOne({ id_jadwal: Number(idJadwal) });
  if (!jadwal || jadwal.id_dokter !== Number(idDokter)) throw new UserError('Jadwal tidak valid untuk dokter yang dipilih.');
  if (jadwal.tgl_praktik < todayUTC()) throw new UserError('Jadwal sudah lewat.');
  const terpakai = await kunjunganJadwal(db, jadwal);
  if (terpakai >= (jadwal.kuota || 0)) throw new UserError('Kuota pada jadwal ini sudah penuh.');
  const dobel = await db.collection('kunjungan').findOne({
    id_pasien: idPasien, id_dokter: jadwal.id_dokter, tgl_kunjungan: jadwal.tgl_praktik, status_kunjungan: { $ne: 'selesai' }
  });
  if (dobel) throw new UserError('Anda sudah punya kunjungan ke dokter ini pada tanggal tersebut.');
  const id = await nextId(db, 'kunjungan', 'id_kunjungan');
  await db.collection('kunjungan').insertOne({
    id_kunjungan: id, id_pasien: idPasien, id_dokter: jadwal.id_dokter, tgl_kunjungan: jadwal.tgl_praktik,
    no_antrian: terpakai + 1, keluhan, status_kunjungan: 'menunggu'
  });
  return id;
}

async function mulaiPeriksa(db, idKunjungan, idDokter) {
  const r = await db.collection('kunjungan').updateOne(
    { id_kunjungan: Number(idKunjungan), id_dokter: idDokter, status_kunjungan: 'menunggu' },
    { $set: { status_kunjungan: 'diperiksa' } });
  if (r.matchedCount === 0) throw new UserError('Kunjungan tidak dapat diperiksa (status bukan menunggu).');
}

// dokter menyimpan diagnosa + resep; sistem membuat tagihan otomatis
async function simpanPemeriksaan(db, { idKunjungan, idDokter, diagnosa, resep, biayaJasa }) {
  const k = await db.collection('kunjungan').findOne({ id_kunjungan: Number(idKunjungan), id_dokter: idDokter });
  if (!k) throw new UserError('Kunjungan tidak ditemukan.');
  if (k.status_kunjungan !== 'diperiksa') throw new UserError('Kunjungan harus berstatus diperiksa.');
  if (await db.collection('pembayaran').findOne({ id_kunjungan: k.id_kunjungan })) throw new UserError('Pemeriksaan ini sudah disimpan.');

  // --- diagnosa (boleh memilih penyakit yang ada atau menambah penyakit baru)
  const dx = [];
  const baruDalamForm = new Map();   // nama (huruf kecil) -> penyakit baru yang akan dibuat, agar tidak dobel dalam satu form
  for (const d of diagnosa) {
    if (!d.id_penyakit) continue;
    const tindakan = (d.tindakan || '').trim();
    if (tindakan.length > 100) throw new UserError('Tindakan maksimal 100 karakter.');
    if (d.id_penyakit === PENYAKIT_BARU) {
      const nama = (d.nama_baru || '').trim().replace(/\s+/g, ' ');
      const jenis = (d.jenis_baru || '').trim();
      if (!nama) throw new UserError('Nama penyakit baru wajib diisi.');
      if (nama.length > 50) throw new UserError('Nama penyakit maksimal 50 karakter.');
      if (jenis.length > 50) throw new UserError('Jenis penyakit maksimal 50 karakter.');
      // nama yang sama (tanpa membedakan huruf besar-kecil) memakai penyakit yang sudah ada
      const ada = await db.collection('penyakit').findOne({ nama_penyakit: nama }, { collation: { locale: 'en', strength: 2 } });
      if (ada) { dx.push({ id_penyakit: ada.id_penyakit, tindakan }); continue; }
      const kunci = nama.toLowerCase();
      if (!baruDalamForm.has(kunci)) baruDalamForm.set(kunci, { nama_penyakit: nama, jenis_penyakit: jenis });
      dx.push({ baruKunci: kunci, tindakan });
    } else {
      const penyakit = await db.collection('penyakit').findOne({ id_penyakit: Number(d.id_penyakit) });
      if (!penyakit) throw new UserError('Penyakit tidak valid.');
      dx.push({ id_penyakit: penyakit.id_penyakit, tindakan });
    }
  }
  if (!dx.length) throw new UserError('Minimal satu diagnosa harus dipilih.');

  // --- resep (obat yang sama digabung agar unik per resep)
  const gabung = new Map();
  for (const r of resep) {
    if (!r.id_obat) continue;
    const jml = parseInt(r.jumlah, 10);
    if (!(jml > 0)) throw new UserError('Jumlah obat harus lebih dari 0.');
    const idObat = Number(r.id_obat);
    const cur = gabung.get(idObat) || { id_obat: idObat, jumlah: 0, aturan_pakai: (r.aturan_pakai || '').trim() };
    cur.jumlah += jml;
    gabung.set(idObat, cur);
  }
  let biayaObat = 0;
  const items = [];
  for (const it of gabung.values()) {
    const obat = await db.collection('obat').findOne({ id_obat: it.id_obat });
    if (!obat) throw new UserError('Obat tidak valid.');
    const stok = await db.collection('stok_obat').findOne({ id_klinik: ID_KLINIK, id_obat: it.id_obat });
    if (!stok || stok.stok < it.jumlah) throw new UserError(`Stok ${obat.nama_obat} tidak cukup (tersedia ${stok ? stok.stok : 0}).`);
    if (it.aturan_pakai.length > 50) throw new UserError('Aturan pakai maksimal 50 karakter.');
    biayaObat += obat.harga_jual * it.jumlah;
    items.push(it);
  }

  // --- biaya jasa: default tarif poli dokter, boleh diubah dokter
  const dokter = await db.collection('dokter').findOne({ id_dokter: idDokter });
  const poli = dokter ? await db.collection('poli').findOne({ id_poli: dokter.id_poli }) : null;
  const jasa = (biayaJasa === undefined || biayaJasa === '' || biayaJasa === null) ? ((poli && poli.tarif_jasa) || 0) : Number(biayaJasa);
  if (!(jasa >= 0)) throw new UserError('Biaya jasa tidak valid.');

  // --- simpan (penyakit baru dibuat di sini, setelah semua validasi lolos)
  if (baruDalamForm.size) {
    let idPenyakit = await nextId(db, 'penyakit', 'id_penyakit');
    for (const p of baruDalamForm.values()) {
      p.id_penyakit = idPenyakit++;
      await db.collection('penyakit').insertOne({ id_penyakit: p.id_penyakit, nama_penyakit: p.nama_penyakit, jenis_penyakit: p.jenis_penyakit });
    }
    for (const d of dx) if (d.baruKunci) d.id_penyakit = baruDalamForm.get(d.baruKunci).id_penyakit;
  }
  let idDx = await nextId(db, 'diagnosa', 'id_diagnosa');
  await db.collection('diagnosa').insertMany(dx.map((d) => ({
    id_diagnosa: idDx++, id_kunjungan: k.id_kunjungan, id_penyakit: d.id_penyakit, tindakan: d.tindakan
  })));
  if (items.length) {
    const idResep = await nextId(db, 'resep', 'id_resep');
    await db.collection('resep').insertOne({ id_resep: idResep, id_kunjungan: k.id_kunjungan, tgl_resep: todayUTC(), status_resep: 'baru' });
    let idDet = await nextId(db, 'detail_resep', 'id_detail_resep');
    await db.collection('detail_resep').insertMany(items.map((i) => ({
      id_detail_resep: idDet++, id_resep: idResep, id_obat: i.id_obat, jumlah: i.jumlah, aturan_pakai: i.aturan_pakai || 'sesuai anjuran'
    })));
  }
  const idBayar = await nextId(db, 'pembayaran', 'id_pembayaran');
  await db.collection('pembayaran').insertOne({
    id_pembayaran: idBayar, id_kunjungan: k.id_kunjungan, tgl_bayar: null, biaya_jasa: jasa, biaya_obat: biayaObat,
    metode_bayar: null, status_bayar: 'belum'
  });
  await db.collection('kunjungan').updateOne({ id_kunjungan: k.id_kunjungan }, { $set: { status_kunjungan: 'menunggu_bayar' } });
}

// pasien membayar: stok berkurang, resep dilayani, tagihan lunas
async function bayar(db, { idKunjungan, idPasien, metode }) {
  if (!METODE.includes(metode)) throw new UserError('Pilih metode pembayaran.');
  const k = await db.collection('kunjungan').findOne({ id_kunjungan: Number(idKunjungan), id_pasien: idPasien });
  if (!k) throw new UserError('Kunjungan tidak ditemukan.');
  const p = await db.collection('pembayaran').findOne({ id_kunjungan: k.id_kunjungan });
  if (!p) throw new UserError('Tagihan belum tersedia.');
  if (p.status_bayar === 'lunas') throw new UserError('Tagihan ini sudah lunas.');
  const resep = await db.collection('resep').findOne({ id_kunjungan: k.id_kunjungan });
  const details = resep ? await db.collection('detail_resep').find({ id_resep: resep.id_resep }).toArray() : [];
  for (const d of details) {
    const stok = await db.collection('stok_obat').findOne({ id_klinik: ID_KLINIK, id_obat: d.id_obat });
    if (!stok || stok.stok < d.jumlah) throw new UserError('Stok obat tidak mencukupi, silakan hubungi klinik.');
  }
  for (const d of details) {
    await db.collection('stok_obat').updateOne({ id_klinik: ID_KLINIK, id_obat: d.id_obat }, { $inc: { stok: -d.jumlah } });
  }
  if (resep) await db.collection('resep').updateOne({ id_resep: resep.id_resep }, { $set: { status_resep: 'dilayani' } });
  await db.collection('pembayaran').updateOne({ id_pembayaran: p.id_pembayaran },
    { $set: { status_bayar: 'lunas', tgl_bayar: new Date(), metode_bayar: metode } });
}

// dokter menyelesaikan kunjungan setelah tagihan lunas
async function selesaikan(db, idKunjungan, idDokter) {
  const p = await db.collection('pembayaran').findOne({ id_kunjungan: Number(idKunjungan) });
  if (!p || p.status_bayar !== 'lunas') throw new UserError('Pembayaran belum lunas, kunjungan belum bisa diselesaikan.');
  const r = await db.collection('kunjungan').updateOne(
    { id_kunjungan: Number(idKunjungan), id_dokter: idDokter, status_kunjungan: 'menunggu_bayar' },
    { $set: { status_kunjungan: 'selesai' } });
  if (r.matchedCount === 0) throw new UserError('Kunjungan tidak dapat diselesaikan.');
}

// seluruh data satu kunjungan untuk halaman detail
async function detail(db, idKunjungan) {
  const k = await db.collection('kunjungan').findOne({ id_kunjungan: Number(idKunjungan) });
  if (!k) return null;
  const pasien = await db.collection('pasien').findOne({ id_pasien: k.id_pasien });
  const dokter = await db.collection('dokter').findOne({ id_dokter: k.id_dokter });
  const poli = dokter ? await db.collection('poli').findOne({ id_poli: dokter.id_poli }) : null;
  const pembayaran = await db.collection('pembayaran').findOne({ id_kunjungan: k.id_kunjungan });
  const resep = await db.collection('resep').findOne({ id_kunjungan: k.id_kunjungan });
  const diagnosa = [];
  for (const d of await db.collection('diagnosa').find({ id_kunjungan: k.id_kunjungan }).sort({ id_diagnosa: 1 }).toArray()) {
    const p = await db.collection('penyakit').findOne({ id_penyakit: d.id_penyakit });
    diagnosa.push({ nama_penyakit: p ? p.nama_penyakit : '-', jenis_penyakit: p ? p.jenis_penyakit : '-', tindakan: d.tindakan });
  }
  const obat = [];
  if (resep) {
    for (const d of await db.collection('detail_resep').find({ id_resep: resep.id_resep }).sort({ id_detail_resep: 1 }).toArray()) {
      const o = await db.collection('obat').findOne({ id_obat: d.id_obat });
      const harga = o ? o.harga_jual : 0;
      obat.push({ nama_obat: o ? o.nama_obat : '-', harga_jual: harga, jumlah: d.jumlah, aturan_pakai: d.aturan_pakai, subtotal: harga * d.jumlah });
    }
  }
  // harga obat selalu diambil dari tabel obat; tagihan terkunci saat pemeriksaan disimpan.
  // Jika harga obat diubah setelahnya, beri tanda agar tampilan tidak membingungkan.
  const totalObatSekarang = obat.reduce((n, o) => n + o.subtotal, 0);
  const hargaBerubah = !!(pembayaran && Number(pembayaran.biaya_obat) !== totalObatSekarang);
  return { kunjungan: k, pasien, dokter, poli, pembayaran, resep, diagnosa, obat, hargaBerubah };
}

module.exports = {
  ID_KLINIK, METODE, PENYAKIT_BARU, daftarPoli, dokterByPoli, jadwalTersedia, kunjunganJadwal, daftarKunjungan,
  buatKunjungan, mulaiPeriksa, simpanPemeriksaan, bayar, selesaikan, detail
};
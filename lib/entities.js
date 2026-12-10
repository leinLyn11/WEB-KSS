// Konfigurasi data master yang dikelola admin (CRUD generik).
// type: text | number | date | time | select (ref = collection lain, atau options = daftar tetap)
module.exports = {
  pasien: {
    title: 'Pasien', col: 'pasien', id: 'id_pasien', akun: 'pasien',
    fields: [
      { name: 'nama_pasien', label: 'Nama Pasien', type: 'text', max: 50, required: true },
      { name: 'tgl_lahir', label: 'Tanggal Lahir', type: 'date', required: true },
      { name: 'alamat', label: 'Alamat', type: 'text', max: 100 }
    ],
    refs: [['kunjungan', 'id_pasien']]
  },
  dokter: {
    title: 'Dokter', col: 'dokter', id: 'id_dokter', akun: 'dokter',
    fields: [
      { name: 'id_poli', label: 'Poli', type: 'select', ref: { col: 'poli', id: 'id_poli', label: 'nama_poli' }, required: true },
      { name: 'nama_dokter', label: 'Nama Dokter', type: 'text', max: 50, required: true },
      { name: 'no_sip', label: 'No. SIP', type: 'text', max: 30, required: true, unik: true },
      { name: 'no_telp', label: 'No. Telepon', type: 'text', max: 15 }
    ],
    refs: [['kunjungan', 'id_dokter'], ['jadwal_praktik', 'id_dokter']]
  },
  poli: {
    title: 'Poli', col: 'poli', id: 'id_poli', defaults: { id_klinik: 1 },
    fields: [
      { name: 'nama_poli', label: 'Nama Poli', type: 'text', max: 50, required: true },
      { name: 'lokasi_ruang', label: 'Lokasi Ruang', type: 'text', max: 50 },
      { name: 'kapasitas_poli', label: 'Kapasitas', type: 'number' },
      { name: 'tarif_jasa', label: 'Tarif Jasa (Rp)', type: 'number', required: true }
    ],
    refs: [['dokter', 'id_poli']]
  },
  jadwal: {
    title: 'Jadwal Praktik', col: 'jadwal_praktik', id: 'id_jadwal', sort: { tgl_praktik: -1 },
    fields: [
      { name: 'id_dokter', label: 'Dokter', type: 'select', ref: { col: 'dokter', id: 'id_dokter', label: 'nama_dokter' }, required: true },
      { name: 'tgl_praktik', label: 'Tanggal Praktik', type: 'date', required: true },
      { name: 'jam_mulai', label: 'Jam Mulai', type: 'time', required: true },
      { name: 'jam_selesai', label: 'Jam Selesai', type: 'time', required: true },
      { name: 'kuota', label: 'Kuota Pasien', type: 'number', required: true }
    ],
    // dipakai kunjungan lewat FK gabungan (id_dokter, tgl_kunjungan): dicek khusus di routes/admin.js
    refs: []
  },
  penyakit: {
    title: 'Penyakit', col: 'penyakit', id: 'id_penyakit',
    fields: [
      { name: 'nama_penyakit', label: 'Nama Penyakit', type: 'text', max: 50, required: true },
      { name: 'jenis_penyakit', label: 'Jenis Penyakit', type: 'text', max: 50 }
    ],
    refs: [['diagnosa', 'id_penyakit']]
  },
  obat: {
    title: 'Obat', col: 'obat', id: 'id_obat',
    fields: [
      { name: 'nama_obat', label: 'Nama Obat', type: 'text', max: 50, required: true },
      { name: 'kategori_obat', label: 'Kategori', type: 'text', max: 50 },
      { name: 'harga_jual', label: 'Harga Jual (Rp)', type: 'number', required: true }
    ],
    refs: [['detail_resep', 'id_obat'], ['detail_pengadaan', 'id_obat']]
  },
  pemasok: {
    title: 'Pemasok', col: 'pemasok', id: 'id_pemasok', akun: 'pemasok',
    fields: [
      { name: 'nama_pemasok', label: 'Nama Pemasok', type: 'text', max: 50, required: true },
      { name: 'kontak', label: 'Kontak', type: 'text', max: 15 },
      { name: 'status_kontrak', label: 'Status Kontrak', type: 'select', options: ['aktif', 'nonaktif'], required: true }
    ],
    refs: [['pengadaan', 'id_pemasok']]
  }
};
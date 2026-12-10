db = db.getSiblingDB('klinik_sehat_sentosa');

db.klinik.insertOne({ id_klinik: 1, nama_klinik: 'Klinik Sehat Sentosa', alamat: 'Jl. Ketintang No. 15, Surabaya', no_telp: '031-8291234' });
db.klinik.find();

db.poli.insertMany([
  { id_poli: 1, id_klinik: 1, nama_poli: 'Poli Umum', lokasi_ruang: 'Ruang A1', kapasitas_poli: 20, tarif_jasa: 50000 },
  { id_poli: 2, id_klinik: 1, nama_poli: 'Poli Gigi', lokasi_ruang: 'Ruang A2', kapasitas_poli: 10, tarif_jasa: 100000 },
  { id_poli: 3, id_klinik: 1, nama_poli: 'Poli Anak', lokasi_ruang: 'Ruang B1', kapasitas_poli: 15, tarif_jasa: 75000 },
  { id_poli: 4, id_klinik: 1, nama_poli: 'Poli Kandungan', lokasi_ruang: 'Ruang B2', kapasitas_poli: 10, tarif_jasa: 120000 }
]);
db.poli.find();

db.dokter.insertMany([
  { id_dokter: 1, id_poli: 1, nama_dokter: 'dr. Ahmad Fauzi', no_sip: 'SIP-2021-0101', no_telp: '081234560001' },
  { id_dokter: 2, id_poli: 1, nama_dokter: 'dr. Siti Rahmawati', no_sip: 'SIP-2022-0102', no_telp: '081234560002' },
  { id_dokter: 3, id_poli: 2, nama_dokter: 'drg. Budi Santoso', no_sip: 'SIP-2020-0203', no_telp: '081234560003' },
  { id_dokter: 4, id_poli: 3, nama_dokter: 'dr. Dewi Lestari, Sp.A', no_sip: 'SIP-2019-0304', no_telp: '081234560004' },
  { id_dokter: 5, id_poli: 4, nama_dokter: 'dr. Rina Kartika, Sp.OG', no_sip: 'SIP-2018-0405', no_telp: '081234560005' },
  { id_dokter: 6, id_poli: 1, nama_dokter: 'dr. Hendra Wijaya', no_sip: 'SIP-2023-0106', no_telp: '081234560006' }
]);
db.dokter.find();

db.jadwal_praktik.insertMany([
  { id_jadwal: 1, id_dokter: 1, tgl_praktik: ISODate('2026-10-05'), jam_mulai: '08:00:00', jam_selesai: '14:00:00', kuota: 10 },
  { id_jadwal: 2, id_dokter: 2, tgl_praktik: ISODate('2026-10-05'), jam_mulai: '14:00:00', jam_selesai: '20:00:00', kuota: 10 },
  { id_jadwal: 3, id_dokter: 3, tgl_praktik: ISODate('2026-10-06'), jam_mulai: '08:00:00', jam_selesai: '14:00:00', kuota: 10 },
  { id_jadwal: 4, id_dokter: 4, tgl_praktik: ISODate('2026-10-06'), jam_mulai: '09:00:00', jam_selesai: '15:00:00', kuota: 10 },
  { id_jadwal: 5, id_dokter: 5, tgl_praktik: ISODate('2026-10-07'), jam_mulai: '10:00:00', jam_selesai: '16:00:00', kuota: 10 },
  { id_jadwal: 6, id_dokter: 1, tgl_praktik: ISODate('2026-10-07'), jam_mulai: '08:00:00', jam_selesai: '14:00:00', kuota: 10 },
  { id_jadwal: 7, id_dokter: 6, tgl_praktik: ISODate('2026-10-08'), jam_mulai: '08:00:00', jam_selesai: '14:00:00', kuota: 10 },
  { id_jadwal: 8, id_dokter: 2, tgl_praktik: ISODate('2026-10-08'), jam_mulai: '14:00:00', jam_selesai: '20:00:00', kuota: 10 },
  { id_jadwal: 9, id_dokter: 3, tgl_praktik: ISODate('2026-10-09'), jam_mulai: '08:00:00', jam_selesai: '14:00:00', kuota: 10 },
  { id_jadwal: 10, id_dokter: 4, tgl_praktik: ISODate('2026-10-09'), jam_mulai: '09:00:00', jam_selesai: '15:00:00', kuota: 10 },
  { id_jadwal: 11, id_dokter: 1, tgl_praktik: ISODate('2026-10-12'), jam_mulai: '08:00:00', jam_selesai: '14:00:00', kuota: 10 }
]);
db.jadwal_praktik.find();

db.pasien.insertMany([
  { id_pasien: 1, nama_pasien: 'Rizky Pratama', tgl_lahir: ISODate('1998-03-12'), alamat: 'Jl. Rungkut Asri No. 8, Surabaya' },
  { id_pasien: 2, nama_pasien: 'Sri Wahyuni', tgl_lahir: ISODate('1975-07-21'), alamat: 'Jl. Gubeng Kertajaya No. 22, Surabaya' },
  { id_pasien: 3, nama_pasien: 'Agus Setiawan', tgl_lahir: ISODate('1990-11-05'), alamat: 'Jl. Wiyung Indah No. 3, Surabaya' },
  { id_pasien: 4, nama_pasien: 'Aisyah Putri', tgl_lahir: ISODate('2019-02-14'), alamat: 'Jl. Ketintang Baru No. 5, Surabaya' },
  { id_pasien: 5, nama_pasien: 'Maya Anggraini', tgl_lahir: ISODate('1995-09-30'), alamat: 'Jl. Jemursari No. 12, Surabaya' },
  { id_pasien: 6, nama_pasien: 'Dedi Kurniawan', tgl_lahir: ISODate('1988-01-17'), alamat: 'Jl. Gayungan No. 7, Surabaya' },
  { id_pasien: 7, nama_pasien: 'Bambang Hartono', tgl_lahir: ISODate('1969-05-09'), alamat: 'Jl. Darmo Permai No. 19, Surabaya' },
  { id_pasien: 8, nama_pasien: 'Lina Marlina', tgl_lahir: ISODate('2001-12-25'), alamat: 'Jl. Dukuh Menanggal No. 4, Surabaya' },
  { id_pasien: 9, nama_pasien: 'Fajar Nugroho', tgl_lahir: ISODate('2015-06-18'), alamat: 'Jl. Margorejo No. 10, Surabaya' },
  { id_pasien: 10, nama_pasien: 'Nita Safitri', tgl_lahir: ISODate('1993-04-02'), alamat: 'Jl. Karah Agung No. 6, Surabaya' },
  { id_pasien: 11, nama_pasien: 'Pasien Uji Coba', tgl_lahir: ISODate('2000-01-01') }
]);
db.pasien.find();

db.kunjungan.insertMany([
  { id_kunjungan: 1, id_pasien: 1, id_dokter: 1, tgl_kunjungan: ISODate('2026-10-05'), no_antrian: 1, keluhan: 'Demam dan batuk selama 3 hari', status_kunjungan: 'selesai' },
  { id_kunjungan: 2, id_pasien: 2, id_dokter: 2, tgl_kunjungan: ISODate('2026-10-05'), no_antrian: 1, keluhan: 'Sakit kepala dan pusing', status_kunjungan: 'selesai' },
  { id_kunjungan: 3, id_pasien: 3, id_dokter: 3, tgl_kunjungan: ISODate('2026-10-06'), no_antrian: 1, keluhan: 'Gigi geraham berlubang dan nyeri', status_kunjungan: 'selesai' },
  { id_kunjungan: 4, id_pasien: 4, id_dokter: 4, tgl_kunjungan: ISODate('2026-10-06'), no_antrian: 1, keluhan: 'Anak demam dan tidak mau makan', status_kunjungan: 'selesai' },
  { id_kunjungan: 5, id_pasien: 5, id_dokter: 5, tgl_kunjungan: ISODate('2026-10-07'), no_antrian: 1, keluhan: 'Kontrol kehamilan trimester kedua', status_kunjungan: 'selesai' },
  { id_kunjungan: 6, id_pasien: 6, id_dokter: 1, tgl_kunjungan: ISODate('2026-10-07'), no_antrian: 1, keluhan: 'Nyeri ulu hati dan mual', status_kunjungan: 'selesai' },
  { id_kunjungan: 7, id_pasien: 1, id_dokter: 6, tgl_kunjungan: ISODate('2026-10-08'), no_antrian: 1, keluhan: 'Batuk berdahak belum sembuh', status_kunjungan: 'selesai' },
  { id_kunjungan: 8, id_pasien: 7, id_dokter: 2, tgl_kunjungan: ISODate('2026-10-08'), no_antrian: 1, keluhan: 'Nyeri otot dan pegal', status_kunjungan: 'selesai' },
  { id_kunjungan: 9, id_pasien: 8, id_dokter: 3, tgl_kunjungan: ISODate('2026-10-09'), no_antrian: 1, keluhan: 'Gusi bengkak', status_kunjungan: 'selesai' },
  { id_kunjungan: 10, id_pasien: 9, id_dokter: 4, tgl_kunjungan: ISODate('2026-10-09'), no_antrian: 1, keluhan: 'Ruam kulit dan gatal', status_kunjungan: 'diperiksa' },
  { id_kunjungan: 11, id_pasien: 10, id_dokter: 3, tgl_kunjungan: ISODate('2026-10-09'), no_antrian: 2, keluhan: 'Pembersihan karang gigi', status_kunjungan: 'menunggu' },
  { id_kunjungan: 12, id_pasien: 2, id_dokter: 1, tgl_kunjungan: ISODate('2026-10-07'), no_antrian: 2, keluhan: 'Tekanan darah tinggi', status_kunjungan: 'selesai' },
  { id_kunjungan: 13, id_pasien: 11, id_dokter: 1, tgl_kunjungan: ISODate('2026-10-12'), no_antrian: 1, keluhan: 'Kontrol rutin', status_kunjungan: 'menunggu' }
]);
db.kunjungan.find();

db.penyakit.insertMany([
  { id_penyakit: 1, nama_penyakit: 'Influenza', jenis_penyakit: 'Infeksi Virus' },
  { id_penyakit: 2, nama_penyakit: 'Gastritis', jenis_penyakit: 'Pencernaan' },
  { id_penyakit: 3, nama_penyakit: 'Karies Gigi', jenis_penyakit: 'Gigi dan Mulut' },
  { id_penyakit: 4, nama_penyakit: 'Gingivitis', jenis_penyakit: 'Gigi dan Mulut' },
  { id_penyakit: 5, nama_penyakit: 'Hipertensi', jenis_penyakit: 'Kardiovaskular' },
  { id_penyakit: 6, nama_penyakit: 'Dermatitis', jenis_penyakit: 'Kulit' },
  { id_penyakit: 7, nama_penyakit: 'Bronkitis', jenis_penyakit: 'Pernapasan' },
  { id_penyakit: 8, nama_penyakit: 'Kehamilan Normal', jenis_penyakit: 'Kebidanan' },
  { id_penyakit: 9, nama_penyakit: 'Myalgia', jenis_penyakit: 'Muskuloskeletal' },
  { id_penyakit: 10, nama_penyakit: 'Sakit Kepala Tegang', jenis_penyakit: 'Neurologis' }
]);
db.penyakit.find();

db.diagnosa.insertMany([
  { id_diagnosa: 1, id_kunjungan: 1, id_penyakit: 1, tindakan: 'Istirahat dan terapi obat' },
  { id_diagnosa: 2, id_kunjungan: 2, id_penyakit: 10, tindakan: 'Terapi obat dan edukasi' },
  { id_diagnosa: 3, id_kunjungan: 3, id_penyakit: 3, tindakan: 'Penambalan gigi' },
  { id_diagnosa: 4, id_kunjungan: 4, id_penyakit: 1, tindakan: 'Observasi dan terapi obat' },
  { id_diagnosa: 5, id_kunjungan: 5, id_penyakit: 8, tindakan: 'Pemeriksaan USG dan pemberian vitamin' },
  { id_diagnosa: 6, id_kunjungan: 6, id_penyakit: 2, tindakan: 'Terapi obat dan pengaturan pola makan' },
  { id_diagnosa: 7, id_kunjungan: 7, id_penyakit: 7, tindakan: 'Terapi obat dan uap' },
  { id_diagnosa: 8, id_kunjungan: 8, id_penyakit: 9, tindakan: 'Terapi obat dan istirahat' },
  { id_diagnosa: 9, id_kunjungan: 9, id_penyakit: 4, tindakan: 'Pembersihan karang gigi' },
  { id_diagnosa: 10, id_kunjungan: 12, id_penyakit: 5, tindakan: 'Pengukuran tensi dan terapi obat' }
]);
db.diagnosa.find();

db.resep.insertMany([
  { id_resep: 1, id_kunjungan: 1, tgl_resep: ISODate('2026-10-05'), status_resep: 'dilayani' },
  { id_resep: 2, id_kunjungan: 2, tgl_resep: ISODate('2026-10-05'), status_resep: 'dilayani' },
  { id_resep: 3, id_kunjungan: 3, tgl_resep: ISODate('2026-10-06'), status_resep: 'dilayani' },
  { id_resep: 4, id_kunjungan: 4, tgl_resep: ISODate('2026-10-06'), status_resep: 'dilayani' },
  { id_resep: 5, id_kunjungan: 5, tgl_resep: ISODate('2026-10-07'), status_resep: 'dilayani' },
  { id_resep: 6, id_kunjungan: 6, tgl_resep: ISODate('2026-10-07'), status_resep: 'dilayani' },
  { id_resep: 7, id_kunjungan: 7, tgl_resep: ISODate('2026-10-08'), status_resep: 'dilayani' },
  { id_resep: 8, id_kunjungan: 8, tgl_resep: ISODate('2026-10-08'), status_resep: 'dilayani' },
  { id_resep: 9, id_kunjungan: 9, tgl_resep: ISODate('2026-10-09'), status_resep: 'dilayani' },
  { id_resep: 10, id_kunjungan: 12, tgl_resep: ISODate('2026-10-07'), status_resep: 'dilayani' }
]);
db.resep.find();

db.obat.insertMany([
  { id_obat: 1, nama_obat: 'Paracetamol 500 mg', kategori_obat: 'Analgesik', harga_jual: 1000 },
  { id_obat: 2, nama_obat: 'Amoxicillin 500 mg', kategori_obat: 'Antibiotik', harga_jual: 2500 },
  { id_obat: 3, nama_obat: 'Ambroxol 30 mg', kategori_obat: 'Mukolitik', harga_jual: 1500 },
  { id_obat: 4, nama_obat: 'Antasida DOEN', kategori_obat: 'Antasida', harga_jual: 800 },
  { id_obat: 5, nama_obat: 'Omeprazole 20 mg', kategori_obat: 'Pencernaan', harga_jual: 3000 },
  { id_obat: 6, nama_obat: 'Amlodipine 5 mg', kategori_obat: 'Antihipertensi', harga_jual: 2000 },
  { id_obat: 7, nama_obat: 'Ibuprofen 400 mg', kategori_obat: 'Antiinflamasi', harga_jual: 1500 },
  { id_obat: 8, nama_obat: 'Cetirizine 10 mg', kategori_obat: 'Antihistamin', harga_jual: 1200 },
  { id_obat: 9, nama_obat: 'Vitamin B Kompleks', kategori_obat: 'Vitamin', harga_jual: 700 },
  { id_obat: 10, nama_obat: 'Asam Folat 400 mcg', kategori_obat: 'Vitamin', harga_jual: 900 },
  { id_obat: 11, nama_obat: 'Paracetamol Sirup 60 ml', kategori_obat: 'Analgesik', harga_jual: 15000 },
  { id_obat: 12, nama_obat: 'Obat Kumur Chlorhexidine', kategori_obat: 'Antiseptik', harga_jual: 12000 }
]);
db.obat.find();

db.detail_resep.insertMany([
  { id_detail_resep: 1, id_resep: 1, id_obat: 1, jumlah: 10, aturan_pakai: '3x sehari 1 tablet' },
  { id_detail_resep: 2, id_resep: 1, id_obat: 3, jumlah: 10, aturan_pakai: '3x sehari 1 tablet' },
  { id_detail_resep: 3, id_resep: 2, id_obat: 1, jumlah: 10, aturan_pakai: '3x sehari 1 tablet' },
  { id_detail_resep: 4, id_resep: 2, id_obat: 9, jumlah: 10, aturan_pakai: '1x sehari 1 tablet' },
  { id_detail_resep: 5, id_resep: 3, id_obat: 7, jumlah: 10, aturan_pakai: '3x sehari 1 tablet sesudah makan' },
  { id_detail_resep: 6, id_resep: 3, id_obat: 2, jumlah: 15, aturan_pakai: '3x sehari 1 tablet' },
  { id_detail_resep: 7, id_resep: 4, id_obat: 11, jumlah: 1, aturan_pakai: '3x sehari 5 ml' },
  { id_detail_resep: 8, id_resep: 5, id_obat: 10, jumlah: 30, aturan_pakai: '1x sehari 1 tablet' },
  { id_detail_resep: 9, id_resep: 5, id_obat: 9, jumlah: 30, aturan_pakai: '1x sehari 1 tablet' },
  { id_detail_resep: 10, id_resep: 6, id_obat: 4, jumlah: 20, aturan_pakai: '3x sehari 1 tablet sebelum makan' },
  { id_detail_resep: 11, id_resep: 6, id_obat: 5, jumlah: 14, aturan_pakai: '1x sehari 1 kapsul pagi hari' },
  { id_detail_resep: 12, id_resep: 7, id_obat: 3, jumlah: 15, aturan_pakai: '3x sehari 1 tablet' },
  { id_detail_resep: 13, id_resep: 7, id_obat: 2, jumlah: 15, aturan_pakai: '3x sehari 1 tablet' },
  { id_detail_resep: 14, id_resep: 8, id_obat: 7, jumlah: 10, aturan_pakai: '3x sehari 1 tablet sesudah makan' },
  { id_detail_resep: 15, id_resep: 9, id_obat: 12, jumlah: 1, aturan_pakai: '2x sehari berkumur' },
  { id_detail_resep: 16, id_resep: 10, id_obat: 6, jumlah: 30, aturan_pakai: '1x sehari 1 tablet pagi hari' }
]);
db.detail_resep.find();

db.stok_obat.insertMany([
  { id_stok: 1, id_klinik: 1, id_obat: 1, stok: 200 },
  { id_stok: 2, id_klinik: 1, id_obat: 2, stok: 150 },
  { id_stok: 3, id_klinik: 1, id_obat: 3, stok: 100 },
  { id_stok: 4, id_klinik: 1, id_obat: 4, stok: 120 },
  { id_stok: 5, id_klinik: 1, id_obat: 5, stok: 80 },
  { id_stok: 6, id_klinik: 1, id_obat: 6, stok: 90 },
  { id_stok: 7, id_klinik: 1, id_obat: 7, stok: 110 },
  { id_stok: 8, id_klinik: 1, id_obat: 8, stok: 60 },
  { id_stok: 9, id_klinik: 1, id_obat: 9, stok: 150 },
  { id_stok: 10, id_klinik: 1, id_obat: 10, stok: 100 },
  { id_stok: 11, id_klinik: 1, id_obat: 11, stok: 40 },
  { id_stok: 12, id_klinik: 1, id_obat: 12, stok: 30 }
]);
db.stok_obat.find();

db.pemasok.insertMany([
  { id_pemasok: 1, nama_pemasok: 'PT Kimia Farma Trading', kontak: '0318501234', status_kontrak: 'aktif' },
  { id_pemasok: 2, nama_pemasok: 'PT Kalbe Farma Distribusi', kontak: '0318502345', status_kontrak: 'aktif' },
  { id_pemasok: 3, nama_pemasok: 'PT Sanbe Farma Surabaya', kontak: '0318503456', status_kontrak: 'aktif' },
  { id_pemasok: 4, nama_pemasok: 'CV Medika Sejahtera', kontak: '0318504567', status_kontrak: 'nonaktif' }
]);
db.pemasok.find();

db.pengadaan.insertMany([
  { id_pengadaan: 1, id_klinik: 1, id_pemasok: 1, tgl_pengadaan: ISODate('2026-09-28'), status_pengadaan: 'selesai', tgl_terima: ISODate('2026-09-28') },
  { id_pengadaan: 2, id_klinik: 1, id_pemasok: 2, tgl_pengadaan: ISODate('2026-09-30'), status_pengadaan: 'selesai', tgl_terima: ISODate('2026-09-30') },
  { id_pengadaan: 3, id_klinik: 1, id_pemasok: 3, tgl_pengadaan: ISODate('2026-10-02'), status_pengadaan: 'selesai', tgl_terima: ISODate('2026-10-02') },
  { id_pengadaan: 4, id_klinik: 1, id_pemasok: 1, tgl_pengadaan: ISODate('2026-10-10'), status_pengadaan: 'selesai', tgl_terima: ISODate('2026-10-10') }
]);
db.pengadaan.find();

db.detail_pengadaan.insertMany([
  { id_detail_pengadaan: 1, id_pengadaan: 1, id_obat: 1, jumlah: 500, harga_satuan: 500 },
  { id_detail_pengadaan: 2, id_pengadaan: 1, id_obat: 3, jumlah: 200, harga_satuan: 900 },
  { id_detail_pengadaan: 3, id_pengadaan: 1, id_obat: 4, jumlah: 300, harga_satuan: 400 },
  { id_detail_pengadaan: 4, id_pengadaan: 2, id_obat: 2, jumlah: 300, harga_satuan: 1500 },
  { id_detail_pengadaan: 5, id_pengadaan: 2, id_obat: 6, jumlah: 200, harga_satuan: 1100 },
  { id_detail_pengadaan: 6, id_pengadaan: 2, id_obat: 8, jumlah: 150, harga_satuan: 700 },
  { id_detail_pengadaan: 7, id_pengadaan: 3, id_obat: 5, jumlah: 150, harga_satuan: 1800 },
  { id_detail_pengadaan: 8, id_pengadaan: 3, id_obat: 7, jumlah: 200, harga_satuan: 900 },
  { id_detail_pengadaan: 9, id_pengadaan: 3, id_obat: 9, jumlah: 300, harga_satuan: 350 },
  { id_detail_pengadaan: 10, id_pengadaan: 4, id_obat: 11, jumlah: 100, harga_satuan: 9000 },
  { id_detail_pengadaan: 11, id_pengadaan: 4, id_obat: 12, jumlah: 60, harga_satuan: 8000 },
  { id_detail_pengadaan: 12, id_pengadaan: 4, id_obat: 10, jumlah: 200, harga_satuan: 500 }
]);
db.detail_pengadaan.find();

db.pembayaran.insertMany([
  { id_pembayaran: 1, id_kunjungan: 1, tgl_bayar: ISODate('2026-10-05'), biaya_jasa: 50000, biaya_obat: 25000, metode_bayar: 'tunai', status_bayar: 'lunas' },
  { id_pembayaran: 2, id_kunjungan: 2, tgl_bayar: ISODate('2026-10-05'), biaya_jasa: 50000, biaya_obat: 17000, metode_bayar: 'qris', status_bayar: 'lunas' },
  { id_pembayaran: 3, id_kunjungan: 3, tgl_bayar: ISODate('2026-10-06'), biaya_jasa: 150000, biaya_obat: 52500, metode_bayar: 'transfer', status_bayar: 'lunas' },
  { id_pembayaran: 4, id_kunjungan: 4, tgl_bayar: ISODate('2026-10-06'), biaya_jasa: 75000, biaya_obat: 15000, metode_bayar: 'tunai', status_bayar: 'lunas' },
  { id_pembayaran: 5, id_kunjungan: 5, tgl_bayar: ISODate('2026-10-07'), biaya_jasa: 120000, biaya_obat: 48000, metode_bayar: 'qris', status_bayar: 'lunas' },
  { id_pembayaran: 6, id_kunjungan: 6, tgl_bayar: ISODate('2026-10-07'), biaya_jasa: 50000, biaya_obat: 58000, metode_bayar: 'tunai', status_bayar: 'lunas' },
  { id_pembayaran: 7, id_kunjungan: 7, tgl_bayar: ISODate('2026-10-08'), biaya_jasa: 50000, biaya_obat: 60000, metode_bayar: 'transfer', status_bayar: 'lunas' },
  { id_pembayaran: 8, id_kunjungan: 8, tgl_bayar: ISODate('2026-10-08'), biaya_jasa: 50000, biaya_obat: 15000, metode_bayar: 'qris', status_bayar: 'lunas' },
  { id_pembayaran: 9, id_kunjungan: 9, tgl_bayar: ISODate('2026-10-09'), biaya_jasa: 100000, biaya_obat: 12000, metode_bayar: 'tunai', status_bayar: 'lunas' },
  { id_pembayaran: 10, id_kunjungan: 12, tgl_bayar: ISODate('2026-10-07'), biaya_jasa: 50000, biaya_obat: 60000, metode_bayar: 'tunai', status_bayar: 'lunas' }
]);
db.pembayaran.find();

db.akun.insertMany([
  { id_akun: 1, username: 'admin', password_hash: 'pbkdf2$100000$2d9a25c3112d8d607b34193a2cc44d74$e703d5673c2d461f6ad85d14ae07519398608f6bb66f6cfc4669cf569bdaead2', role: 'admin', id_pasien: null, id_dokter: null, id_klinik: 1, id_pemasok: null },
  { id_akun: 2, username: 'dokter1', password_hash: 'pbkdf2$100000$24fd1cffa3b77f7730de61aff5dbaada$24c35be1c6131b5bc3be3194504d3f500d4c1fccdeb079b006328b4c144292eb', role: 'dokter', id_pasien: null, id_dokter: 1, id_klinik: null, id_pemasok: null },
  { id_akun: 3, username: 'dokter2', password_hash: 'pbkdf2$100000$8037993d2bb48f51361af215b367e76e$f7f459a3e006f12ab17bb7eff27e2b2ece6a061e3f85547d582ef0986ea72cda', role: 'dokter', id_pasien: null, id_dokter: 2, id_klinik: null, id_pemasok: null },
  { id_akun: 4, username: 'dokter3', password_hash: 'pbkdf2$100000$7bbb61dec1490f7cf6666d2deabeaf03$4be052123f5080daf7639ea0e8e5babec478724d52b33c9c917bd8d36d03f810', role: 'dokter', id_pasien: null, id_dokter: 3, id_klinik: null, id_pemasok: null },
  { id_akun: 5, username: 'dokter4', password_hash: 'pbkdf2$100000$d199ace2ed7b415a60016cd1f10eeff4$6c3df1223aad2400d6d51ea4aa48da28ea5a267f63955df3134f0d18df7b5a3c', role: 'dokter', id_pasien: null, id_dokter: 4, id_klinik: null, id_pemasok: null },
  { id_akun: 6, username: 'dokter5', password_hash: 'pbkdf2$100000$c7bdc031dd888949ff82262f04d98a11$09169e859d70670e3871775b679fc15f3f124204f8ec2e3ce2e6e15537b61d7a', role: 'dokter', id_pasien: null, id_dokter: 5, id_klinik: null, id_pemasok: null },
  { id_akun: 7, username: 'dokter6', password_hash: 'pbkdf2$100000$f481ced883fa64eeba254fe85698c509$85ec2b99e6d811cde589c93d5e47f73a05b74561221cf14e69156a907150f0e5', role: 'dokter', id_pasien: null, id_dokter: 6, id_klinik: null, id_pemasok: null },
  { id_akun: 8, username: 'pasien1', password_hash: 'pbkdf2$100000$a474645b80aed468659d3527fb2429d2$6a1b302579c323cdccab79ee750e355b6905c062f6dc22eb97f6949041c5a12b', role: 'pasien', id_pasien: 1, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 9, username: 'pasien2', password_hash: 'pbkdf2$100000$26bdecf9f6a941857d5e2131dfac6802$82854c48bc36915a3d5013c76ae3cb1c011a0b13fba2512b1fd62c032055337e', role: 'pasien', id_pasien: 2, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 10, username: 'pasien3', password_hash: 'pbkdf2$100000$9e9d0389cc0b6bc80e998dd28cdbf0cd$4fef3f8dbc14c8d1bbc9103aa2139fa13276f42d54442b1d5074964f97dc60a1', role: 'pasien', id_pasien: 3, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 11, username: 'pasien4', password_hash: 'pbkdf2$100000$f379d7736e2a1940a1e1a4936c4446ee$168e4c8053fac665037ad16951942b388b6f9ba8ee8ead374bdb190772e3625c', role: 'pasien', id_pasien: 4, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 12, username: 'pasien5', password_hash: 'pbkdf2$100000$d076be0a1185903cc0a41ec6ae6b1301$f93868a36ff1246263801e6b14e4a0bd6466f87d651cd86291a0931aff373e1b', role: 'pasien', id_pasien: 5, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 13, username: 'pasien6', password_hash: 'pbkdf2$100000$10bf61ca142163578cb230d64e90fdf2$c437e45f17b0a79afa3778acecc2d0f9fd17e805055257df30b7011c433acbf9', role: 'pasien', id_pasien: 6, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 14, username: 'pasien7', password_hash: 'pbkdf2$100000$0f2cf624487c087964718e86f1c9c75a$4460ae839e9e87eb1d3116f77fcb49d36160bb65584f3913aa220219457a194a', role: 'pasien', id_pasien: 7, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 15, username: 'pasien8', password_hash: 'pbkdf2$100000$d905993d2b712cfcf26ad37ad6f7c177$24dd7a8299ddc26baf286e819a99004df4185278c796c432adc0b8fa25646668', role: 'pasien', id_pasien: 8, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 16, username: 'pasien9', password_hash: 'pbkdf2$100000$caf08a195b717a4725aae1e34e01dc8f$4270f4032375486235485980d93cd1f8426d2c2ef88570b535779bb6f6c133eb', role: 'pasien', id_pasien: 9, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 17, username: 'pasien10', password_hash: 'pbkdf2$100000$df3f84e46e79dccf4a1e985edda68506$ce6ff79b0cd7323976b63f66c817f6f411a043e66de33483df2e038d86a0bf79', role: 'pasien', id_pasien: 10, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 18, username: 'pasien11', password_hash: 'pbkdf2$100000$1e132580d0a4a02041c62ae1cf5ad1bd$2a2a43271fe50417211aa3c0d7e510ce260bd05c6964910609de744696a9b3da', role: 'pasien', id_pasien: 11, id_dokter: null, id_klinik: null, id_pemasok: null },
  { id_akun: 19, username: 'pemasok1', password_hash: 'pbkdf2$100000$2fa22f6793373afb76c4c58247cd92a2$4730fa7124345a71f8543882656010edc1aa86cf93b241a82efd6590b34d1366', role: 'pemasok', id_pasien: null, id_dokter: null, id_klinik: null, id_pemasok: 1 },
  { id_akun: 20, username: 'pemasok2', password_hash: 'pbkdf2$100000$2f97e3a23cc491075003f0aba1babac8$04349b949e700538e4f484363b84db7166d84b9a4340fec2817960bcca96679a', role: 'pemasok', id_pasien: null, id_dokter: null, id_klinik: null, id_pemasok: 2 },
  { id_akun: 21, username: 'pemasok3', password_hash: 'pbkdf2$100000$2daf4a70a5a7f6ceb2021b42d13c660d$8439ccca02619b3fa416622857450b5bb5970c8776f40b568ea1b6c3cc9de602', role: 'pemasok', id_pasien: null, id_dokter: null, id_klinik: null, id_pemasok: 3 }
]);
db.akun.find();

db.getCollectionNames().sort().forEach(function (c) { print(c + ': ' + db.getCollection(c).countDocuments()); });

db.pasien.insertMany([
  { id_pasien: 12, nama_pasien: 'Pasien Uji A', tgl_lahir: ISODate('1999-01-01'), alamat: 'Jl. Uji No. 1, Surabaya' },
  { id_pasien: 13, nama_pasien: 'Pasien Uji B', tgl_lahir: ISODate('1999-02-02'), alamat: 'Jl. Uji No. 2, Surabaya' },
  { id_pasien: 14, nama_pasien: 'Pasien Uji C', tgl_lahir: ISODate('1999-03-03'), alamat: 'Jl. Uji No. 3, Surabaya' }
]);

db.poli.find();

db.poli.find({ nama_poli: "Poli Gigi" });

db.pasien.updateOne(
  { id_pasien: 12 },
  { $set: { alamat: 'Jl. Gubeng No. 45, Surabaya' } }
);
db.pasien.find({ id_pasien: 12 });

db.pasien.updateMany(
  { id_pasien: { $in: [12, 13] } },
  { $set: { alamat: 'Jl. Mulyorejo No. 1, Surabaya' } }
);
db.pasien.find({ id_pasien: { $in: [12, 13] } });

db.pasien.replaceOne(
  { id_pasien: 13 },
  { id_pasien: 13, nama_pasien: 'Doni Pratama', tgl_lahir: ISODate('1985-12-12'), alamat: 'Jl. Rungkut No. 7, Surabaya' }
);
db.pasien.find({ id_pasien: 13 });

db.pasien.deleteOne({ id_pasien: 12 });

db.pasien.deleteMany({ id_pasien: { $in: [13, 14] } });
db.pasien.find();

db.pembayaran.aggregate([
  { $addFields: { total_bayar: { $add: ['$biaya_jasa', '$biaya_obat'] } } }
])

db.pembayaran.aggregate([
  { $set: { total_bayar: { $add: ['$biaya_jasa', '$biaya_obat'] } } }
])

db.pembayaran.aggregate([
  {
    $bucket: {
      groupBy: '$biaya_jasa',
      boundaries: [0, 60000, 100000, 200000],
      default: 'lainnya',
      output: {
        jumlah: { $sum: 1 },
        pembayaran: { $push: '$id_pembayaran' }
      }
    }
  }
])

db.obat.aggregate([
  { $bucketAuto: { groupBy: '$harga_jual', buckets: 3 } }
])

db.kunjungan.aggregate([
  { $match: { status_kunjungan: 'selesai' } },
  { $count: 'total_selesai' }
])

db.aggregate([
  { $documents: [
    { layanan: 'Konsultasi Poli Umum', tarif: 50000 },
    { layanan: 'Konsultasi Poli Anak', tarif: 75000 },
    { layanan: 'Penambalan Gigi', tarif: 150000 }
  ] },
  { $match: { tarif: { $gte: 75000 } } }
])

db.kunjungan.aggregate([
  {
    $facet: {
      per_status: [ { $sortByCount: '$status_kunjungan' } ],
      per_dokter: [
        { $group: { _id: '$id_dokter', jumlah: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]
    }
  }
])

db.pasien.aggregate([
  { $fill: { output: { status: { value: 'hidup' } } } },
  { $limit: 3 }
])

db.pembayaran.aggregate([
  {
    $group: {
      _id: '$metode_bayar',
      jumlah_transaksi: { $sum: 1 },
      total_jasa: { $sum: '$biaya_jasa' },
      total_obat: { $sum: '$biaya_obat' },
      rata_jasa: { $avg: '$biaya_jasa' }
    }
  },
  { $sort: { _id: 1 } }
])

db.poli.aggregate([
  { $limit: 2 }
])

db.kunjungan.aggregate([
  { $lookup: { from: 'pasien', localField: 'id_pasien', foreignField: 'id_pasien', as: 'pasien' } },
  { $limit: 2 }
])

db.kunjungan.aggregate([
  { $match: { id_dokter: 3, status_kunjungan: 'selesai' } }
])

db.pasien.aggregate([
  { $match: { tgl_lahir: { $lt: ISODate('1980-01-01') } } },
  { $project: { id_pasien: 1, nama_pasien: 1, tgl_lahir: 1, alamat: 1 } },
  { $merge: { into: 'arsip_pasien', on: '_id', whenMatched: 'replace', whenNotMatched: 'insert' } }
])

db.arsip_pasien.find();

db.kunjungan.aggregate([
  { $lookup: { from: 'pasien', localField: 'id_pasien', foreignField: 'id_pasien', as: 'pasien' } },
  { $unwind: '$pasien' },
  { $lookup: { from: 'dokter', localField: 'id_dokter', foreignField: 'id_dokter', as: 'dokter' } },
  { $unwind: '$dokter' },
  {
    $project: {
      _id: 0, id_kunjungan: 1, keluhan: 1, status_kunjungan: 1,
      nama_pasien: '$pasien.nama_pasien',
      nama_dokter: '$dokter.nama_dokter'
    }
  },
  { $out: 'kunjungan_detail' }
])

db.kunjungan_detail.find().limit(5);

db.kunjungan.aggregate([
  {
    $project: {
      _id: 0,
      id_kunjungan: 1,
      pasien: '$id_pasien',
      tanggal: { $dateToString: { format: '%d-%m-%Y', date: '$tgl_kunjungan' } }
    }
  },
  { $limit: 3 }
])

db.obat.aggregate([
  { $sample: { size: 3 } },
  { $project: { _id: 0, nama_obat: 1, kategori_obat: 1 } }
])

db.obat.aggregate([
  { $skip: 10 }
])

db.pembayaran.aggregate([
  { $sort: { biaya_jasa: -1, id_pembayaran: 1 } },
  { $project: { _id: 0, id_pembayaran: 1, biaya_jasa: 1 } },
  { $limit: 3 }
])

db.kunjungan.aggregate([
  { $sortByCount: '$status_kunjungan' }
])

db.pasien.aggregate([
  { $unset: ['_id', 'alamat', 'tgl_lahir'] },
  { $limit: 2 }
])

db.resep.aggregate([
  { $match: { id_resep: { $lte: 3 } } },
  { $lookup: { from: 'detail_resep', localField: 'id_resep', foreignField: 'id_resep', as: 'detail' } },
  { $unwind: '$detail' },
  { $project: { _id: 0, id_resep: 1, id_obat: '$detail.id_obat', jumlah: '$detail.jumlah' } }
])

// nama/alamat/telp di bawah hanya cadangan; nilai aslinya dari collection klinik.
// Konten statis halaman home (teks yang tidak ada di database). Data dokter & poli tetap dari MongoDB.
module.exports = {
  klinik: {
    nama: 'Klinik Sehat Sentosa',
    tagline: 'Kesehatan Anda, Prioritas Kami',
    alamat: 'Jl. Raya Sehat No. 1, Gresik, Jawa Timur',
    email: 'info@kliniksehatsentosa.id',
    telp: '031-0000000',
    jam: [['Senin - Jumat', '07.00 - 21.00'], ['Sabtu', '07.00 - 20.00'], ['Minggu', 'Tutup']],
    // titik peta: UNESA Kampus 1 Ketintang, Surabaya
    peta: 'https://maps.google.com/maps?q=-7.3152027,112.7268517&z=17&output=embed',
    linkPeta: 'https://maps.app.goo.gl/ww9eRATg55NY5mWN6'
  },
  // Foto (taruh file di public/img/...). Kalau file belum ada, otomatis tampil ikon gradien.
  gambar: {
    hero: '/img/hero-gedung.jpg',          // foto depan gedung klinik (potret, ±4:5)
    tentang1: '/img/tentang-gedung.jpg',   // foto gedung/area parkir (potret, ±3:4)
    tentang2: '/img/tentang-resepsionis.jpg' // foto resepsionis/ruang tunggu (potret, ±3:4)
  },
  // foto ruang per poli: public/img/poli/<id_poli>.jpg  (contoh: 1.jpg = Poli Umum)
  gambarPoli: (idPoli) => `/img/poli/${idPoli}.jpg`,
  keunggulan: [
    { ikon: 'medical_services', judul: 'Tenaga Medis Handal', isi: 'Ditangani dokter dan tenaga kesehatan profesional yang berpengalaman.' },
    { ikon: 'biotech', judul: 'Peralatan Modern', isi: 'Didukung peralatan medis terkini untuk diagnosa yang akurat.' },
    { ikon: 'health_and_safety', judul: 'Pemeriksaan Menyeluruh', isi: 'Layanan umum hingga spesialis, lengkap dengan resep dan farmasi.' }
  ],
  // ikon Material Symbols per kata kunci nama poli
  ikonPoli(nama) {
    const n = String(nama || '').toLowerCase();
    if (n.includes('gigi')) return 'dentistry';
    if (n.includes('anak')) return 'child_care';
    if (n.includes('kandungan') || n.includes('kia')) return 'pregnant_woman';
    if (n.includes('mata')) return 'visibility';
    if (n.includes('jantung')) return 'cardiology';
    if (n.includes('tht')) return 'hearing';
    if (n.includes('kulit')) return 'dermatology';
    return 'stethoscope';
  },
  testimoni: [
    { nama: 'Rina A.', isi: 'Daftar online sangat mudah, tidak perlu antre lama di klinik.', bintang: 5 },
    { nama: 'Budi S.', isi: 'Dokternya ramah dan menjelaskan diagnosa dengan jelas.', bintang: 5 },
    { nama: 'Siti N.', isi: 'Tagihan dan resep langsung bisa dilihat di akun saya.', bintang: 4 }
  ]
};

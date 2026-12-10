module.exports = {
  klinik: {
    nama: 'Klinik Sehat Sentosa',
    tagline: 'Kesehatan Anda, Prioritas Kami',
    alamat: 'Jl. Raya Sehat No. 1, Gresik, Jawa Timur',
    email: 'info@kliniksehatsentosa.id',
    telp: '031-0000000',
    jam: [['Senin - Jumat', '07.00 - 21.00'], ['Sabtu', '07.00 - 20.00'], ['Minggu', 'Tutup']],
    peta: 'https://maps.google.com/maps?q=-7.3152027,112.7268517&z=17&output=embed',
    linkPeta: 'https://maps.app.goo.gl/ww9eRATg55NY5mWN6'
  },
  gambar: {
    hero: '/img/hero-gedung.jpg',
    tentang1: '/img/tentang-gedung.jpg',
    tentang2: '/img/tentang-resepsionis.jpg'
  },
  gambarPoli: (idPoli) => `/img/poli/${idPoli}.jpg`,
  keunggulan: [
    { ikon: 'medical_services', judul: 'Tenaga Medis Handal', isi: 'Ditangani dokter dan tenaga kesehatan profesional yang berpengalaman.' },
    { ikon: 'biotech', judul: 'Peralatan Modern', isi: 'Didukung peralatan medis terkini untuk diagnosa yang akurat.' },
    { ikon: 'health_and_safety', judul: 'Pemeriksaan Menyeluruh', isi: 'Layanan umum hingga spesialis, lengkap dengan resep dan farmasi.' }
  ],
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
  }
};

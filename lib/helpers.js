// Fungsi bantu umum: format tampilan, tanggal, dan error yang boleh ditampilkan ke pengguna.
class UserError extends Error {}

const pad = (n) => String(n).padStart(2, '0');

const rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

// tanggal disimpan sebagai tengah malam UTC (sama seperti data di MongoDB)
function tgl(d) {
  if (!d) return '-';
  const x = new Date(d);
  return `${pad(x.getUTCDate())}-${pad(x.getUTCMonth() + 1)}-${x.getUTCFullYear()}`;
}
function tglInput(d) {
  if (!d) return '';
  const x = new Date(d);
  return `${x.getUTCFullYear()}-${pad(x.getUTCMonth() + 1)}-${pad(x.getUTCDate())}`;
}
function tglJam(d) {
  if (!d) return '-';
  const x = new Date(d);
  return `${pad(x.getDate())}-${pad(x.getMonth() + 1)}-${x.getFullYear()} ${pad(x.getHours())}:${pad(x.getMinutes())}`;
}
function todayUTC() {
  const d = new Date();
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
}
function parseTgl(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return null;
  const d = new Date(s + 'T00:00:00Z');
  return isNaN(d.getTime()) ? null : d;
}

const STATUS = {
  menunggu: ['Menunggu', 'warn'],
  diperiksa: ['Diperiksa', 'info'],
  menunggu_bayar: ['Menunggu Pembayaran', 'danger'],
  selesai: ['Selesai', 'ok'],
  belum: ['Belum Dibayar', 'danger'],
  lunas: ['Lunas', 'ok'],
  baru: ['Baru', 'warn'],
  dilayani: ['Dilayani', 'ok']
};
const statusLabel = (s) => (STATUS[s] ? STATUS[s][0] : s || '-');
const statusClass = (s) => (STATUS[s] ? STATUS[s][1] : 'info');

// bungkus handler async agar error masuk ke penanganan error Express
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// pesan sekali tampil, disimpan per peran agar tab peran lain tidak ikut mengambilnya
function flash(req, type, msg) {
  req.session.flash = req.session.flash || {};
  req.session.flash[req.guard || 'umum'] = { type, msg };
}

// jalankan aksi; jika UserError, tampilkan sebagai pesan lalu kembali ke halaman asal
async function aksi(req, res, kembali, fn) {
  try {
    await fn();
  } catch (e) {
    if (e instanceof UserError) {
      flash(req, 'error', e.message);
      return res.redirect(kembali);
    }
    throw e;
  }
}

const toArray = (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

module.exports = { UserError, rupiah, tgl, tglInput, tglJam, todayUTC, parseTgl, statusLabel, statusClass, wrap, flash, aksi, toArray };

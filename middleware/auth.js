// Satu sesi, satu cookie. Di dalam sesi ada tiga "guard" (slot login): pasien, dokter, admin.
// Guard ditentukan dari alamat (/pasien, /dokter, /admin, /login/:peran), sehingga ketiganya
// bisa login bersamaan tanpa saling menimpa -- sama seperti guard `web` dan `admin` di Laravel.
const GUARDS = ['pasien', 'dokter', 'admin', 'pemasok'];

// dipasang setelah session: menentukan req.guard dan req.akun (akun peran yang sedang dipakai)
function tentukanGuard(req, res, next) {
  const bagian = req.path.split('/');
  let g = null;
  if (GUARDS.includes(bagian[1])) g = bagian[1];
  else if (bagian[1] === 'register') g = 'pasien';
  else if (bagian[1] === 'login' && GUARDS.includes(bagian[2])) g = bagian[2];
  req.guard = g;
  req.akun = g && req.session.guards ? req.session.guards[g] || null : null;
  next();
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.akun) return res.redirect('/login/' + role);
    if (req.akun.role !== role) {
      return res.status(403).render('error', { kode: 403, pesan: 'Anda tidak punya akses ke halaman ini.' });
    }
    next();
  };
}

function homeFor(user) {
  if (!user) return '/';
  return { admin: '/admin', dokter: '/dokter', pasien: '/pasien', pemasok: '/pemasok' }[user.role] || '/';
}

// keluar dari peran yang sedang dipakai saja (peran lain tetap login)
function logout(req, res) {
  const g = req.guard;
  if (g && req.session.guards) delete req.session.guards[g];
  res.redirect(g === 'pasien' || !g ? '/' : '/login/' + g);
}

module.exports = { GUARDS, tentukanGuard, requireRole, homeFor, logout };

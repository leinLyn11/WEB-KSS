// Hash password dengan PBKDF2 (bawaan Node.js, tanpa library tambahan).
// Format: pbkdf2$iterasi$salt$hash  -- sama persis dengan yang dipakai aplikasi Swing.
const crypto = require('crypto');

const ITER = 100000;

function hash(password) {
  const salt = crypto.randomBytes(16);
  const dk = crypto.pbkdf2Sync(String(password), salt, ITER, 32, 'sha256');
  return `pbkdf2$${ITER}$${salt.toString('hex')}$${dk.toString('hex')}`;
}

function verify(password, stored) {
  const [alg, iter, saltHex, hashHex] = String(stored || '').split('$');
  if (alg !== 'pbkdf2' || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const dk = crypto.pbkdf2Sync(String(password), Buffer.from(saltHex, 'hex'), parseInt(iter, 10), expected.length, 'sha256');
  return crypto.timingSafeEqual(dk, expected);
}

module.exports = { hash, verify };

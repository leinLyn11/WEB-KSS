// Estimasi biaya: resep dokter (#est-obat, #est-total) dan pengadaan admin (#est-pg).
export const rupiah = (n) => `Rp ${Number(n || 0).toLocaleString('id-ID')}`;

export function hitung() {
  const estObat = document.getElementById('est-obat');
  if (estObat) {
    let total = 0;
    document.querySelectorAll('#rx-rows .row-item').forEach((r) => {
      const sel = r.querySelector('.obat-sel');
      const jml = parseInt(r.querySelector('.jml').value, 10) || 0;
      const harga = sel && sel.selectedOptions[0] ? Number(sel.selectedOptions[0].getAttribute('data-harga')) : 0;
      total += harga * jml;
    });
    const jasa = Number((document.getElementById('biaya-jasa') || {}).value) || 0;
    estObat.textContent = rupiah(total);
    document.getElementById('est-total').textContent = rupiah(total + jasa);
  }

  const estPg = document.getElementById('est-pg');
  if (estPg) {
    let t = 0;
    document.querySelectorAll('#pg-rows .row-item').forEach((r) => {
      t += (parseInt(r.querySelector('.pg-jml').value, 10) || 0) * (Number(r.querySelector('.pg-harga').value) || 0);
    });
    estPg.textContent = rupiah(t);
  }
}

export default function costEstimate() {
  document.addEventListener('input', hitung);
  document.addEventListener('change', hitung);
  hitung();
}

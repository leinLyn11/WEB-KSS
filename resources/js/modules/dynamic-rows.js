// Tombol tambah/hapus baris (diagnosa, resep, pengadaan).
// HTML: <button data-add="tpl-id" data-target="rows-id">  dan  <button data-remove> di dalam .row-item
import { hitung } from './cost-estimate';

function tambahBaris(tplId, targetId) {
  const tpl = document.getElementById(tplId);
  const target = document.getElementById(targetId);
  if (!tpl || !target) return;
  target.appendChild(tpl.content.cloneNode(true));
  hitung();
}

export default function dynamicRows() {
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      tambahBaris(add.getAttribute('data-add'), add.getAttribute('data-target'));
      return;
    }
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      e.preventDefault();
      rm.closest('.row-item')?.remove();
      hitung();
    }
  });

  // baris awal
  if (document.getElementById('dx-rows')) tambahBaris('tpl-dx', 'dx-rows');
  if (document.getElementById('pg-rows')) tambahBaris('tpl-pg', 'pg-rows');
}

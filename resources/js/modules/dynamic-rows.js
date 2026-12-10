import { hitung } from './cost-estimate';

function tambahBaris(tplId, targetId) {
  const tpl = document.getElementById(tplId);
  const target = document.getElementById(targetId);
  if (!tpl || !target) return;
  target.appendChild(tpl.content.cloneNode(true));
  hitung();
}

function aturPenyakitBaru(sel) {
  const row = sel.closest('.row-item');
  const box = row && row.querySelector('.dx-baru');
  if (!box) return;
  const baru = sel.value === '__baru__';
  box.hidden = !baru;
  const nama = box.querySelector('.dx-nama');
  if (nama) nama.required = baru;
  if (baru && nama) nama.focus();
  if (!baru) box.querySelectorAll('input').forEach((i) => { i.value = ''; });
}

export default function dynamicRows() {
  document.addEventListener('change', (e) => {
    if (e.target.classList && e.target.classList.contains('dx-sel')) aturPenyakitBaru(e.target);
  });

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

  if (document.getElementById('dx-rows')) tambahBaris('tpl-dx', 'dx-rows');
  if (document.getElementById('pg-rows')) tambahBaris('tpl-pg', 'pg-rows');
}

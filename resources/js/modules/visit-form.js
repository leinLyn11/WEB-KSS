// Form buat kunjungan pasien: pilih poli -> dokter -> jadwal (data dari /pasien/api).
const ambil = (url) => fetch(url, { credentials: 'same-origin' }).then((r) => r.json());
const pesan = (teks) => `<p class="muted">${teks}</p>`;

export default function visitForm() {
  const selPoli = document.getElementById('sel-poli');
  if (!selPoli) return;
  const selDokter = document.getElementById('sel-dokter');
  const listJadwal = document.getElementById('jadwal-list');

  selPoli.addEventListener('change', () => {
    selDokter.innerHTML = '<option value="">-- pilih dokter --</option>';
    listJadwal.innerHTML = pesan('Pilih dokter untuk melihat jadwal.');
    if (!selPoli.value) { selDokter.disabled = true; return; }
    ambil(`/pasien/api/dokter?poli=${encodeURIComponent(selPoli.value)}`).then((data) => {
      data.forEach((d) => {
        const o = document.createElement('option');
        o.value = d.id;
        o.textContent = d.nama;
        selDokter.appendChild(o);
      });
      selDokter.disabled = false;
    });
  });

  selDokter.addEventListener('change', () => {
    if (!selDokter.value) { listJadwal.innerHTML = pesan('Pilih dokter untuk melihat jadwal.'); return; }
    listJadwal.innerHTML = pesan('Memuat jadwal...');
    ambil(`/pasien/api/jadwal?dokter=${encodeURIComponent(selDokter.value)}`).then((data) => {
      if (!data.length) { listJadwal.innerHTML = pesan('Dokter ini belum punya jadwal mendatang.'); return; }
      listJadwal.innerHTML = '';
      data.forEach((j) => {
        const lb = document.createElement('label');
        lb.className = `slot${j.sisa <= 0 ? ' full' : ''}`;
        const inp = document.createElement('input');
        Object.assign(inp, { type: 'radio', name: 'id_jadwal', value: j.id, required: true, disabled: j.sisa <= 0 });
        lb.appendChild(inp);
        lb.appendChild(document.createTextNode(j.tampil));
        const sm = document.createElement('small');
        sm.textContent = `${j.jam} | ${j.sisa > 0 ? `sisa ${j.sisa} dari ${j.kuota}` : 'penuh'}`;
        lb.appendChild(sm);
        listJadwal.appendChild(lb);
      });
    });
  });
}

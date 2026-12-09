// Skrip kecil sisi browser: dropdown berantai, baris dinamis, dan estimasi biaya.
(function () {
  function rupiah(n) { return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); }

  // ---------------------------------------------------------- tombol tambah / hapus baris
  function tambahBaris(tplId, targetId) {
    var tpl = document.getElementById(tplId), target = document.getElementById(targetId);
    if (!tpl || !target) return;
    target.appendChild(tpl.content.cloneNode(true));
    hitung();
  }
  document.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]');
    if (add) { e.preventDefault(); tambahBaris(add.getAttribute('data-add'), add.getAttribute('data-target')); return; }
    var rm = e.target.closest('[data-remove]');
    if (rm) { e.preventDefault(); var row = rm.closest('.row-item'); if (row) row.remove(); hitung(); }
  });
  document.addEventListener('input', hitung);
  document.addEventListener('change', hitung);

  // ---------------------------------------------------------- estimasi biaya (dokter dan pengadaan)
  function hitung() {
    var estObat = document.getElementById('est-obat');
    if (estObat) {
      var total = 0;
      document.querySelectorAll('#rx-rows .row-item').forEach(function (r) {
        var sel = r.querySelector('.obat-sel'), jml = parseInt(r.querySelector('.jml').value, 10) || 0;
        var harga = sel && sel.selectedOptions[0] ? Number(sel.selectedOptions[0].getAttribute('data-harga')) : 0;
        total += harga * jml;
      });
      var jasa = Number((document.getElementById('biaya-jasa') || {}).value) || 0;
      estObat.textContent = rupiah(total);
      document.getElementById('est-total').textContent = rupiah(total + jasa);
    }
    var estPg = document.getElementById('est-pg');
    if (estPg) {
      var t = 0;
      document.querySelectorAll('#pg-rows .row-item').forEach(function (r) {
        t += (parseInt(r.querySelector('.pg-jml').value, 10) || 0) * (Number(r.querySelector('.pg-harga').value) || 0);
      });
      estPg.textContent = rupiah(t);
    }
  }

  // baris awal
  if (document.getElementById('dx-rows')) tambahBaris('tpl-dx', 'dx-rows');
  if (document.getElementById('pg-rows')) tambahBaris('tpl-pg', 'pg-rows');
  hitung();

  // ---------------------------------------------------------- form buat kunjungan (poli -> dokter -> jadwal)
  var selPoli = document.getElementById('sel-poli');
  if (selPoli) {
    var selDokter = document.getElementById('sel-dokter'), listJadwal = document.getElementById('jadwal-list');

    function ambil(url) { return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.json(); }); }

    selPoli.addEventListener('change', function () {
      selDokter.innerHTML = '<option value="">-- pilih dokter --</option>';
      listJadwal.innerHTML = '<p class="muted">Pilih dokter untuk melihat jadwal.</p>';
      if (!selPoli.value) { selDokter.disabled = true; return; }
      ambil('/pasien/api/dokter?poli=' + encodeURIComponent(selPoli.value)).then(function (data) {
        data.forEach(function (d) {
          var o = document.createElement('option'); o.value = d.id; o.textContent = d.nama; selDokter.appendChild(o);
        });
        selDokter.disabled = false;
      });
    });

    selDokter.addEventListener('change', function () {
      listJadwal.innerHTML = '<p class="muted">Memuat jadwal...</p>';
      if (!selDokter.value) { listJadwal.innerHTML = '<p class="muted">Pilih dokter untuk melihat jadwal.</p>'; return; }
      ambil('/pasien/api/jadwal?dokter=' + encodeURIComponent(selDokter.value)).then(function (data) {
        if (!data.length) { listJadwal.innerHTML = '<p class="muted">Dokter ini belum punya jadwal mendatang.</p>'; return; }
        listJadwal.innerHTML = '';
        data.forEach(function (j) {
          var lb = document.createElement('label');
          lb.className = 'slot' + (j.sisa <= 0 ? ' full' : '');
          var inp = document.createElement('input');
          inp.type = 'radio'; inp.name = 'id_jadwal'; inp.value = j.id; inp.required = true; inp.disabled = j.sisa <= 0;
          lb.appendChild(inp);
          lb.appendChild(document.createTextNode(j.tampil));
          var sm = document.createElement('small');
          sm.textContent = j.jam + ' | ' + (j.sisa > 0 ? 'sisa ' + j.sisa + ' dari ' + j.kuota : 'penuh');
          lb.appendChild(sm);
          listJadwal.appendChild(lb);
        });
      });
    });
  }
})();

// Pemasang modul: cari elemen ber-atribut data-js="nama" lalu jalankan modul bernama itu.
// Contoh HTML: <section data-js="reveal" data-reveal="left"> ... </section>
const registry = {};
const globals = [];

export function register(name, init) {
  registry[name] = init;
}

export function registerGlobal(init) {
  globals.push(init);
}

// Satu modul yang error tidak boleh menghentikan modul lain. Jika ada yang error, class "js"
// dilepas supaya elemen yang disembunyikan CSS untuk animasi tampil kembali.
function aman(fn) {
  try { fn(); } catch (e) {
    console.error(e);
    document.documentElement.classList.remove('js');
  }
}

export function bootAll(root = document) {
  globals.forEach((init) => aman(() => init(root)));
  root.querySelectorAll('[data-js]').forEach((el) => {
    el.dataset.js.split(' ').forEach((name) => {
      if (registry[name]) aman(() => registry[name](el));
    });
  });
}

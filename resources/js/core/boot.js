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

export function bootAll(root = document) {
  globals.forEach((init) => init(root));
  root.querySelectorAll('[data-js]').forEach((el) => {
    el.dataset.js.split(' ').forEach((name) => {
      if (registry[name]) registry[name](el);
    });
  });
}

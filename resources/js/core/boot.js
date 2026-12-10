const registry = {};
const globals = [];

export function register(name, init) {
  registry[name] = init;
}

export function registerGlobal(init) {
  globals.push(init);
}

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

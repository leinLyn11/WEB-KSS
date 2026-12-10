// GSAP dari npm + plugin ScrollTrigger, dipakai bersama oleh semua modul animasi.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// jangan hitung ulang saat address bar HP naik-turun (penyebab halaman terasa loncat)
ScrollTrigger.config({ ignoreMobileResize: true });

// hitung ulang posisi pemicu scroll setelah font, ikon, gambar, dan peta selesai dimuat
window.addEventListener('load', () => ScrollTrigger.refresh());
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

// Animasi masuk saat di-scroll. Transisi CSS dimatikan selama GSAP berjalan supaya tidak bentrok.
// "vars" berisi keadaan AWAL (opacity, x, y) dan pengaturan (duration, ease, stagger).
// Keadaan akhir selalu normal (opacity 1, tanpa geser). Elemen sudah disembunyikan lewat CSS
// (.js [data-js=...]) sehingga memakai fromTo, bukan from.
export function masuk(targets, vars, trigger) {
  const els = gsap.utils.toArray(targets);
  if (!els.length) return null;
  els.forEach((e) => { e.style.transition = 'none'; });
  const { opacity = 0, x = 0, y = 0, ...atur } = vars;
  return gsap.fromTo(els, { opacity, x, y }, {
    opacity: 1, x: 0, y: 0,
    ...atur,
    clearProps: 'transform',
    scrollTrigger: { trigger: trigger || els[0], start: 'top 90%', once: true },
    onComplete: () => els.forEach((e) => { e.style.transition = ''; }),
  });
}

export { gsap, ScrollTrigger };

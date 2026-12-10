// GSAP dari npm + plugin ScrollTrigger, dipakai bersama oleh semua modul animasi.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// hitung ulang posisi pemicu scroll setelah font, ikon, gambar, dan peta selesai dimuat
window.addEventListener('load', () => ScrollTrigger.refresh());
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

// Animasi masuk saat di-scroll. Transisi CSS dimatikan selama GSAP berjalan supaya tidak bentrok.
export function masuk(targets, vars, trigger) {
  const els = gsap.utils.toArray(targets);
  if (!els.length) return null;
  els.forEach((e) => { e.style.transition = 'none'; });
  return gsap.from(els, {
    ...vars,
    clearProps: 'opacity,transform',
    immediateRender: true,
    scrollTrigger: { trigger: trigger || els[0], start: 'top 90%', once: true },
    onComplete: () => els.forEach((e) => { e.style.transition = ''; }),
  });
}

export { gsap, ScrollTrigger };

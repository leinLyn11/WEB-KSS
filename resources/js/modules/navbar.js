// Navbar home: tombol menu mobile dan bayangan saat halaman di-scroll.
// HTML: <header data-js="navbar"> ... [data-menu-btn] ... [data-menu-mobile]
import { gsap, ScrollTrigger } from '../core/gsap';

export default function navbar(header) {
  const btn = header.querySelector('[data-menu-btn]');
  const menu = header.querySelector('[data-menu-mobile]');

  if (btn && menu) {
    btn.addEventListener('click', () => {
      const buka = menu.classList.toggle('hidden') === false;
      menu.classList.toggle('flex', buka);
      if (buka) gsap.from(menu.children, { y: -8, opacity: 0, stagger: 0.05, duration: 0.3 });
    });
  }

  ScrollTrigger.create({
    start: 10,
    onUpdate: (s) => header.classList.toggle('shadow-soft', s.scroll() > 10),
  });
}

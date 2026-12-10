// Animasi masuk halaman pasien/dokter/admin/pemasok dan batang grafik. HTML: <main data-js="page-anim">
import { gsap } from '../core/gsap';

export default function pageAnim(main) {
  const items = main.querySelectorAll(':scope > .card, :scope > .cards > *, :scope > .grid2 > *, .auth > *, :scope > .page-head');
  gsap.from(items, { y: 18, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out', clearProps: 'all' });

  main.querySelectorAll('.track i').forEach((bar) => {
    gsap.from(bar, { width: 0, duration: 0.9, ease: 'power3.out', delay: 0.2 });
  });
}

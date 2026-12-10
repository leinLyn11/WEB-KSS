// Elemen muncul saat di-scroll. HTML: <div data-js="reveal" data-reveal="left|right"> (kosong = dari bawah)
import { masuk } from '../core/gsap';

export default function reveal(el) {
  const arah = el.dataset.reveal;
  masuk(el, {
    opacity: 0,
    x: arah === 'left' ? -60 : arah === 'right' ? 60 : 0,
    y: arah ? 0 : 40,
    duration: 0.9,
    ease: 'power3.out',
  });
}

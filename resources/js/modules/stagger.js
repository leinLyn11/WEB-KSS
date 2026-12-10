// Anak-anak elemen muncul bergantian saat di-scroll. HTML: <div data-js="stagger"> kartu... </div>
import { masuk } from '../core/gsap';

export default function stagger(wrap) {
  masuk(wrap.children, { opacity: 0, y: 40, duration: 0.7, stagger: 0.12, ease: 'power2.out' }, wrap);
}

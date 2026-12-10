// Animasi pembuka hero: teks ([data-hero-in]) naik bergantian, gambar ([data-hero-img]) masuk dari kanan.
// Elemen sudah disembunyikan lewat CSS, jadi memakai fromTo.
import { gsap } from '../core/gsap';

export default function hero(section) {
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo(section.querySelectorAll('[data-hero-in]'),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, clearProps: 'transform' })
    .fromTo(section.querySelectorAll('[data-hero-img]'),
      { x: 60, opacity: 0, scale: 0.96 },
      { x: 0, opacity: 1, scale: 1, duration: 1, clearProps: 'transform' }, '-=0.7');
}

// Animasi pembuka hero: teks ([data-hero-in]) naik bergantian, gambar ([data-hero-img]) masuk dari kanan.
import { gsap } from '../core/gsap';

export default function hero(section) {
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from(section.querySelectorAll('[data-hero-in]'), { y: 30, opacity: 0, duration: 0.8, stagger: 0.12 })
    .from(section.querySelectorAll('[data-hero-img]'), { x: 60, opacity: 0, scale: 0.96, duration: 1 }, '-=0.7');
}

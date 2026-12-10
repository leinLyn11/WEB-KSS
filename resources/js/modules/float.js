import { gsap } from '../core/gsap';

export default function float(el) {
  const durasi = Number(el.dataset.speed) || 3;
  gsap.to(el, { y: 14, duration: durasi, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}

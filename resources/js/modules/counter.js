import { gsap } from '../core/gsap';

export default function counter(el) {
  const target = Number(el.dataset.count) || 0;
  const obj = { v: 0 };
  gsap.to(obj, {
    v: target, duration: 1.6, ease: 'power2.out', delay: 0.5,
    onUpdate: () => { el.textContent = `${Math.round(obj.v).toLocaleString('id-ID')}+`; },
  });
}

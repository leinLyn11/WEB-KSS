import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.config({ ignoreMobileResize: true });

window.addEventListener('load', () => ScrollTrigger.refresh());
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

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

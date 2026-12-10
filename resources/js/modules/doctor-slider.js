import { gsap, masuk } from '../core/gsap';

const JEDA = 4;
const GAP = 24;

export default function doctorSlider(root) {
  const track = root.querySelector('[data-track]');
  if (!track || !track.children.length) return;

  let idx = 0;
  const langkah = () => track.children[0].offsetWidth + GAP;
  const maksIdx = () => Math.max(0, track.children.length - Math.floor(track.parentElement.offsetWidth / langkah()));

  function geser(d) {
    idx += d;
    if (idx > maksIdx()) idx = 0;
    if (idx < 0) idx = maksIdx();
    gsap.to(track, { x: -idx * langkah(), duration: 0.6, ease: 'power3.inOut' });
  }

  root.querySelector('[data-next]')?.addEventListener('click', () => geser(1));
  root.querySelector('[data-prev]')?.addEventListener('click', () => geser(-1));

  gsap.delayedCall(JEDA, function auto() { geser(1); gsap.delayedCall(JEDA, auto); });
  masuk(track.children, { opacity: 0, y: 40, stagger: 0.1, duration: 0.6 }, track);
}

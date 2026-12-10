// Pesan flash (.alert) turun dari atas saat halaman dibuka.
import { gsap } from '../core/gsap';

export default function flash(root) {
  const alerts = root.querySelectorAll('.alert');
  if (alerts.length) gsap.from(alerts, { y: -10, opacity: 0, duration: 0.4 });
}

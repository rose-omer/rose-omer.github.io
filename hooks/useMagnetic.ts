import { useEffect, useRef } from 'react';
import { pointerEffectsAllowed } from '../utils/motion';

// Fare öğeye yaklaşınca öğe fareye doğru hafifçe çekilir.
// reach: kenardan çekimin başladığı uzaklık (px). strength: merkeze göre kayma oranı.
export function useMagnetic<T extends HTMLElement>(reach = 60, strength = 0.2) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !pointerEffectsAllowed()) return;
    let frame = 0;
    let tx = 0;
    let ty = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Ölçü o anki kaymayı da içerir; merkez kaymasız konuma göre bulunur.
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2 - tx);
        const dy = e.clientY - (r.top + r.height / 2 - ty);
        const near = Math.abs(dx) < r.width / 2 + reach && Math.abs(dy) < r.height / 2 + reach;
        tx = near ? dx * strength : 0;
        ty = near ? dy * strength : 0;
        el.style.transform = near ? `translate(${tx}px, ${ty}px)` : '';
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
      el.style.transform = '';
    };
  }, [reach, strength]);

  return ref;
}

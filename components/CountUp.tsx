import React, { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { motionAllowed } from '../utils/motion';

interface CountUpProps {
  value: string;
  durationMs?: number;
}

// Sayı ekrana girince 0'dan hedefe sayar. Ekran okuyucu yalnız son değeri okur.
const CountUp: React.FC<CountUpProps> = ({ value, durationMs = 1200 }) => {
  const target = Number(value);
  const animate = Number.isFinite(target) && motionAllowed();
  const [ref, inView] = useInView<HTMLSpanElement>(0.6, animate);
  const [shown, setShown] = useState(animate ? 0 : target);

  useEffect(() => {
    if (!animate || !inView) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min((now - start) / durationMs, 1);
      setShown(Math.round(target * (1 - (1 - k) ** 3)));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, inView, target, durationMs]);

  if (!Number.isFinite(target)) return <>{value}</>;

  return (
    <>
      <span ref={ref} aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </>
  );
};

export default CountUp;

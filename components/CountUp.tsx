import React, { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { motionAllowed } from '../utils/motion';

interface CountUpProps {
  /** Hedef değer: "42", "1.200" (binlik nokta) ya da sayı olmayan metin */
  value: string;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

// "1.200" gibi Türkçe binlik yazımı da sayı olarak okur.
const parse = (v: string) => Number(/^\d{1,3}(\.\d{3})+$/.test(v) ? v.replace(/\./g, '') : v);
const fmt = (n: number) => n.toLocaleString('tr-TR');

// Sayı ekrana girince 0'dan hedefe sayar. Rakamlar sabit genişlikte; ekran okuyucu yalnız son değeri okur.
const CountUp: React.FC<CountUpProps> = ({ value, durationMs = 1200, prefix = '', suffix = '', className = '' }) => {
  const target = parse(value);
  const isNumber = Number.isFinite(target);
  const animate = isNumber && motionAllowed();
  const [ref, inView] = useInView<HTMLSpanElement>(0.6, animate);
  const [shown, setShown] = useState(animate ? 0 : target);

  useEffect(() => {
    if (!animate || !inView) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min((now - start) / durationMs, 1);
      setShown(Math.round(target * (1 - 2 ** (-10 * k))));
      if (k < 1) frame = requestAnimationFrame(tick);
      else setShown(target);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, inView, target, durationMs]);

  const full = `${prefix}${isNumber ? fmt(target) : value}${suffix}`;
  if (!isNumber) return <span className={className}>{full}</span>;

  return (
    <span className={`tabular-nums ${className}`}>
      <span ref={ref} aria-hidden="true">{prefix}{fmt(shown)}{suffix}</span>
      <span className="sr-only">{full}</span>
    </span>
  );
};

export default CountUp;

import React, { useRef } from 'react';
import { pointerEffectsAllowed } from '../utils/motion';

interface TiltCardProps {
  className?: string;
  children: React.ReactNode;
}

const MAX_DEG = 7;

// Kart fareye göre 3B eğilir; fare altında hafif bir parlama gezer.
const TiltCard: React.FC<TiltCardProps> = ({ className = '', children }) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !pointerEffectsAllowed()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 2 * MAX_DEG}deg) rotateY(${(x - 0.5) * 2 * MAX_DEG}deg)`;
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
    el.style.setProperty('--ga', '1');
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
    el.style.setProperty('--ga', '0');
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`relative ${className}`}
      style={{ transition: 'transform 200ms ease-out, border-color 300ms, box-shadow 300ms' }}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--ga, 0)',
          background: 'radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255, 255, 255, 0.12), transparent 55%)',
        }}
      />
    </div>
  );
};

export default TiltCard;

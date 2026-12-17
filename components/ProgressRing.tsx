import React, { useId } from 'react';
import { useInView } from '../hooks/useInView';
import { motionAllowed } from '../utils/motion';

interface Props {
  value: number;
  max: number;
  label: string;
  size?: number;
}

// İlerleme halkası: ince iz, mavi yay. Ekrana girince yay 0'dan değere çizilir.
const ProgressRing: React.FC<Props> = ({ value, max, label, size = 160 }) => {
  const motion = motionAllowed();
  const [ref, inView] = useInView<HTMLDivElement>(0.4, motion);
  const labelId = useId();

  const stroke = 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const oran = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;

  return (
    <div className="flex flex-col items-center text-center">
      <div
        ref={ref}
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${value} / ${max}`}
        className="relative aspect-square w-full"
        style={{ maxWidth: size }}
      >
        <svg viewBox={`0 0 ${size} ${size}`} className="block h-full w-full -rotate-90" aria-hidden="true">
          {/* İz: kıl çizgi */}
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E5E7EB" strokeWidth={2} />
          {/* Yay: 12 yönünden saat yönüne */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="#2563EB"
            strokeWidth={stroke}
            strokeDasharray={c}
            strokeDashoffset={inView ? c * (1 - oran) : c}
            style={motion ? { transition: 'stroke-dashoffset var(--dur-3) var(--ease-out)' } : undefined}
          />
        </svg>
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-mono text-[22px] font-medium tabular-nums tracking-[-0.02em] text-ink md:text-2xl"
        >
          {value}
          <span className="text-muted">/{max}</span>
        </span>
      </div>
      <p id={labelId} className="mt-4 max-w-[200px] text-[15px] leading-snug text-muted">
        {label}
      </p>
    </div>
  );
};

export default ProgressRing;

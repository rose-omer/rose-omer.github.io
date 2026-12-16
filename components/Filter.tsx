import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterProps {
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  /** Grubun ekran okuyucu adı, ör. "Projeleri süz" */
  label: string;
  className?: string;
}

interface Box { x: number; y: number; w: number; h: number }

// Süzgeç düğmeleri: seçili düğmenin arkasındaki beyaz zemin yeni seçime kayar.
const Filter: React.FC<FilterProps> = ({ options, value, onChange, label, className = '' }) => {
  const groupRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const measure = () => {
      const el = group.querySelector<HTMLElement>('[aria-pressed="true"]');
      setBox(el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : null);
    };
    measure();
    // Yazı tipi yüklenince ya da genişlik değişince yeniden ölç.
    const ro = new ResizeObserver(measure);
    ro.observe(group);
    return () => ro.disconnect();
  }, [value, options]);

  // İlk konumda kayma olmasın; geçiş ilk ölçümden sonra açılır.
  useEffect(() => {
    if (!box || ready) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [box, ready]);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={label}
      className={`relative grid grid-cols-2 gap-1 rounded-[10px] bg-gray-100 p-1 sm:inline-flex ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 rounded-[7px] bg-white shadow-tab ${
          ready ? 'transition-[transform,width,height] duration-300 ease-in-out' : ''
        }`}
        style={{
          transform: `translate(${box?.x ?? 0}px, ${box?.y ?? 0}px)`,
          width: box?.w ?? 0,
          height: box?.h ?? 0,
          opacity: box ? 1 : 0,
        }}
      />
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => !on && onChange(o.value)}
            className={`relative inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[7px] px-3.5 text-[15px] font-medium leading-none transition-[color,transform] duration-150 ease-in-out active:scale-[.98] motion-reduce:active:scale-100 [@media(min-width:640px)_and_(pointer:fine)]:min-h-9 ${
              on ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {o.label}
            {o.count !== undefined && <span className="font-mono text-[13px] tabular-nums text-muted">{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default Filter;

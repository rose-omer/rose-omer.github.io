import { useEffect, useRef, useState } from 'react';

// Öğe bir kez ekrana girince true döner ve öyle kalır.
// enabled false ise gözlem yapılmaz, sonuç hemen true olur.
export function useInView<T extends HTMLElement>(threshold = 0.2, enabled = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(!enabled);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, enabled]);

  return [ref, inView] as const;
}

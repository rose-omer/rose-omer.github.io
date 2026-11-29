import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Menünün alt kenarında, sayfanın ne kadarının okunduğunu gösteren ince çizgi.
const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // Sayfa yüksekliği sonradan değişebilir (görsel yüklenince, filtre değişince).
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <div
      className="pointer-events-none absolute left-0 bottom-0 h-0.5 w-full origin-left bg-gradient-to-r from-primary to-accent"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
};

export default ScrollProgress;

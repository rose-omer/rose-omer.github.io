import React, { useEffect, useRef, useState } from 'react';
import { pointerEffectsAllowed } from '../utils/motion';

interface Particle {
  x: number;
  y: number;
  born: number;
  color: string;
}

const LIFE_MS = 600;
const RADIUS = 3.5;
const MIN_GAP = 6; // px: daha kısa harekette yeni parçacık yok.
const MAX_PARTICLES = 60;
const COLORS = ['#6366f1', '#38bdf8']; // primary, accent

// Fareyi küçük, sönen parçacıklar izler. Tek tuval; parçacık yokken çizim durur.
const CursorTrail: React.FC = () => {
  const [enabled] = useState(pointerEffectsAllowed);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!enabled || !canvas || !ctx) return;
    const particles: Particle[] = [];
    let frame = 0;
    let lastX = -100;
    let lastY = -100;
    let count = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const age = (now - p.born) / LIFE_MS;
        if (age >= 1) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 0.7 * (1 - age);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, RADIUS * (1 - age), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame = particles.length ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < MIN_GAP) return;
      lastX = e.clientX;
      lastY = e.clientY;
      particles.push({ x: e.clientX, y: e.clientY, born: performance.now(), color: COLORS[count++ % COLORS.length] });
      if (particles.length > MAX_PARTICLES) particles.shift();
      if (!frame) frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55] w-screen h-screen" />;
};

export default CursorTrail;

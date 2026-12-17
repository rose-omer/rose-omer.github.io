import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { motionAllowed } from '../utils/motion';

// Genel akış: yalnız beceri setinin olguları; hiçbir ürünün arayüzü değil.
const STAGES = [
  { label: 'RTSP', name: 'Kamera', text: 'Sahadan canlı video akışı gelir.' },
  { label: 'YOLO', name: 'Algılama', text: 'Her karede nesne bulunur, puanlanır.' },
  { label: 'izleme · okuma', name: 'Takip · OCR', text: 'Nesne kareler boyunca izlenir, yazısı okunur.' },
  { label: 'FastAPI · PostgreSQL', name: 'API', text: 'Sonuç kaydedilir ve servis edilir.' },
  { label: 'React', name: 'Panel', text: 'Sonuç ekranda canlı izlenir.' },
];

const STEP = 1600; // bir aşamanın süresi (ms)
const CYCLE = STEP * STAGES.length;
const DWELL = 0.3; // paket her durakta adımın %30'u kadar bekler
const HOLD_AT = STEP * 0.2; // durdurulunca paketin durduğu an (bekleme içinde)
// Paket ve iki iz noktası: gecikme (ms), opaklık, boyut (px)
const DOTS = [
  { lag: 0, alpha: 1, size: 8 },
  { lag: 90, alpha: 0.45, size: 6 },
  { lag: 180, alpha: 0.2, size: 6 },
];

type Point = { x: number; y: number };

const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);

// Paketleri t anındaki yerine koyar: yalnız transform ve opacity yazılır.
function placeDots(t: number, pts: Point[], dots: (HTMLSpanElement | null)[]) {
  if (pts.length < STAGES.length) return;
  DOTS.forEach((d, j) => {
    const el = dots[j];
    if (!el) return;
    const tm = (((t - d.lag) % CYCLE) + CYCLE) % CYCLE;
    const seg = Math.floor(tm / STEP);
    const k = (tm % STEP) / STEP;
    let p: Point;
    let o = 1;
    if (seg >= STAGES.length - 1) {
      // Son durak: paket söner
      p = pts[pts.length - 1];
      o = Math.max(0, 1 - k * 2);
    } else {
      const m = easeInOut(Math.min(Math.max((k - DWELL) / (1 - DWELL), 0), 1));
      const a = pts[seg];
      const b = pts[seg + 1];
      p = { x: a.x + (b.x - a.x) * m, y: a.y + (b.y - a.y) * m };
      if (seg === 0) o = Math.min(1, k / 0.12); // ilk durakta belirir
    }
    const h = d.size / 2;
    el.style.transform = `translate3d(${p.x - h}px, ${p.y - h}px, 0)`;
    el.style.opacity = String(o * d.alpha);
  });
}

// Soyut kare: gri iki şekil; algılamada ince mavi kutu çizilir.
const DetectFrame: React.FC<{ on: boolean }> = ({ on }) => {
  const side = (axis: 'x' | 'y', origin: string, delay: number): React.CSSProperties => ({
    transformOrigin: origin,
    transform: on ? 'none' : axis === 'x' ? 'scaleX(0)' : 'scaleY(0)',
    transition: on ? `transform 240ms var(--ease-out) ${delay}ms` : 'transform 0s 200ms',
  });
  return (
    <span
      aria-hidden="true"
      className="relative block aspect-[16/10] w-full max-w-[240px] overflow-hidden rounded-md border border-line bg-wash"
    >
      <span className="absolute left-[14%] top-[40%] h-[34%] w-[38%] rounded-[3px] bg-line-strong" />
      <span className="absolute right-[14%] top-[22%] aspect-square h-[30%] rounded-full bg-line" />
      <span
        className="absolute left-[10%] top-[33%] h-[48%] w-[46%]"
        style={{
          opacity: on ? 1 : 0,
          transition: on ? 'none' : 'opacity 200ms var(--ease-in-out)',
        }}
      >
        <span className="absolute left-0 top-0 h-[1.5px] w-full bg-brand" style={side('x', 'left', 0)} />
        <span className="absolute right-0 top-0 h-full w-[1.5px] bg-brand" style={side('y', 'top', 120)} />
        <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-brand" style={side('x', 'right', 240)} />
        <span className="absolute bottom-0 left-0 h-full w-[1.5px] bg-brand" style={side('y', 'bottom', 360)} />
        <span
          className="absolute -top-px left-0 -translate-y-full whitespace-nowrap rounded-t-[3px] bg-brand px-1 py-px font-mono text-[10px] leading-tight text-white"
          style={{
            opacity: on ? 1 : 0,
            transition: on ? 'opacity 240ms var(--ease-out) 520ms' : 'none',
          }}
        >
          nesne 0.94
        </span>
      </span>
    </span>
  );
};

// Kameradan panele akış şeması: etkin aşama sırayla döner, veri noktaları yol boyunca akar.
const PipelineDiagram: React.FC = () => {
  const uid = useId();
  const motion = motionAllowed();
  const rootRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const portRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const points = useRef<Point[]>([]);
  const time = useRef(0);
  const lastIdx = useRef(0);

  const [cycleIdx, setCycleIdx] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [pageShown, setPageShown] = useState(() => !document.hidden);

  const held = hovered ?? focused;
  // Azaltılmış harekette döngü yok; yalnız üzerine gelinen aşama vurgulanır.
  const active = held ?? (motion ? cycleIdx : null);
  const running = motion && visible && pageShown && held === null;
  const boxOn = !motion || (active ?? 0) >= 1;

  // Durakların merkezini ölç; boyut değişince yeniden ölç.
  useLayoutEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const measure = () => {
      const r = rail.getBoundingClientRect();
      points.current = portRefs.current.map((el) => {
        const b = el ? el.getBoundingClientRect() : r;
        return { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2 };
      });
      if (motion) placeDots(time.current, points.current, dotRefs.current);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rail);
    return () => ro.disconnect();
  }, [motion]);

  // Ekranda ve sekme açıkken çalış.
  useEffect(() => {
    if (!motion) return;
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const onVis = () => setPageShown(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [motion]);

  // Tek rAF döngüsü: zamanı ilerletir, noktaları taşır, aşama değişince durumu yazar.
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      time.current = (time.current + Math.min(Math.max(now - last, 0), 64)) % CYCLE;
      last = now;
      placeDots(time.current, points.current, dotRefs.current);
      const idx = Math.floor(time.current / STEP);
      if (idx !== lastIdx.current) {
        lastIdx.current = idx;
        setCycleIdx(idx);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  // Aşamaya gelinince döngü durur, paket o durağa geçer; bırakınca oradan sürer.
  const hold = (i: number) => {
    if (!motion) return;
    time.current = i * STEP + HOLD_AT;
    lastIdx.current = i;
    setCycleIdx(i);
    placeDots(time.current, points.current, dotRefs.current);
  };

  return (
    <figure ref={rootRef}>
      <ol className="sr-only">
        {STAGES.map((s) => (
          <li key={s.name}>
            {s.name} ({s.label}): {s.text}
          </li>
        ))}
      </ol>

      <div className="rounded-2xl border border-line bg-wash p-3 sm:p-5 lg:p-6">
        <div ref={railRef} className="relative grid grid-cols-1 gap-3 lg:grid-cols-5 lg:gap-0">
          {STAGES.map((s, i) => {
            const on = active === i;
            return (
              <div
                key={s.name}
                className="relative grid grid-cols-[24px_minmax(0,1fr)] items-start gap-x-3 lg:flex lg:flex-col lg:px-1.5"
              >
                {/* Durak: etkinken mavi dolar */}
                <span
                  ref={(el) => {
                    portRefs.current[i] = el;
                  }}
                  aria-hidden="true"
                  className="relative z-[1] mt-[13px] flex h-6 w-6 items-center justify-center lg:mx-auto lg:mt-0"
                >
                  <span className="h-3 w-3 rounded-full border-[1.5px] border-line-strong bg-white" />
                  <span
                    className="absolute h-3 w-3 rounded-full bg-brand transition-transform duration-300 ease-out"
                    style={{ transform: on ? 'scale(1)' : 'scale(0)' }}
                  />
                </span>
                {/* Sonraki durağa kıl çizgi: telefonda dikey, masaüstünde yatay */}
                {i < STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[11.5px] top-[25px] h-[calc(100%+12px)] w-px bg-line-strong lg:left-1/2 lg:top-[11.5px] lg:h-px lg:w-full"
                  />
                )}
                <button
                  type="button"
                  aria-labelledby={`${uid}-n${i} ${uid}-l${i}`}
                  aria-describedby={`${uid}-d${i}`}
                  onPointerEnter={() => {
                    setHovered(i);
                    hold(i);
                  }}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => {
                    setFocused(i);
                    hold(i);
                  }}
                  onBlur={() => setFocused(null)}
                  className="relative flex min-h-[44px] w-full flex-col rounded-xl border border-line bg-white p-4 text-left lg:mt-4 lg:flex-1 xl:p-5"
                >
                  {/* Etkin vurgu: yalnız opaklıkla gelir */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px rounded-xl border border-brand bg-brand-tint transition-opacity duration-300 ease-in-out"
                    style={{ opacity: on ? 1 : 0 }}
                  />
                  <span id={`${uid}-l${i}`} className="relative font-mono text-[13px] leading-snug text-muted">
                    {s.label}
                  </span>
                  <span
                    id={`${uid}-n${i}`}
                    className="relative mt-1 text-lg font-semibold leading-snug tracking-[-0.01em] text-ink"
                  >
                    {s.name}
                  </span>
                  <span id={`${uid}-d${i}`} className="relative mt-1.5 text-base leading-normal text-muted">
                    {s.text}
                  </span>
                  {i === 1 && (
                    <span className="relative mt-4 block w-full lg:mt-auto lg:pt-4">
                      <DetectFrame on={boxOn} />
                    </span>
                  )}
                </button>
              </div>
            );
          })}

          {/* Akan veri noktaları (azaltılmış harekette yok) */}
          {motion &&
            DOTS.map((d, j) => (
              <span
                key={j}
                ref={(el) => {
                  dotRefs.current[j] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-[2] rounded-full bg-brand will-change-transform"
                style={{ width: d.size, height: d.size, opacity: 0 }}
              />
            ))}
        </div>
      </div>

      <figcaption className="mt-4 text-muted">
        Temsilî çizim: sahada çalışan görüntü işleme sistemlerinin genel akışı.
      </figcaption>
    </figure>
  );
};

export default PipelineDiagram;

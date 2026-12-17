import React, { useEffect, useRef, useState } from 'react';
import { Project } from '../types';
import PipelineDiagram from './PipelineDiagram';

interface ProjectCoverProps {
  project: Project;
  className?: string;
  imgClassName?: string;
  // Kart (üstte `group`) üzerine gelince ekran görüntüsü yukarı kayar.
  panOnHover?: boolean;
  // Beyaz çerçeve (kıl çizgi, 12px köşe). Varsayılan açık.
  framed?: boolean;
}

// Proje kimliğinden sabit bir sayı: her proje kendi çizimini alır.
const seedOf = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

// Sabit tohumlu rastgele sayı üreteci (her çizimde aynı sonuç).
const rng = (seed: number) => {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

// Görsel yokken: proje başına farklı, sade bir SVG kompozisyon ve baş harf. Renk geçişi yok.
const Fallback: React.FC<{ project: Project }> = ({ project }) => {
  const seed = seedOf(project.id);
  const r = rng(seed);
  const kind = seed % 4;
  const initial = project.title.trim().charAt(0).toLocaleUpperCase('tr-TR');
  const W = 600;
  const H = 300;
  const shapes: React.ReactNode[] = [];

  if (kind === 0) {
    // Nokta ızgarası, birkaçı vurgulu
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 15; x++) {
        const on = r() > 0.88;
        shapes.push(
          <circle key={`${x}-${y}`} cx={300 + x * 20} cy={40 + y * 36} r={on ? 4 : 2.5} fill={on ? '#2563EB' : '#D1D5DB'} />,
        );
      }
  } else if (kind === 1) {
    // İç içe yaylar
    const cx = 420 + r() * 80;
    const cy = 150 + r() * 60;
    for (let i = 0; i < 6; i++)
      shapes.push(
        <circle key={i} cx={cx} cy={cy} r={34 + i * 26} fill="none" stroke={i === 2 ? '#2563EB' : '#D1D5DB'} strokeWidth={i === 2 ? 2 : 1.25} />,
      );
  } else if (kind === 2) {
    // Yatay çubuklar: basit bir grafik
    for (let i = 0; i < 8; i++) {
      const w = 60 + r() * 200;
      shapes.push(<rect key={i} x={300} y={44 + i * 28} width={w} height={14} rx={3} fill={i === 3 ? '#2563EB' : '#E5E7EB'} />);
    }
  } else {
    // Bloklar: arayüz taslağı
    shapes.push(<rect key="a" x={300} y={40} width={250} height={28} rx={6} fill="#E5E7EB" />);
    for (let i = 0; i < 3; i++) {
      const h = 70 + r() * 90;
      shapes.push(<rect key={`c${i}`} x={300 + i * 86} y={84} width={78} height={h} rx={6} fill={i === 1 ? '#EFF6FF' : '#fff'} stroke={i === 1 ? '#2563EB' : '#D1D5DB'} />);
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <rect width={W} height={H} fill="#F9FAFB" />
      {shapes}
      <text x={56} y={206} fontFamily='"Geist Sans", system-ui, sans-serif' fontSize={150} fontWeight={600} letterSpacing={-6} fill="#111827">
        {initial}
      </text>
      <path d="M60 236h120" stroke="#2563EB" strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
};

// Proje görseli: beyaz çerçeve içinde ekran görüntüsü; görsel yoksa akış şeması ya da sade çizim.
const ProjectCover: React.FC<ProjectCoverProps> = ({ project, className = '', imgClassName = '', panOnHover = false, framed = true }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(project.imageUrl) && !failed;

  // Kayma mesafesi: görselin kutudan taşan yüksekliği. Uzun görselde süre de uzar.
  useEffect(() => {
    const box = boxRef.current;
    const img = imgRef.current;
    if (!panOnHover || !box || !img) return;
    const measure = () => {
      const pan = Math.max(0, img.offsetHeight - box.clientHeight);
      box.style.setProperty('--pan', `${pan}px`);
      box.style.setProperty('--pan-ms', `${Math.min(5000, Math.max(700, pan * 8))}ms`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    ro.observe(img);
    return () => ro.disconnect();
  }, [panOnHover, hasImage]);

  const panClass = panOnHover
    ? 'h-auto min-h-full origin-top transition-transform ease-in-out motion-safe:group-hover:-translate-y-[var(--pan)]'
    : 'h-full';

  // Çerçeve: dış kap gölgeyi taşır (opaklıkla belirir), iç kap kırpar.
  const frame = framed
    ? 'transition-transform duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:-translate-y-0.5 before:pointer-events-none before:absolute before:inset-0 before:rounded-[12px] before:shadow-raise before:opacity-0 before:transition-opacity before:duration-300 before:ease-out before:content-[""] [@media(hover:hover)]:group-hover:before:opacity-100'
    : '';
  const inner = framed
    ? 'rounded-[12px] border border-line bg-wash transition-colors duration-300 ease-in-out group-hover:border-line-strong'
    : 'bg-wash';

  return (
    <div className={`relative ${frame} ${className}`}>
      <div ref={boxRef} className={`absolute inset-0 overflow-hidden ${inner}`}>
        {hasImage ? (
          <img
            ref={imgRef}
            src={project.imageUrl}
            alt={`${project.title} ekran görüntüsü`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className={`block w-full object-cover object-top ${panClass} ${imgClassName}`}
            style={panOnHover ? { transitionDuration: 'var(--pan-ms, 700ms)' } : undefined}
          />
        ) : project.diagram ? (
          <PipelineDiagram variant={project.diagram} compact label={project.title} />
        ) : (
          <Fallback project={project} />
        )}
      </div>
    </div>
  );
};

export default ProjectCover;

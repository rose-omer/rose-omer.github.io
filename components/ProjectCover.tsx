import React, { useEffect, useRef } from 'react';
import { Eye } from 'lucide-react';
import { Project } from '../types';

interface ProjectCoverProps {
  project: Project;
  className?: string;
  imgClassName?: string;
  // Kart (üstte `group`) üzerine gelince ekran görüntüsü yukarı kayar.
  panOnHover?: boolean;
}

// Proje görseli; görsel yoksa başlıklı, sade bir kapak çizer.
const ProjectCover: React.FC<ProjectCoverProps> = ({ project, className = '', imgClassName = '', panOnHover = false }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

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
  }, [panOnHover]);

  if (project.imageUrl) {
    const panClass = panOnHover
      ? 'h-auto min-h-full origin-top transition-transform ease-in-out motion-safe:group-hover:-translate-y-[var(--pan)] motion-safe:group-hover:scale-[1.03]'
      : 'h-full';
    return (
      <div ref={boxRef} className={`overflow-hidden bg-slate-950 ${className}`}>
        <img
          ref={imgRef}
          src={project.imageUrl}
          alt={`${project.title} ekran görüntüsü`}
          loading="lazy"
          className={`w-full object-cover object-top ${panClass} ${imgClassName}`}
          style={panOnHover ? { transitionDuration: 'var(--pan-ms, 700ms)' } : undefined}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 ${className}`}
    >
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:32px_32px]" aria-hidden="true"></div>
      <div className="relative w-16 h-16 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center">
        <Eye className="text-accent" size={32} aria-hidden="true" />
      </div>
      <span className="relative text-slate-200 font-semibold tracking-tight">{project.title}</span>
    </div>
  );
};

export default ProjectCover;

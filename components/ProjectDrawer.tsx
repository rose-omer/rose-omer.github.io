import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, X } from 'lucide-react';
import { Project } from '../types';
import { motionAllowed } from '../utils/motion';
import ProjectCover from './ProjectCover';

interface ProjectDrawerProps {
  /** Gösterilecek proje; null ise panel kapanır */
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Sağdan kayan proje paneli: odak içeride kalır, Esc kapatır, odak açan öğeye döner.
const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ project, onClose }) => {
  // Kapanış animasyonu bitene kadar son proje ekranda kalır.
  const [current, setCurrent] = useState<Project | null>(project);
  const [state, setState] = useState<'closed' | 'open' | 'closing'>('closed');
  if (project && project !== current) setCurrent(project);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();
  const descId = useId();
  const isOpen = project !== null;

  // Açılış: kaydırma kilidi, arka plan etkisiz, odak kapatma düğmesine.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const root = document.getElementById('root');
    document.documentElement.classList.add('scroll-lock');
    root?.setAttribute('inert', '');
    void panelRef.current?.offsetWidth; // kapalı hâli çizdir, sonra geçişi başlat
    setState('open');
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll(FOCUSABLE)) as HTMLElement[];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = panelRef.current.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('scroll-lock');
      root?.removeAttribute('inert');
      if (previous && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [isOpen]);

  // Kapanış: kısa çıkış animasyonu, sonra panel kaldırılır.
  useEffect(() => {
    if (isOpen || !current) return;
    setState('closing');
    const t = window.setTimeout(() => {
      setCurrent(null);
      setState('closed');
    }, motionAllowed() ? 220 : 0);
    return () => window.clearTimeout(t);
  }, [isOpen, current]);

  if (!current) return null;

  const actions = [
    current.githubUrl && { href: current.githubUrl, label: 'GitHub', icon: ArrowUpRight, nudge: 'nudge-ur' },
    current.liveUrl && { href: current.liveUrl, label: 'Canlı demo', icon: ArrowUpRight, nudge: 'nudge-ur' },
    current.downloadUrl && { href: current.downloadUrl, label: 'İndir', icon: Download, nudge: 'nudge-d' },
  ].filter(Boolean) as { href: string; label: string; icon: typeof ArrowUpRight; nudge: string }[];

  const paragraphs = current.fullDescription.split(/\n+/).filter(Boolean);

  return createPortal(
    <div className="drawer fixed inset-0 z-[100]" data-state={state}>
      <div className="drawer-backdrop absolute inset-0 bg-ink/35" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="drawer-panel absolute inset-y-0 right-0 w-full max-w-[520px] overflow-y-auto overscroll-contain border-l border-line bg-white px-5 pb-10 pt-3 shadow-drawer sm:px-8 sm:pt-5"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="pt-2 text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-[28px]">
            {current.title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Paneli kapat"
            className="-mr-2.5 inline-grid h-11 w-11 flex-none place-items-center rounded-lg text-muted transition-colors duration-150 ease-in-out hover:bg-gray-100 hover:text-ink active:scale-[.98]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-1.5 font-mono text-[13px] uppercase tracking-[0.02em] text-muted">{current.category}</p>
        {current.org && <p className="mt-1 text-[15px] text-muted">{current.org}</p>}
        {/* Görsel yerine küçük akış şeması (İyex işleri) */}
        {current.diagram && <ProjectCover project={current} className="mt-6 h-[164px] sm:h-[180px]" />}
        <p id={descId} className="mt-5 text-[17px] text-ink">
          {current.shortDescription}
        </p>
        <div className="mt-4 space-y-3 text-muted">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div>
          <h3 className="mt-7 text-sm font-semibold text-muted">Kullanılan teknolojiler</h3>
          <ul className="tag-list mt-2.5">
            {current.technologies.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
          {actions.map(({ href, label, icon: Icon, nudge }, i) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}
            >
              {label}
              <Icon size={16} className={nudge} aria-hidden="true" />
              <span className="sr-only"> (yeni sekmede açılır)</span>
            </a>
          ))}
          <Link to={`/project/${current.id}`} onClick={onClose} className="link-arrow ml-auto max-sm:ml-0">
            Detay sayfası
            <ArrowRight size={16} className="nudge-r" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default ProjectDrawer;

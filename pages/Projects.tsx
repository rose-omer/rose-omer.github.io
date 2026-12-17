import React, { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '../data';
import { Project } from '../types';
import ProjectCover from '../components/ProjectCover';
import ProjectDrawer from '../components/ProjectDrawer';
import Filter from '../components/Filter';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { motionAllowed } from '../utils/motion';

const ALL = 'all';
const projects = portfolioData.projects;
// İlk dört proje büyük, kalanlar satır listesinde.
const FEATURED = new Set(projects.slice(0, 4).map((p) => p.id));
const filterOptions = [
  { value: ALL, label: 'Tümü', count: projects.length },
  ...Array.from(new Set(projects.map((p) => p.category))).map((c) => ({
    value: c,
    label: c,
    count: projects.filter((p) => p.category === c).length,
  })),
];

// Süzgeç geçişi (View Transitions): kalan öğe yerine kayar, yeni gelen belirir, giden söner.
const vtStyle = `
@keyframes pj-vt-in{from{opacity:0;transform:translateY(10px)}}
@keyframes pj-vt-out{to{opacity:0}}
::view-transition-group(*){animation-duration:300ms;animation-timing-function:var(--ease-in-out)}
::view-transition-old(root),::view-transition-new(root){animation-duration:150ms}
::view-transition-new(*):only-child{animation:pj-vt-in 300ms var(--ease-out) 60ms both}
::view-transition-old(*):only-child{animation:pj-vt-out 150ms var(--ease-in) both}
`;

type StartVT = (cb: () => void) => { finished: Promise<void> };

// İlk yüklemede öğeler sırayla belirir; süzgeçten sonra doğrudan görünür.
const Item: React.FC<{ reveal: boolean; index: number; className?: string; children: React.ReactNode }> = ({
  reveal,
  index,
  className = '',
  children,
}) =>
  reveal ? (
    <Reveal as="li" index={index} className={className}>
      {children}
    </Reveal>
  ) : (
    <li className={className}>{children}</li>
  );

const newTab = <span className="sr-only"> (yeni sekmede açılır)</span>;

const Projects: React.FC = () => {
  const [active, setActive] = useState(ALL);
  const [touched, setTouched] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);

  const visible = active === ALL ? projects : projects.filter((p) => p.category === active);
  const featured = visible.filter((p) => FEATURED.has(p.id));
  const rest = visible.filter((p) => !FEATURED.has(p.id));

  // Geçişte izlenen öğeler: proje kimliği → DOM öğesi
  const els = useRef(new Map<string, HTMLElement>());
  const oldRects = useRef(new Map<string, DOMRect>());
  const track = (id: string) => (el: HTMLElement | null) => {
    if (el) els.current.set(id, el);
    else els.current.delete(id);
  };
  const nameAll = (on: boolean) =>
    els.current.forEach((el, id) => {
      el.style.viewTransitionName = on ? `pj-${id}` : '';
    });

  const choose = (value: string) => {
    if (value === active) return;
    const apply = () => {
      setTouched(true);
      setActive(value);
    };
    if (!motionAllowed()) return apply();

    const start = (document as Document & { startViewTransition?: StartVT }).startViewTransition;
    if (start) {
      nameAll(true);
      const t = start.call(document, () => {
        flushSync(apply);
        nameAll(true);
      });
      t.finished.finally(() => nameAll(false));
      return;
    }
    // Yedek: FLIP
    oldRects.current.clear();
    els.current.forEach((el, id) => oldRects.current.set(id, el.getBoundingClientRect()));
    apply();
  };

  useLayoutEffect(() => {
    if (oldRects.current.size === 0) return;
    els.current.forEach((el, id) => {
      const old = oldRects.current.get(id);
      if (!old) {
        el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], {
          duration: 300,
          delay: 60,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'backwards',
        });
        return;
      }
      const now = el.getBoundingClientRect();
      const dx = old.left - now.left;
      const dy = old.top - now.top;
      if (dx || dy) {
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], {
          duration: 300,
          easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
        });
      }
    });
    oldRects.current.clear();
  }, [active]);

  const reveal = !touched;

  return (
    <>
      <style>{vtStyle}</style>
      <Section
        headingLevel={1}
        title="Projeler"
        lead="Görüntü işleme, makine öğrenmesi ve web üzerine geliştirdiğim projeler. İyex işleri kapalı kaynak; diğerlerinin kodu GitHub'da açık."
        actions={<Filter options={filterOptions} value={active} onChange={choose} label="Projeleri kategoriye göre süz" />}
        className="pt-12 md:pt-20"
      >
        <p className="sr-only" role="status" aria-live="polite">
          {touched ? `${visible.length} proje gösteriliyor` : ''}
        </p>

        {/* Öğeler kaydırma çapası olmasın; yoksa süzgeç değişince sayfa kayar. */}
        <div className="[overflow-anchor:none]">
          {featured.length > 0 && (
            <ul className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 md:gap-y-12">
              {featured.map((p, i) => (
                <Item key={p.id} reveal={reveal} index={i}>
                  <article ref={track(p.id)} className="group group-nudge relative">
                    <ProjectCover project={p} className="aspect-[2/1] md:aspect-auto md:h-[236px]" panOnHover />
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.015em]">
                        {/* Başlık düğmesi bütün kartı kaplar; bağlantılar üstte kalır. */}
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => setOpen(p)}
                          className="text-left after:absolute after:inset-0 after:rounded-[14px] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-8 focus-visible:after:outline-brand"
                        >
                          {p.title}
                        </button>
                      </h2>
                      {/* İş yeri: yalnız şirket adı (ör. "İyex Teknoloji") */}
                      {p.org && (
                        <span className="ml-auto whitespace-nowrap text-sm font-medium text-muted">
                          {p.org.split(' · ')[0]}
                        </span>
                      )}
                      <ArrowRight size={18} aria-hidden="true" className="nudge-r text-soft group-hover:text-brand" />
                    </div>
                    <p className="mt-1.5 max-w-[520px] text-muted">{p.shortDescription}</p>
                    <ul className="tag-list mt-3.5" aria-label="Teknolojiler">
                      {p.technologies.slice(0, 5).map((t) => (
                        <li key={t} className="tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="relative z-10 mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                          Canlı demo
                          <ArrowUpRight size={15} className="nudge-ur" aria-hidden="true" />
                          {newTab}
                        </a>
                      )}
                      {p.githubUrl && (
                        <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                          GitHub
                          <ArrowUpRight size={15} className="nudge-ur" aria-hidden="true" />
                          {newTab}
                        </a>
                      )}
                      {p.downloadUrl && (
                        <a href={p.downloadUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                          İndir
                          <Download size={15} className="nudge-d" aria-hidden="true" />
                          {newTab}
                        </a>
                      )}
                      <Link to={`/project/${p.id}`} className="link-arrow ml-1 px-1 text-[15px]">
                        Detay<span className="sr-only">: {p.title}</span>
                        <ArrowRight size={15} className="nudge-r" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Item>
              ))}
            </ul>
          )}

          {rest.length > 0 && (
            <div className={featured.length > 0 ? 'mt-14 md:mt-[72px]' : ''}>
              <h2 className="mb-3 text-xl font-semibold tracking-[-0.01em]">
                {featured.length > 0 ? 'Diğer projeler' : 'Projeler'}
              </h2>
              <ul className="border-t border-ink lg:grid lg:grid-cols-[210px_minmax(0,1fr)_auto_24px] lg:gap-x-7">
                {rest.map((p, i) => (
                  <Item key={p.id} reveal={reveal} index={i} className="border-b border-line lg:col-span-full lg:grid lg:grid-cols-subgrid">
                    <button
                      ref={track(p.id)}
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setOpen(p)}
                      className="group group-nudge grid w-full grid-cols-[minmax(0,1fr)_24px] items-center gap-x-4 gap-y-1 py-4 text-left transition-colors duration-150 ease-in-out hover:bg-wash focus-visible:outline-offset-2 lg:col-span-full lg:grid-cols-subgrid lg:gap-y-0 lg:py-[18px]"
                    >
                      <span className="text-[17px] font-semibold">{p.title}</span>
                      <span className="text-muted max-lg:col-start-1 max-lg:row-start-2">{p.shortDescription}</span>
                      <span className="text-sm text-muted max-lg:col-start-1 max-lg:row-start-3 lg:whitespace-nowrap">
                        {p.technologies.slice(0, 4).join(' · ')}
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="nudge-r text-soft group-hover:text-brand max-lg:col-start-2 max-lg:row-span-3 max-lg:row-start-1"
                      />
                    </button>
                  </Item>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      <ProjectDrawer project={open} onClose={() => setOpen(null)} />
    </>
  );
};

export default Projects;

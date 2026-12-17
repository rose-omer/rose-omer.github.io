import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Github } from 'lucide-react';
import { portfolioData } from '../data';

const navLinks = [
  { name: 'Ana Sayfa', path: '/' },
  { name: 'Hakkımda', path: '/about' },
  { name: 'Projeler', path: '/projects' },
  { name: 'Dersler', path: '/dersler' },
  { name: 'İletişim', path: '/contact' },
];

const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [raised, setRaised] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);

  // Proje detayı da "Projeler" altında sayılır.
  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname === path || (path === '/projects' && pathname.startsWith('/project/'));

  // 8px kaydırınca alt çizgi ve hafif gölge. Değer değişmezse React yeniden çizmez.
  useEffect(() => {
    const update = () => setRaised(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Okuma çubuğu: kaydırma oranı scaleX ile. Kare başına bir güncelleme, yeniden çizim yok.
  const progRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const bar = progRef.current;
    if (!bar) return;
    // Sayfa değişince sıfırdan başlar.
    bar.style.transform = 'scaleX(0)';
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // İçerik boyu değişince (açılan bölüm, yüklenen görsel) oran yeniden hesaplanır.
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
    };
  }, [pathname]);

  // Etkin bağlantının altındaki çizgi: 100px taban, scaleX ile genişlik.
  const placed = useRef(false);
  useLayoutEffect(() => {
    const wrap = deskRef.current;
    const ind = indRef.current;
    if (!wrap || !ind) return;
    const place = () => {
      const a = wrap.querySelector<HTMLElement>('[aria-current="page"]');
      if (!a || !a.offsetWidth) {
        ind.style.opacity = '0';
        placed.current = false;
        return;
      }
      const tf = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth / 100})`;
      if (!placed.current) {
        // İlk konuma geçişsiz otur.
        ind.style.transition = 'none';
        ind.style.transform = tf;
        void ind.offsetWidth;
        ind.style.transition = '';
        placed.current = true;
      } else {
        ind.style.transform = tf;
      }
      ind.style.opacity = '1';
    };
    place();
    const ro = new ResizeObserver(() => {
      placed.current = false;
      place();
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [pathname]);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) menuBtnRef.current?.focus();
  }, []);

  // Sayfa değişince menü kapanır.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Menü açıkken: Esc kapatır, dışarı tıklama kapatır, geniş ekrana geçince kapanır.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu(true);
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeMenu(false);
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = (e: MediaQueryListEvent) => e.matches && closeMenu(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    mq.addEventListener('change', onMq);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      mq.removeEventListener('change', onMq);
    };
  }, [open, closeMenu]);

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-50 h-[var(--header-h)] bg-white"
      data-raised={raised || open}
    >
      <div className="wrap flex h-full items-center">
        <Link to="/" className="inline-flex min-h-[44px] items-center text-[17px] font-semibold leading-none tracking-[-0.01em]">
          {portfolioData.name}
        </Link>

        {/* Geniş ekran menüsü */}
        <nav aria-label="Ana menü" className="ml-auto hidden self-stretch lg:flex">
          <div ref={deskRef} className="relative flex items-center gap-8 text-[15px]">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 ease-in-out ${
                  isActive(link.path) ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <span
              ref={indRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-px left-0 h-0.5 w-[100px] origin-left rounded-[1px] bg-ink opacity-0 transition-[transform,opacity] duration-300 ease-in-out"
            />
          </div>
        </nav>
        <div className="ml-8 hidden items-center gap-2 lg:flex">
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 px-2 text-[15px] text-muted transition-colors duration-150 ease-in-out hover:text-ink"
          >
            <Github size={16} aria-hidden="true" />
            GitHub
            <span className="sr-only"> (yeni sekmede açılır)</span>
          </a>
          {portfolioData.cvUrl && (
            <a href={portfolioData.cvUrl} download className="btn btn-secondary btn-sm">
              CV
              <Download size={16} className="nudge-d" aria-hidden="true" />
              <span className="sr-only"> dosyasını indir</span>
            </a>
          )}
        </div>

        {/* Telefon ve tablet menüsü */}
        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          className="menu-bars relative -mr-2.5 ml-auto h-11 w-11 rounded-lg text-ink lg:hidden"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      {/* Okuma çubuğu: üst çubuğun alt kenarının hemen altında; kıl çizgiyle ve etkin çizgiyle çakışmaz. Menü açıkken gizlenir. */}
      <span
        ref={progRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-full z-[1] h-0.5 origin-left bg-brand motion-safe:transition-[transform,opacity] motion-safe:duration-150 motion-safe:ease-out ${
          open ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ transform: 'scaleX(0)' }}
      />

      <div
        ref={panelRef}
        id="mobile-menu"
        data-open={open}
        className="mobile-panel fixed inset-x-0 top-[var(--header-h)] border-b border-line bg-white px-5 pb-5 pt-1 shadow-[0_18px_32px_-18px_rgba(17,24,39,.22)] lg:hidden"
      >
        <nav aria-label="Ana menü (telefon)">
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`flex min-h-[52px] items-center border-b border-line text-[17px] ${
                    isActive(link.path) ? 'font-medium text-brand' : 'text-ink'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            {portfolioData.cvUrl && (
              <a href={portfolioData.cvUrl} download className="btn btn-primary flex-1">
                CV'yi indir
                <Download size={16} className="nudge-d" aria-hidden="true" />
              </a>
            )}
            <a href={portfolioData.github} target="_blank" rel="noreferrer" className="btn btn-secondary flex-1">
              <Github size={16} aria-hidden="true" />
              GitHub
              <span className="sr-only"> (yeni sekmede açılır)</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

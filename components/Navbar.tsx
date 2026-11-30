import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X, Code2, Github, Download } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { portfolioData } from '../data';
import ScrollProgress from './ScrollProgress';

const navLinks = [
  { name: 'Ana Sayfa', path: '/' },
  { name: 'Hakkımda', path: '/about' },
  { name: 'Projeler', path: '/projects' },
  { name: 'Dersler', path: '/dersler' },
  { name: 'İletişim', path: '/contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Proje detayı da "Projeler" altında sayılır.
  const isActive = (path: string) =>
    location.pathname === path || (path === '/projects' && location.pathname.startsWith('/project/'));

  // Masaüstü menüde etkin bağlantının konumu ve genişliği.
  const deskLinks = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const [pillReady, setPillReady] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      const active = deskLinks.current?.querySelector<HTMLElement>('[aria-current="page"]');
      setPill(active && active.offsetWidth ? { left: active.offsetLeft, width: active.offsetWidth } : null);
    };
    measure();
    // Menü görünür olunca ya da yazı tipi yüklenince genişlik değişir.
    const ro = new ResizeObserver(measure);
    if (deskLinks.current) ro.observe(deskLinks.current);
    return () => ro.disconnect();
  }, [location.pathname]);

  // İlk konumda kayma olmasın; geçiş ilk ölçümden sonra açılır.
  useEffect(() => {
    if (!pill || pillReady) return;
    const id = requestAnimationFrame(() => setPillReady(true));
    return () => cancelAnimationFrame(id);
  }, [pill, pillReady]);

  const linkClass = (path: string, base: string) =>
    `${base} rounded-md font-medium transition-colors ${
      isActive(path) ? 'bg-primary text-white' : 'text-slate-300 hover:bg-slate-700 hover:text-white'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-secondary/90 backdrop-blur-md border-b border-slate-700/80" aria-label="Ana menü">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-primary hover:text-accent transition-colors rounded-md">
            <Code2 className="h-8 w-8" aria-hidden="true" />
            <span className="font-bold text-xl text-white">OmerKSoft</span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <div ref={deskLinks} className="relative flex items-center gap-2">
              {/* Etkin sayfa işareti: sayfa değişince yeni bağlantının arkasına kayar. */}
              <span
                className={`absolute top-0 h-full rounded-md bg-primary ${pillReady ? 'transition-[left,width] duration-300 ease-out' : ''}`}
                style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
                aria-hidden="true"
              />
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`relative px-3 py-2 text-sm whitespace-nowrap rounded-md font-medium transition-colors ${
                    isActive(link.path) ? 'text-white' : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noreferrer"
              className="ml-2 flex items-center gap-1.5 whitespace-nowrap text-slate-300 hover:bg-slate-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              <Github size={16} aria-hidden="true" />
              {/* Tablet genişliğinde yalnız simge görünür; ad ekran okuyucuya kalır. */}
              <span className="sr-only lg:not-sr-only">GitHub</span>
            </a>
            {portfolioData.cvUrl && (
              <a
                href={portfolioData.cvUrl}
                download
                className="flex items-center gap-1.5 whitespace-nowrap bg-slate-700 hover:bg-slate-600 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Download size={16} aria-hidden="true" />
                <span className="sr-only lg:not-sr-only">CV İndir</span>
              </a>
            )}
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-700"
            >
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="md:hidden bg-secondary border-b border-slate-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={linkClass(link.path, 'block px-3 py-2 text-base')}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center gap-2 mt-4 bg-slate-700 hover:bg-slate-600 text-white px-3 py-2 rounded-md text-base font-medium"
            >
              <Github size={18} aria-hidden="true" />
              GitHub
            </a>
            {portfolioData.cvUrl && (
              <a
                href={portfolioData.cvUrl}
                download
                className="flex w-full items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-3 py-2 rounded-md text-base font-medium"
              >
                <Download size={18} aria-hidden="true" />
                CV İndir
              </a>
            )}
          </div>
        </div>
      )}
      <ScrollProgress />
    </nav>
  );
};

export default Navbar;

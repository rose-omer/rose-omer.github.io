import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import Dersler from './pages/Dersler';
import NotFound from './pages/NotFound';
import { portfolioData } from './data';

// Sohbet ve Gemini kütüphanesi ayrı parçada; anahtar yoksa hiç indirilmez.
const ChatWidget = lazy(() => import('./components/ChatWidget'));

const SITE = portfolioData.name;
const PAGE_NAMES: Record<string, string> = {
  '/about': 'Hakkımda',
  '/projects': 'Projeler',
  '/dersler': 'Dersler',
  '/contact': 'İletişim',
};

// Adrese göre sekme başlığı ve duyurulacak sayfa adı.
function pageTitle(pathname: string): { title: string; name: string } {
  if (pathname === '/') return { title: `${SITE} · Yazılım Mühendisi`, name: 'Ana Sayfa' };
  const name = PAGE_NAMES[pathname];
  if (name) return { title: `${name} · ${SITE}`, name };
  const m = pathname.match(/^\/project\/([^/]+)$/);
  const project = m && portfolioData.projects.find((p) => p.id === decodeURIComponent(m[1]));
  if (project) return { title: `${project.title} · Projeler · ${SITE}`, name: project.title };
  return { title: `Sayfa bulunamadı · ${SITE}`, name: 'Sayfa bulunamadı' };
}

// Sayfa değişince: başlık, başa kaydırma, odak içeriğe, ekran okuyucuya duyuru.
function RouteEffects({ onAnnounce }: { onAnnounce: (text: string) => void }) {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    const { title, name } = pageTitle(pathname);
    document.title = title;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
    onAnnounce(`${name} sayfası açıldı`);
  }, [pathname, onAnnounce]);
  return null;
}

// Yeni sayfa hafifçe aşağıdan belirir.
function PageTransition({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="motion-safe:animate-page-in">
      {children}
    </div>
  );
}

// Anahtar yoksa sohbet düğmesi gösterilmez; ziyaretçi bozuk bir özellik görmez.
const chatEnabled = Boolean(process.env.API_KEY);

function App() {
  const [announcement, setAnnouncement] = useState('');
  return (
    <Router>
      <RouteEffects onAnnounce={setAnnouncement} />
      <div className="flex min-h-screen flex-col bg-white text-ink">
        {/* HashRouter adresi bozmasın diye bağlantı yerine odak taşınır. */}
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('main')?.focus();
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          İçeriğe geç
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-grow scroll-mt-[var(--header-h)] focus:outline-none">
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="/dersler" element={<Dersler />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </main>
        <Footer />
        {/* Sayfa değişimini ekran okuyucuya bildirir. */}
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {announcement}
        </p>
        {chatEnabled && (
          <Suspense fallback={null}>
            <ChatWidget />
          </Suspense>
        )}
      </div>
    </Router>
  );
}

export default App;

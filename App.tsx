import React, { Suspense, lazy, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import Dersler from './pages/Dersler';
import CursorTrail from './components/CursorTrail';
import NotFound from './pages/NotFound';

// Sohbet ve Gemini kütüphanesi ayrı parçada; anahtar yoksa hiç indirilmez.
const ChatWidget = lazy(() => import('./components/ChatWidget'));

// Sayfa değişince başa kaydır.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Sayfa değişince yeni sayfa hafifçe aşağıdan belirir.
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
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
        {/* HashRouter adresi bozmasın diye bağlantı yerine odak taşınır. */}
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('main')?.focus();
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">
          İçeriğe geç
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-grow focus:outline-none">
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="/dersler" element={<Dersler />} />
              <Route path="/contact"element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </main>
        <Footer />
        {chatEnabled && (
          <Suspense fallback={null}>
            <ChatWidget />
          </Suspense>
        )}
        <CursorTrail />
      </div>
    </Router>
  );
}

export default App;
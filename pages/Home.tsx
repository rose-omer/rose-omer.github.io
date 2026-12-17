import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data';
import { asamalar } from '../dersler';
import { Project } from '../types';
import CountUp from '../components/CountUp';
import PipelineDiagram from '../components/PipelineDiagram';
import ProjectCover from '../components/ProjectCover';
import ProjectDrawer from '../components/ProjectDrawer';
import Reveal from '../components/Reveal';
import Section from '../components/Section';

// Öne çıkan projeler: en güçlü dört iş, bu sırayla.
const FEATURED_IDS = ['goren-goz', 'skin-lesion', 'histopatoloji', 'sketch-to-code'];
const featured = FEATURED_IDS.map((id) => portfolioData.projects.find((p) => p.id === id)).filter(
  (p): p is Project => Boolean(p),
);

const CLAIM = 'Derin öğrenme modellerini sahada çalışan ürünlere dönüştürüyorum.'.split(' ');

// Çalışma ilkeleri: yalnız data.ts'teki olgulardan.
const principles = [
  {
    title: 'Model ürünün içinde ölçülür',
    text: 'Lastiksayar’da birden çok OCR motorunu birleştirip %94–96 okuma doğruluğuna ulaştım; yazı bulma modelini TensorRT ile yaklaşık 2,2 kat hızlandırdım.',
  },
  {
    title: 'Sahada ayakta kalır',
    text: 'IyexVMS’te her kamera ayrı süreçte çalışır; çöken süreç kendiliğinden yeniden başlar. Sistem kapalı ağda, 3 sahada çalışıyor.',
  },
  {
    title: 'Sınır açık yazılır',
    text: 'Histopatoloji projesinde test kümesi bir kez ölçülür. Gören Göz’ün baston ya da rehber köpeğin yerini tutmadığını projede açıkça yazarım.',
  },
];

const moduleCount = asamalar.reduce((sum, a) => sum + a.moduller.length, 0);

// Giriş koreografisi: rol, iddia kelimeleri, destek cümlesi, düğmeler (ms).
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

// Cümle içi sayaç: son değerin görünmez kopyası yeri ayırır, satırlar sayarken kaymaz.
const InlineCount: React.FC<{ value: string; prefix?: string; suffix?: string }> = ({ value, prefix = '', suffix = '' }) => (
  <span className="inline-grid">
    <span className="invisible col-start-1 row-start-1" aria-hidden="true">
      {prefix}
      {value}
      {suffix}
    </span>
    <CountUp value={value} prefix={prefix} suffix={suffix} durationMs={1400} className="col-start-1 row-start-1 text-right" />
  </span>
);

const Home: React.FC = () => {
  const { email, cvUrl, github, linkedin, projects } = portfolioData;
  const [openProject, setOpenProject] = useState<Project | null>(null);

  // İlk ekrandaki projeler girişin arkasından gelir; sonra kaydırınca gecikme kısalır.
  const [introDone, setIntroDone] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setIntroDone(true), 900);
    return () => window.clearTimeout(t);
  }, []);
  const featuredDelay = (i: number) => (introDone ? (i % 2) * 60 : 420 + i * 60);

  const allProjectsLink = (className: string) => (
    <Link to="/projects" className={`link-arrow ${className}`}>
      Tüm projeler ({projects.length})
      <ArrowRight size={16} className="nudge-r" aria-hidden="true" />
    </Link>
  );

  // Düz tık paneli açar; yeni sekme ya da orta tık detay sayfasına gider.
  const openDrawer = (e: React.MouseEvent<HTMLAnchorElement>, project: Project) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setOpenProject(project);
  };

  return (
    <div>
      {/* İlk ekran */}
      <section className="wrap pt-8 md:pt-20" aria-labelledby="hero-title">
        <p className="font-semibold text-brand motion-safe:animate-rise">
          Yapay Zekâ ve Görüntü İşleme Mühendisi · İyex Teknoloji
        </p>
        <h1 id="hero-title" className="mt-3.5 max-w-[980px] text-display font-semibold md:mt-[18px]">
          {CLAIM.map((word, i) => (
            <React.Fragment key={i}>
              <span className="inline-block motion-safe:animate-rise" style={delay(60 + i * 30)}>
                {word}
              </span>{' '}
            </React.Fragment>
          ))}
        </h1>
        <p className="mt-5 max-w-[700px] text-lead text-muted motion-safe:animate-rise md:mt-[26px]" style={delay(300)}>
          İyex Teknoloji’de{' '}
          <strong className="font-semibold text-ink">
            günde <InlineCount prefix="~" value="1.200" /> lastik okuyan OCR sistemi (
            <InlineCount prefix="%" value="94" suffix="–96" />)
          </strong>{' '}
          ve{' '}
          <strong className="font-semibold text-ink">
            <InlineCount value="3" /> sahada çalışan YOLO tabanlı video yönetim sistemi
          </strong>{' '}
          geliştiriyorum. İkisi de kapalı ağda; FastAPI, PostgreSQL ve React ile çalışıyor.
        </p>
        <div
          className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3 motion-safe:animate-rise md:mt-9"
          style={delay(370)}
        >
          <Link to="/projects" className="btn btn-primary max-sm:px-[18px]">
            Projelerimi gör
            <ArrowRight size={16} className="nudge-r" aria-hidden="true" />
          </Link>
          {cvUrl && (
            <a href={cvUrl} download className="btn btn-secondary max-sm:px-[18px]">
              CV'yi indir
              <Download size={16} className="nudge-d" aria-hidden="true" />
            </a>
          )}
          <ul className="flex items-center gap-5 sm:ml-4">
            {[
              { href: github, label: 'GitHub', icon: Github },
              { href: linkedin, label: 'LinkedIn', icon: Linkedin },
            ].map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-muted transition-colors duration-150 ease-in-out hover:text-ink"
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                  <span className="sr-only"> (yeni sekmede açılır)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Öne çıkan projeler: ilk ekranda başlar */}
      <section className="wrap scroll-mt-[calc(var(--header-h)+24px)] pt-12 md:pt-[88px]" aria-labelledby="featured-title">
        <Reveal className="section-head" delayMs={introDone ? 0 : 420}>
          <h2 id="featured-title" className="section-title">
            Öne çıkan projeler
          </h2>
          {allProjectsLink('shrink-0 max-md:hidden')}
        </Reveal>
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 md:gap-y-12">
          {featured.map((project, i) => (
            <Reveal key={project.id} as="article" delayMs={featuredDelay(i)} className="group group-nudge relative">
              {/* Görsel: üzerine gelince hafif yükselir, gölge opaklıkla gelir */}
              <div className="relative transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5">
                <div
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-0 shadow-raise transition-opacity duration-300 ease-out group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-xl border border-line bg-wash transition-[border-color] duration-300 ease-in-out group-hover:border-line-strong">
                  <ProjectCover project={project} className="aspect-[2/1] w-full sm:aspect-auto sm:h-[236px] lg:h-[260px]" panOnHover />
                </div>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.015em]">
                  {/* Kartın tamamı bu bağlantıyla tıklanır */}
                  <Link
                    to={`/project/${project.id}`}
                    onClick={(e) => openDrawer(e, project)}
                    aria-haspopup="dialog"
                    className="after:absolute after:inset-0 after:rounded-[14px] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-8 focus-visible:after:outline-brand"
                  >
                    {project.title}
                  </Link>
                </h3>
                <ArrowRight
                  size={16}
                  className="nudge-r text-soft transition-colors group-hover:text-brand"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 max-w-[520px] text-muted">{project.shortDescription}</p>
              <ul className="tag-list mt-3.5" aria-label="Teknolojiler">
                {project.technologies.slice(0, 5).map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        {/* Telefonda bağlantı kartların altında: ilk ekranda iş görünsün */}
        {allProjectsLink('mt-8 md:hidden')}
      </section>

      {/* Akış şeması: projelerden sonra, ilkelerden önce */}
      <Section
        title="Kameradan panele"
        lead="Kurduğum görüntü işleme sistemlerinde veri bu yolu izler: kameradan modele, modelden panele."
      >
        <Reveal>
          <PipelineDiagram />
        </Reveal>
      </Section>

      {/* Nasıl çalışırım: metin önde */}
      <Section
        title="Nasıl çalışırım"
        lead="Haziran 2026’dan beri İyex Teknoloji’de yapay zekâ ve görüntü işleme mühendisiyim; Şubat–Haziran 2026 arasında aynı ekipte stajyerdim."
        actions={
          <Link to="/about" className="link-arrow">
            Deneyim ve eğitim
            <ArrowRight size={16} className="nudge-r" aria-hidden="true" />
          </Link>
        }
      >
        <ul className="grid grid-cols-1 border-t border-ink md:grid-cols-3 md:gap-x-10">
          {principles.map((p, i) => (
            <Reveal key={p.title} as="li" index={i} className="border-b border-line py-6 md:border-b-0 md:pt-7">
              <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Dersler: kısa tanıtım */}
      <Section
        title="Dersler"
        lead={`Makine öğrenmesini matematikten üretimdeki sistemlere kadar anlatan Türkçe müfredat: ${asamalar.length} aşama, ${moduleCount} modül.`}
        actions={
          <Link to="/dersler" className="link-arrow">
            Tüm dersler
            <ArrowRight size={16} className="nudge-r" aria-hidden="true" />
          </Link>
        }
      >
        <ol className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {asamalar.map((a, i) => (
            <Reveal
              key={a.no}
              as="li"
              index={i}
              className="grid grid-cols-[40px_1fr] gap-x-4 border-b border-r border-line px-5 py-5 md:px-6 md:py-6"
            >
              <span className="text-[28px] font-light leading-none tabular-nums text-ink" aria-hidden="true">
                {a.no}
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold leading-snug">
                  <span className="sr-only">Aşama {a.no}: </span>
                  {a.ad}
                </h3>
                <p className="mt-2.5 flex items-center gap-3 text-muted">
                  <span className="flex gap-[3px]" aria-hidden="true">
                    {a.moduller.map((m) => (
                      <i key={m.no} className="h-3.5 w-1 rounded-[1px] bg-blue-200" />
                    ))}
                  </span>
                  {a.moduller.length} modül
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Kapanış çağrısı */}
      <section className="section wrap" aria-labelledby="cta-title">
        <Reveal className="grid grid-cols-1 items-end gap-10 border-t border-line pt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 md:pt-16">
          <div className="min-w-0">
            <h2 id="cta-title" className="section-title">
              Birlikte çalışalım
            </h2>
            <p className="section-lead">İş ve proje görüşmeleri için en kısa yol e-posta.</p>
            <a
              href={`mailto:${email}`}
              className="group-nudge mt-7 inline-flex min-h-[44px] max-w-full items-center gap-3.5 border-b-2 border-line pb-2.5 text-[clamp(22px,5.6vw,40px)] font-semibold leading-[1.1] tracking-[-0.02em] transition-colors duration-300 ease-in-out [overflow-wrap:anywhere] hover:border-brand hover:text-brand md:mt-10"
            >
              {email}
              <ArrowRight className="nudge-r h-6 w-6 md:h-7 md:w-7" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-primary">
              İletişime geç
              <ArrowRight size={16} className="nudge-r" aria-hidden="true" />
            </Link>
            {cvUrl && (
              <a href={cvUrl} download className="btn btn-secondary">
                CV'yi indir
                <Download size={16} className="nudge-d" aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>
      </section>

      <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />
    </div>
  );
};

export default Home;

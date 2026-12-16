import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { portfolioData } from '../data';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import { motionAllowed } from '../utils/motion';

const { bio, cvUrl, experience, education, skills, certificates, references } = portfolioData;

interface TimelineItem {
  id: string;
  date: string;
  /** Tarihin altında küçük not (ör. staj dönemi) */
  note?: string;
  title: string;
  org: string;
  /** Kurumun yanında soluk yazı (yer, çalışma biçimi, not) */
  place?: string;
  lines: string[];
  now?: boolean;
}

// "Tarih · Yer (not)" biçimindeki dönemi parçalarına ayırır.
const splitPeriod = (period: string) => {
  const [date, ...rest] = period.split(' · ');
  const tail = rest.join(' · ');
  const m = tail.match(/^(.*?)\s*\((.+)\)$/);
  return { date, place: (m ? m[1] : tail) || undefined, note: m?.[2] };
};

const timeline: TimelineItem[] = [
  ...experience.map((exp) => {
    const { date, place, note } = splitPeriod(exp.period);
    return {
      id: exp.id,
      date,
      note,
      title: exp.role,
      org: exp.company,
      place,
      lines: exp.description.split('\n').filter(Boolean),
      now: /günümüz/i.test(exp.period),
    };
  }),
  ...education.map((edu) => ({
    id: edu.id,
    date: edu.period,
    title: edu.degree,
    org: edu.school,
    place: edu.description,
    lines: [],
  })),
];

// Yetenekler kategoriye göre, verideki sırayla gruplanır.
const skillGroups = skills.reduce<{ name: string; items: string[] }[]>((groups, s) => {
  const g = groups.find((x) => x.name === s.category);
  if (g) g.items.push(s.name);
  else groups.push({ name: s.category, items: [s.name] });
  return groups;
}, []);

// "IyexVMS: ..." satırında ürün adını kalın yazar.
const Line: React.FC<{ text: string }> = ({ text }) => {
  const i = text.indexOf(': ');
  if (i < 1 || i > 24) return <>{text}</>;
  return (
    <>
      <strong className="font-semibold text-ink">{text.slice(0, i)}:</strong> {text.slice(i + 2)}
    </>
  );
};

// Zaman çizgisi: gri iz üstünde mavi çizgi kaydırdıkça aşağı uzar; geçilen nokta dolar.
const Timeline: React.FC<{ items: TimelineItem[] }> = ({ items }) => {
  const listRef = useRef<HTMLOListElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!list || !track || !fill) return;
    const motion = motionAllowed();
    const rows: HTMLElement[] = Array.from(list.querySelectorAll<HTMLElement>(':scope > li'));
    let ys: number[] = [];
    let frame = 0;

    // Nokta merkezlerinin listeye göre yüksekliği; iz ve dolgu ilk noktadan son noktaya uzanır.
    const measure = () => {
      ys = rows.map((li) => li.offsetTop + (li.querySelector<HTMLElement>('[data-rail]')?.offsetTop ?? 0) + 12.5);
      const rail = rows[0]?.querySelector<HTMLElement>('[data-rail]');
      if (!rail) return;
      const left = `${rows[0].offsetLeft + rail.offsetLeft + 9}px`;
      const h = `${Math.max(0, ys[ys.length - 1] - ys[0])}px`;
      for (const el of [track, fill]) {
        el.style.left = left;
        el.style.top = `${ys[0]}px`;
        el.style.height = h;
      }
    };
    // Ekranın %60 hizası çizginin ucudur; azaltılmış harekette çizgi baştan dolu.
    const paint = () => {
      frame = 0;
      const top = list.getBoundingClientRect().top;
      const mark = window.innerHeight * 0.6;
      const h = ys[ys.length - 1] - ys[0];
      const p = motion && h > 0 ? Math.min(1, Math.max(0, (mark - (top + ys[0])) / h)) : 1;
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
      rows.forEach((li, i) => {
        li.dataset.on = String(!motion || top + ys[i] <= mark + 0.5);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const relayout = () => {
      measure();
      schedule();
    };

    relayout();
    const ro = new ResizeObserver(relayout);
    ro.observe(list);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', relayout);
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', relayout);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={listRef} className="relative">
      <span ref={trackRef} aria-hidden="true" className="pointer-events-none absolute w-px bg-line" />
      <span
        ref={fillRef}
        aria-hidden="true"
        className="pointer-events-none absolute w-px origin-top bg-brand"
        style={{ transform: 'scaleY(0)' }}
      />
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.id}
          index={i}
          className="group/tl relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-3.5 pb-7 last:pb-0 md:grid-cols-[190px_20px_minmax(0,1fr)] md:gap-x-5 md:pb-9"
        >
          <p className="col-start-2 row-start-1 text-[15px] tabular-nums text-muted md:col-start-1 md:pt-0.5">
            {item.date}
            {item.note && <span className="block text-sm text-muted md:mt-0.5">{item.note}</span>}
          </p>
          {/* Nokta: geçilince mavi; şimdiki iş açık mavi halkalı */}
          <span data-rail aria-hidden="true" className="relative col-start-1 row-span-2 row-start-1 md:col-start-2 md:row-span-1">
            <span
              className={`absolute left-[5px] top-2 z-[1] h-[9px] w-[9px] rounded-full border-[1.5px] border-line-strong bg-white transition-colors duration-300 ease-in-out group-data-[on=true]/tl:border-brand group-data-[on=true]/tl:bg-brand ${
                item.now ? 'ring-4 ring-brand-tint' : ''
              }`}
            />
          </span>
          <div className="col-start-2 row-start-2 mt-1 min-w-0 md:col-start-3 md:row-start-1 md:mt-0">
            <h3 className="text-[19px] font-semibold leading-[1.35] tracking-[-0.01em]">{item.title}</h3>
            <p className="mt-0.5 text-muted">
              {item.org}
              {item.place && <span> · {item.place}</span>}
            </p>
            {item.lines.length > 1 ? (
              <ul className="mt-3.5 grid max-w-[68ch] gap-2 text-muted">
                {item.lines.map((line) => (
                  <li
                    key={line}
                    className="relative pl-[18px] before:absolute before:left-0.5 before:top-[12px] before:h-[1.5px] before:w-1.5 before:bg-brand before:content-['']"
                  >
                    <Line text={line} />
                  </li>
                ))}
              </ul>
            ) : (
              item.lines[0] && <p className="mt-3 max-w-[68ch] text-muted">{item.lines[0]}</p>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
};

const About: React.FC = () => (
  <>
    {/* Sayfa başı */}
    <Reveal className="wrap pt-12 md:pt-20">
      <h1 className="text-display font-semibold">Hakkımda</h1>
      <p className="mt-6 max-w-[700px] text-lead text-muted">{bio}</p>
      <div className="mt-9 flex flex-wrap gap-3 max-md:mt-7">
        <Link to="/contact" className="btn btn-primary">
          İletişime geç <ArrowRight size={16} strokeWidth={1.75} className="nudge-r" aria-hidden="true" />
        </Link>
        {cvUrl && (
          <a href={cvUrl} download className="btn btn-secondary">
            CV'yi indir <Download size={16} strokeWidth={1.75} className="nudge-d" aria-hidden="true" />
          </a>
        )}
      </div>
    </Reveal>

    {/* Deneyim ve eğitim; yanında yetenekler */}
    <Section
      title="Deneyim ve eğitim"
      lead="Şubat 2026'da İyex Teknoloji'de staja başladım, Haziran 2026'dan beri aynı ekipte mühendisim."
    >
      <div className="grid gap-14 lg:grid-cols-[minmax(0,740px)_minmax(280px,1fr)] lg:gap-20">
        <Timeline items={timeline} />
        <Reveal as="section" className="self-start" delayMs={90}>
          <h3 className="mb-2 text-[19px] font-semibold leading-[1.3]">Yetenekler</h3>
          <dl className="border-t border-ink">
            {skillGroups.map((g) => (
              <div key={g.name} className="border-b border-line py-4">
                <dt className="text-sm font-semibold text-muted">{g.name}</dt>
                <dd className="mt-1">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
          {cvUrl && (
            <a href={cvUrl} download className="link-arrow mt-4">
              Ayrıntılı özgeçmiş <Download size={16} strokeWidth={1.75} className="nudge-d" aria-hidden="true" />
            </a>
          )}
        </Reveal>
      </div>
    </Section>

    {/* Sertifikalar ve referanslar */}
    <div className="section wrap grid gap-20 lg:grid-cols-2 max-md:gap-16">
      <Reveal as="section">
        <h2 id="sertifikalar" className="section-title mb-6">Sertifikalar</h2>
        <ul aria-labelledby="sertifikalar" className="border-t border-ink">
          {certificates.map((cert) => (
            <li key={cert.id} className="border-b border-line py-4">
              <p className="font-medium">{cert.title}</p>
              <p className="mt-0.5 text-muted">
                {cert.issuer}
                {cert.date && ` · ${cert.date}`}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal as="section" delayMs={90}>
        <h2 id="referanslar" className="section-title">Referanslar</h2>
        <p className="mb-6 mt-3 text-muted">İletişim bilgileri istenirse verilir.</p>
        <ul aria-labelledby="referanslar" className="border-t border-ink">
          {references.map((ref) => (
            <li key={ref.id} className="border-b border-line py-4">
              <p className="font-medium">{ref.name}</p>
              <p className="mt-0.5 text-muted">
                {ref.role} · {ref.company}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </>
);

export default About;

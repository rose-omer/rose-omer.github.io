import React, { useId } from 'react';
import Reveal from './Reveal';

interface SectionProps {
  id?: string;
  /** Başlığın üstünde küçük etiket (Geist Mono) */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  /** Başlık altı kısa açıklama */
  lead?: React.ReactNode;
  /** Başlığın sağındaki alan: süzgeç, "Tümü →" bağlantısı */
  actions?: React.ReactNode;
  /** Sayfanın ana başlığıysa 1 (varsayılan 2) */
  headingLevel?: 1 | 2 | 3;
  className?: string;
  children?: React.ReactNode;
}

// Sayfa bölümü: başlık bloğu ekrana girince bir kez belirir, içerik altına gelir.
const Section: React.FC<SectionProps> = ({ id, eyebrow, title, lead, actions, headingLevel = 2, className = '', children }) => {
  const titleId = useId();
  const Heading = `h${headingLevel}` as 'h1' | 'h2' | 'h3';
  return (
    <section id={id} aria-labelledby={titleId} className={`section wrap ${className}`}>
      <Reveal className="section-head">
        <div className="min-w-0">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <Heading id={titleId} className={headingLevel === 1 ? 'text-display font-semibold' : 'section-title'}>
            {title}
          </Heading>
          {lead && <p className="section-lead">{lead}</p>}
        </div>
        {actions && <div className="shrink-0 max-md:w-full">{actions}</div>}
      </Reveal>
      {children}
    </section>
  );
};

export default Section;

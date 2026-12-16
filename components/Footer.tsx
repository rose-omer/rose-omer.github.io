import React from 'react';
import { BookOpen, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data';

// Sessiz alt bilgi: kıl çizgi, ad, iletişim bağlantıları, yıl.
const Footer: React.FC = () => {
  const links = [
    { href: `mailto:${portfolioData.email}`, label: portfolioData.email, icon: Mail, external: false },
    { href: portfolioData.github, label: 'GitHub', icon: Github, external: true },
    { href: portfolioData.linkedin, label: 'LinkedIn', icon: Linkedin, external: true },
    ...(portfolioData.medium ? [{ href: portfolioData.medium, label: 'Medium', icon: BookOpen, external: true }] : []),
  ];

  return (
    <footer className="mt-20 border-t border-line md:mt-[120px]">
      <div className="wrap flex flex-col gap-1 py-4 pb-6 text-[15px] text-muted md:h-[88px] md:flex-row md:items-center md:justify-between md:py-0">
        <p>
          © {new Date().getFullYear()} {portfolioData.name}
        </p>
        <nav aria-label="Alt bağlantılar">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {links.map(({ href, label, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors duration-150 ease-in-out hover:text-ink"
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                  {external && <span className="sr-only"> (yeni sekmede açılır)</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;

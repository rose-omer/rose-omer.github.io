import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface NotFoundProps {
  title?: string;
  message?: string;
  to?: string;
  linkLabel?: string;
}

// Olmayan adres ya da olmayan proje için ortak sayfa.
const NotFound: React.FC<NotFoundProps> = ({
  title = 'Sayfa bulunamadı',
  message = 'Aradığınız sayfa yok ya da taşınmış olabilir. Ana sayfadan ya da projelerden devam edebilirsiniz.',
  to = '/',
  linkLabel = 'Ana sayfa',
}) => {
  // İkinci bağlantı, birincinin gitmediği yere gider.
  const other = to === '/' ? { to: '/projects', label: 'Projeler' } : { to: '/', label: 'Ana sayfa' };
  return (
    <div className="wrap pt-12 md:pt-20">
      <h1 className="max-w-[16ch] text-display font-semibold">{title}</h1>
      <p className="mt-6 max-w-[600px] text-lead text-muted">{message}</p>
      <div className="mt-9 flex flex-wrap gap-3 max-md:mt-7">
        <Link to={to} className="btn btn-primary">
          {linkLabel} <ArrowRight size={16} strokeWidth={1.75} className="nudge-r" aria-hidden="true" />
        </Link>
        <Link to={other.to} className="btn btn-secondary">
          {other.label}
        </Link>
      </div>
      <p className="mt-10 font-mono text-sm text-muted">Hata kodu 404</p>
    </div>
  );
};

export default NotFound;

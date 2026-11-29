import React from 'react';
import { Link } from 'react-router-dom';

interface NotFoundProps {
  title?: string;
  message?: string;
  to?: string;
  linkLabel?: string;
}

// Olmayan adres ya da olmayan proje için ortak sayfa.
const NotFound: React.FC<NotFoundProps> = ({
  title = 'Sayfa Bulunamadı',
  message = 'Aradığınız sayfa mevcut değil veya taşınmış olabilir.',
  to = '/',
  linkLabel = 'Ana Sayfaya Dön',
}) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
    <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">404</p>
    <h1 className="text-3xl font-bold text-white mb-4">{title}</h1>
    <p className="text-slate-400 mb-8">{message}</p>
    <Link to={to} className="bg-primary px-6 py-3 rounded-lg text-white font-medium hover:bg-indigo-600 transition-colors">
      {linkLabel}
    </Link>
  </div>
);

export default NotFound;

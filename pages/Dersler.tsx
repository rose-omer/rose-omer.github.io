import React from 'react';
import { ExternalLink } from 'lucide-react';
import { asama3, digerAsamalar, dersKoku, kurs } from '../dersler';

const linkClass = 'text-indigo-300 hover:text-accent underline-offset-2 hover:underline transition-colors';

const External: React.FC<{ href: string; children: React.ReactNode; className?: string; label?: string }> = ({
  href,
  children,
  className = linkClass,
  label,
}) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
    {children}
  </a>
);

const toplam = asama3.reduce((n, m) => n + m.dersler.length, 0);
const yayimlanan = asama3.reduce((n, m) => n + m.dersler.filter((d) => d.medium.length > 0).length, 0);

// Ders numarası sıradan çıkar: 3.01 … 3.30.
let sira = 0;

const Dersler: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <header className="mb-10">
      <h1 className="text-4xl font-bold text-white mb-4">{kurs.ad}</h1>
      <p className="text-slate-400 max-w-2xl mb-6">{kurs.tanim}</p>
      <ul className="flex flex-wrap gap-3">
        {[
          { href: kurs.yolHaritasi, ad: 'Yol haritası' },
          { href: kurs.asama3Dizin, ad: 'Aşama 3 kurs dizini' },
          { href: kurs.medium, ad: 'Medium profili' },
        ].map((l) => (
          <li key={l.href}>
            <External
              href={l.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
            >
              {l.ad}
              <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only">(yeni sekmede açılır)</span>
            </External>
          </li>
        ))}
      </ul>
    </header>

    <section aria-labelledby="ilerleme" className="mb-12 bg-slate-800 border border-slate-700 rounded-2xl p-6">
      <h2 id="ilerleme" className="text-lg font-semibold text-white mb-3">İlerleme</h2>
      <p className="text-slate-300 mb-3">
        Aşama 3: {toplam} dersin {yayimlanan} tanesinin Medium yazısı yayımlandı.
      </p>
      <div
        role="progressbar"
        aria-label="Medium yazısı yayımlanan ders oranı"
        aria-valuemin={0}
        aria-valuemax={toplam}
        aria-valuenow={yayimlanan}
        className="h-2 rounded-full bg-slate-700 overflow-hidden"
      >
        <div className="h-full bg-primary" style={{ width: `${(yayimlanan / toplam) * 100}%` }} />
      </div>
    </section>

    <section aria-labelledby="asama3" className="mb-12">
      <h2 id="asama3" className="text-2xl font-bold text-white mb-1">Aşama 3 — Derin öğrenme çekirdeği</h2>
      <p className="text-slate-400 mb-8">{asama3.length} modül altında {toplam} ders.</p>

      {asama3.map((modul, i) => (
        <section key={modul.ad} aria-labelledby={`modul-${i + 1}`} className="mb-8">
          <h3 id={`modul-${i + 1}`} className="text-lg font-semibold text-accent mb-3">
            Modül {i + 1} — {modul.ad}
          </h3>
          <ul className="bg-slate-800 border border-slate-700 rounded-2xl divide-y divide-slate-700">
            {modul.dersler.map((ders) => {
              sira += 1;
              const no = `3.${String(sira).padStart(2, '0')}`;
              return (
                <li key={ders.dosya} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:gap-4">
                  <div className="flex items-baseline gap-3 min-w-0 sm:flex-1">
                    <span className="font-mono text-sm text-slate-500 shrink-0">{no}</span>
                    <span className="text-white font-medium">{ders.ad}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm pl-10 sm:pl-0">
                    <External href={`${dersKoku}${ders.dosya}`} label={`${no} ${ders.ad}: etkileşimli ders (yeni sekmede açılır)`}>
                      Ders
                    </External>
                    {ders.medium.length > 0 ? (
                      ders.medium.map((p) => (
                        <External key={p.url} href={p.url} label={`${no} ${ders.ad}: Medium parça ${p.parca} (yeni sekmede açılır)`}>
                          Parça {p.parca}
                        </External>
                      ))
                    ) : (
                      <span className="text-slate-500">yakında</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </section>

    <section aria-labelledby="diger">
      <h2 id="diger" className="text-2xl font-bold text-white mb-4">Öbür aşamalar</h2>
      <ul className="bg-slate-800 border border-slate-700 rounded-2xl divide-y divide-slate-700">
        {digerAsamalar.map((a) => (
          <li key={a.no} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-slate-200">
              <span className="font-mono text-sm text-slate-500 mr-3">Aşama {a.no}</span>
              {a.ad}
            </span>
            <span className="text-sm text-slate-500">hazırlanıyor</span>
          </li>
        ))}
      </ul>
    </section>
  </div>
);

export default Dersler;

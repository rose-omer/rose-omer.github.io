import React from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { asamalar } from '../dersler';
import { etkinAsama, kurs, medium } from '../dersler-elle';
import { Asama } from '../types';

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

/** Ders numarası: aşama.sıra (ör. 3.04, 5.12). Sıra aşama içinde 1'den başlar. */
const dersNo = (asama: number, sira: number) => `${asama}.${String(sira).padStart(2, '0')}`;

interface Sayim {
  ders: number;
  hazir: number;
  yayimlanan: number;
}

const say = (a: Asama): Sayim => {
  let sira = 0;
  const s: Sayim = { ders: 0, hazir: 0, yayimlanan: 0 };
  for (const m of a.moduller) {
    for (const d of m.dersler) {
      sira += 1;
      s.ders += 1;
      if (d.hazir) s.hazir += 1;
      if ((medium[dersNo(a.no, sira)] ?? []).length > 0) s.yayimlanan += 1;
    }
  }
  return s;
};

const sayimlar = new Map(asamalar.map((a) => [a.no, say(a)]));
const genel = [...sayimlar.values()].reduce(
  (t, s) => ({ ders: t.ders + s.ders, hazir: t.hazir + s.hazir, yayimlanan: t.yayimlanan + s.yayimlanan }),
  { ders: 0, hazir: 0, yayimlanan: 0 },
);
const modulSayisi = asamalar.reduce((n, a) => n + a.moduller.length, 0);

const Ilerleme: React.FC<{ etiket: string; deger: number; toplam: number }> = ({ etiket, deger, toplam }) => (
  <div>
    <p className="text-slate-300 text-sm mb-2">
      {etiket}: {toplam} dersin {deger} tanesi
    </p>
    <div
      role="progressbar"
      aria-label={etiket}
      aria-valuemin={0}
      aria-valuemax={toplam}
      aria-valuenow={deger}
      className="h-2 rounded-full bg-slate-700 overflow-hidden"
    >
      <div className="h-full bg-primary" style={{ width: `${toplam ? (deger / toplam) * 100 : 0}%` }} />
    </div>
  </div>
);

const AsamaBolumu: React.FC<{ asama: Asama }> = ({ asama }) => {
  const s = sayimlar.get(asama.no)!;
  let sira = 0;
  return (
    <details open={asama.no === etkinAsama} className="group bg-slate-800 border border-slate-700 rounded-2xl">
      <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-4 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
        <ChevronDown
          size={20}
          aria-hidden="true"
          className="mt-1 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
        />
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold text-white">
            <span className="font-mono text-sm text-slate-500 mr-2">Aşama {asama.no}</span>
            {asama.ad}
          </span>
          <span className="block text-sm text-slate-400 mt-1">
            {asama.moduller.length} modül · {s.ders} ders · {s.hazir} ders yazıldı · {s.yayimlanan} Medium yazısı
          </span>
        </span>
      </summary>

      <div className="px-5 pb-5">
        {asama.dizin && (
          <p className="mb-5 text-sm">
            <External href={asama.dizin}>
              Aşama {asama.no} sayfası: {s.hazir > 0 ? 'etkileşimli dersler' : 'ders listesi ve her dersin kapsamı'}
            </External>
          </p>
        )}
        {asama.moduller.map((modul, i) => (
          <section key={modul.ad} aria-labelledby={`a${asama.no}-m${i + 1}`} className="mb-6 last:mb-0">
            <h3 id={`a${asama.no}-m${i + 1}`} className="text-base font-semibold text-accent mb-3">
              Modül {i + 1} — {modul.ad}
            </h3>
            <ul className="border border-slate-700 rounded-xl divide-y divide-slate-700">
              {modul.dersler.map((ders) => {
                sira += 1;
                const no = dersNo(asama.no, sira);
                const parcalar = medium[no] ?? [];
                return (
                  <li key={ders.dosya} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
                    <div className="flex items-baseline gap-3 min-w-0 sm:flex-1">
                      <span className="font-mono text-sm text-slate-500 shrink-0">{no}</span>
                      <span className={ders.hazir ? 'text-white font-medium' : 'text-slate-300'}>{ders.ad}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm pl-10 sm:pl-0">
                      {ders.hazir ? (
                        <>
                          <External
                            href={`${asama.dersKoku}${ders.dosya}`}
                            label={`${no} ${ders.ad}: etkileşimli ders (yeni sekmede açılır)`}
                          >
                            Ders
                          </External>
                          {parcalar.length > 0 ? (
                            parcalar.map((p) => (
                              <External
                                key={p.url}
                                href={p.url}
                                label={`${no} ${ders.ad}: Medium parça ${p.parca} (yeni sekmede açılır)`}
                              >
                                Parça {p.parca}
                              </External>
                            ))
                          ) : (
                            <span className="text-slate-500">Medium: yakında</span>
                          )}
                        </>
                      ) : (
                        <span className="text-slate-500">hazırlanıyor</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </details>
  );
};

const Dersler: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <header className="mb-10">
      <h1 className="text-4xl font-bold text-white mb-4">{kurs.ad}</h1>
      <p className="text-slate-400 max-w-2xl mb-6">{kurs.tanim}</p>
      <ul className="flex flex-wrap gap-3">
        {[
          { href: kurs.site, ad: 'Kurs sitesi' },
          { href: kurs.yolHaritasi, ad: 'Yol haritası' },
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

    <section aria-labelledby="ilerleme" className="mb-10 bg-slate-800 border border-slate-700 rounded-2xl p-6">
      <h2 id="ilerleme" className="text-lg font-semibold text-white mb-1">İlerleme</h2>
      <p className="text-slate-400 text-sm mb-4">
        {asamalar.length} aşama, {modulSayisi} modül, {genel.ders} ders.
      </p>
      <div className="space-y-4">
        <Ilerleme etiket="Etkileşimli ders yazıldı" deger={genel.hazir} toplam={genel.ders} />
        <Ilerleme etiket="Medium yazısı yayımlandı" deger={genel.yayimlanan} toplam={genel.ders} />
      </div>
    </section>

    <section aria-labelledby="asamalar">
      <h2 id="asamalar" className="text-2xl font-bold text-white mb-2">Aşamalar</h2>
      <p className="text-slate-400 text-sm mb-6">Her aşamayı açmak için başlığına tıkla. Sıra önerilen çalışma sırasıdır.</p>
      <div className="space-y-4">
        {asamalar.map((a) => (
          <AsamaBolumu key={a.no} asama={a} />
        ))}
      </div>
    </section>
  </div>
);

export default Dersler;

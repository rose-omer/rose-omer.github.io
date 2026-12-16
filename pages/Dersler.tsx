import React, { useRef } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { asamalar } from '../dersler';
import { etkinAsama, kurs, medium } from '../dersler-elle';
import { Asama } from '../types';
import Reveal from '../components/Reveal';
import { useInView } from '../hooks/useInView';
import { motionAllowed } from '../utils/motion';

const External: React.FC<{ href: string; children: React.ReactNode; className?: string; label?: string }> = ({
  href,
  children,
  className = '',
  label,
}) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
    {children}
  </a>
);

// Metin içi bağlantı: mürekkep renk, alt çizgi; dokunma alanı 44px
const inlineLink =
  'inline-flex min-h-[44px] items-center gap-1 font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 ease-in-out hover:decoration-ink';

/** Ders numarası: aşama.modül (ör. 3.2). Her modül tek derstir. */
const dersNo = (asama: number, modul: number) => `${asama}.${modul}`;

interface Sayim {
  ders: number;
  hazir: number;
  yayimlanan: number;
}

const say = (a: Asama): Sayim => ({
  ders: a.moduller.length,
  hazir: a.moduller.filter((m) => m.hazir).length,
  yayimlanan: a.moduller.filter((m) => medium[dersNo(a.no, m.no)]).length,
});

const sayimlar = new Map(asamalar.map((a) => [a.no, say(a)]));
const genel = [...sayimlar.values()].reduce(
  (t, s) => ({ ders: t.ders + s.ders, hazir: t.hazir + s.hazir, yayimlanan: t.yayimlanan + s.yayimlanan }),
  { ders: 0, hazir: 0, yayimlanan: 0 },
);
const konuSayisi = asamalar.reduce((n, a) => n + a.moduller.reduce((k, m) => k + m.bolumler.length, 0), 0);

const asamaId = (no: number) => `asama-${no}`;

// İlerleme çubuğu: ekrana girince soldan dolar (yalnız transform).
const Ilerleme: React.FC<{ etiket: string; deger: number; toplam: number }> = ({ etiket, deger, toplam }) => {
  const [ref, inView] = useInView<HTMLDivElement>(0.4, motionAllowed());
  const oran = toplam ? deger / toplam : 0;
  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-muted">{etiket}</p>
        <p className="font-medium tabular-nums">
          {deger} / {toplam} <span className="sr-only">ders</span>
        </p>
      </div>
      <div
        role="progressbar"
        aria-label={etiket}
        aria-valuemin={0}
        aria-valuemax={toplam}
        aria-valuenow={deger}
        className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-gray-100"
      >
        <div
          className="h-full origin-left rounded-full bg-brand transition-transform duration-600 ease-out"
          style={{ transform: `scaleX(${inView ? oran : 0})` }}
        />
      </div>
    </div>
  );
};

// Aşama kutusu: numara, ad, modül çizgileri. Ekrana girince çizgiler sırayla dolar.
const Kutu: React.FC<{ asama: Asama; index: number; onAc: (no: number) => void }> = ({ asama, index, onAc }) => {
  const [ref, inView] = useInView<HTMLButtonElement>(0.3, motionAllowed());
  const s = sayimlar.get(asama.no)!;
  const etkin = asama.no === etkinAsama;
  const gecikme = Math.min(index, 8) * 45;
  return (
    <li className="border-b border-r border-line">
      <button
        ref={ref}
        type="button"
        onClick={() => onAc(asama.no)}
        aria-controls={asamaId(asama.no)}
        className={`group grid h-full w-full grid-cols-[44px_minmax(0,1fr)] gap-x-4 px-5 py-[22px] text-left transition-[background-color,opacity,transform] duration-600 ease-out hover:bg-wash focus-visible:-outline-offset-2 md:min-h-[156px] md:pl-6 md:pr-7 md:pt-7 ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-3.5 opacity-0'
        }`}
        // Sıra: arka plan (üzerine gelme), opaklık, kayma
        style={{ transitionDelay: inView ? `0ms, ${gecikme}ms, ${gecikme}ms` : '0ms', transitionDuration: '150ms, 600ms, 600ms' }}
      >
        <span aria-hidden="true" className={`text-[40px] leading-none tabular-nums ${etkin ? 'text-brand' : 'text-ink'}`}>
          {asama.no}
        </span>
        <span className="min-w-0">
          <span className="sr-only">Aşama {asama.no}: </span>
          <span className="block text-lg font-semibold leading-snug tracking-[-0.005em]">{asama.ad}</span>
          <span className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="flex gap-[3px]" aria-hidden="true">
              {asama.moduller.map((m, k) => (
                <i
                  key={m.no}
                  className={`block h-3.5 w-1 origin-bottom rounded-[1px] transition-transform duration-300 ease-out ${
                    m.hazir ? 'bg-brand' : 'bg-line-strong'
                  } ${inView ? 'scale-y-100' : 'scale-y-0'}`}
                  style={{ transitionDelay: inView ? `${gecikme + 180 + k * 45}ms` : '0ms' }}
                />
              ))}
            </span>
            <span>
              {s.ders} modül · {s.hazir} yazıldı
            </span>
            {etkin && <span className="font-medium text-brand-hover">şu an burada</span>}
          </span>
        </span>
      </button>
    </li>
  );
};

const AsamaBolumu = React.forwardRef<HTMLDetailsElement, { asama: Asama }>(({ asama }, ref) => {
  const s = sayimlar.get(asama.no)!;
  const etkin = asama.no === etkinAsama;
  return (
    <details
      ref={ref}
      id={asamaId(asama.no)}
      open={etkin}
      className="group scroll-mt-[calc(var(--header-h)+24px)] border-b border-line"
    >
      <summary className="grid cursor-pointer list-none grid-cols-[44px_minmax(0,1fr)_24px] items-center gap-x-4 py-5 transition-colors duration-150 ease-in-out hover:bg-wash focus-visible:-outline-offset-2 md:py-6 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className={`text-[28px] leading-none tabular-nums ${etkin ? 'text-brand' : 'text-ink'}`}>
          {asama.no}
        </span>
        <span className="min-w-0">
          <span className="block text-lg font-semibold leading-snug md:text-xl">
            <span className="sr-only">Aşama {asama.no}: </span>
            {asama.ad}
          </span>
          <span className="mt-1 block text-[15px] text-muted">
            {s.ders} ders · {s.hazir} yazıldı · {s.yayimlanan} Medium yazısı
          </span>
        </span>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className="text-soft transition-transform duration-300 ease-in-out group-open:rotate-180"
        />
      </summary>

      <div className="pb-8 md:pl-[60px]">
        <p>
          <External href={asama.dizin} className={inlineLink}>
            Aşama {asama.no} sayfası: dersler ve işlenen konuların tamamı
            <ArrowUpRight size={15} aria-hidden="true" className="flex-none" />
            <span className="sr-only">(yeni sekmede açılır)</span>
          </External>
        </p>
        <ol className="mt-3 border-t border-ink">
          {asama.moduller.map((modul) => {
            const no = dersNo(asama.no, modul.no);
            const yazi = medium[no];
            return (
              <li key={modul.no} className="border-b border-line py-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                  <div className="flex min-w-0 items-baseline gap-3 sm:flex-1">
                    <span className="w-9 shrink-0 font-mono text-sm tabular-nums text-muted">{no}</span>
                    <h3 className={`font-semibold ${modul.hazir ? 'text-ink' : 'text-muted'}`}>{modul.ad}</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 pl-12 text-[15px] sm:pl-0">
                    {modul.hazir ? (
                      <>
                        <External href={modul.sayfa} className={inlineLink} label={`${no} ${modul.ad}: etkileşimli ders (yeni sekmede açılır)`}>
                          Ders
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </External>
                        {yazi ? (
                          <External href={yazi} className={inlineLink} label={`${no} ${modul.ad}: Medium yazısı (yeni sekmede açılır)`}>
                            Medium
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </External>
                        ) : (
                          <span className="inline-flex min-h-[44px] items-center text-muted">Medium: yakında</span>
                        )}
                      </>
                    ) : (
                      <span className="inline-flex min-h-[44px] items-center text-muted">hazırlanıyor</span>
                    )}
                  </div>
                </div>
                <p className="mt-1 pl-12 text-muted">
                  <span className="sr-only">İşlenen konular: </span>
                  {modul.bolumler.join(' · ')}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </details>
  );
});
AsamaBolumu.displayName = 'AsamaBolumu';

const Dersler: React.FC = () => {
  const bolumler = useRef(new Map<number, HTMLDetailsElement>());

  // Kutuya tıklayınca aşama açılır, görünür olur ve odak başlığına geçer.
  const ac = (no: number) => {
    const el = bolumler.current.get(no);
    if (!el) return;
    el.open = true;
    el.scrollIntoView({ behavior: motionAllowed() ? 'smooth' : 'auto', block: 'start' });
    el.querySelector('summary')?.focus({ preventScroll: true });
  };

  return (
    <div className="wrap pt-12 md:pt-20">
      <Reveal as="header" className="max-w-[760px]">
        <h1 className="text-display font-semibold">{kurs.ad}</h1>
        <p className="mt-6 text-lead text-muted">{kurs.tanim}</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {[
            { href: kurs.site, ad: 'Kurs sitesi' },
            { href: kurs.yolHaritasi, ad: 'Yol haritası' },
            { href: kurs.medium, ad: 'Medium profili' },
          ].map((l, i) => (
            <li key={l.href}>
              <External href={l.href} className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'} btn-sm`}>
                {l.ad}
                <ArrowUpRight size={15} className="nudge-ur" aria-hidden="true" />
                <span className="sr-only">(yeni sekmede açılır)</span>
              </External>
            </li>
          ))}
        </ul>
      </Reveal>

      <section aria-labelledby="ilerleme" className="mt-16 grid gap-8 border-t border-line pt-10 md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20">
        <div>
          <h2 id="ilerleme" className="section-title">
            İlerleme
          </h2>
          <p className="mt-3 max-w-[460px] text-muted">
            {asamalar.length} aşama, {genel.ders} ders, {konuSayisi} konu. Her ders bir modülün bütün konularını tek anlatımda
            işler ve tek Medium yazısıdır.
          </p>
        </div>
        <div className="space-y-6 lg:pt-2">
          <Ilerleme etiket="Ders yazıldı" deger={genel.hazir} toplam={genel.ders} />
          <Ilerleme etiket="Medium yazısı yayımlandı" deger={genel.yayimlanan} toplam={genel.ders} />
        </div>
      </section>

      <section aria-labelledby="asamalar" className="mt-20 md:mt-28">
        <Reveal className="section-head">
          <div>
            <h2 id="asamalar" className="section-title">
              Aşamalar
            </h2>
            <p className="section-lead">Sıra önerilen çalışma sırasıdır. Bir aşamayı seç ya da aşağıda başlığına tıklayıp aç.</p>
          </div>
        </Reveal>

        <ul className="grid grid-cols-1 border-l border-t border-line md:grid-cols-2 lg:grid-cols-3">
          {asamalar.map((a, i) => (
            <Kutu key={a.no} asama={a} index={i} onAc={ac} />
          ))}
        </ul>

        <div className="mt-16 border-t border-ink md:mt-20">
          {asamalar.map((a) => (
            <AsamaBolumu
              key={a.no}
              asama={a}
              ref={(el) => {
                if (el) bolumler.current.set(a.no, el);
                else bolumler.current.delete(a.no);
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dersler;

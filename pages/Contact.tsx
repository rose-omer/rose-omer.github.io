import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { portfolioData } from '../data';
import Reveal from '../components/Reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mailto';
type Field = 'name' | 'email' | 'subject' | 'message';
type Errors = Partial<Record<Field, string>>;

const { email, phone, location, github, linkedin, medium, cvUrl, formEndpoint: endpoint } = portfolioData;
const FIELDS: Field[] = ['name', 'email', 'subject', 'message'];

const EMPTY: Record<Field, string> = {
  name: 'Adınızı yazın.',
  email: 'E-posta adresinizi yazın.',
  subject: 'Konuyu yazın.',
  message: 'Mesajınızı yazın.',
};

// Alanın hatasını döner; geçerliyse boş.
const check = (field: Field, value: string) => {
  const v = value.trim();
  if (!v) return EMPTY[field];
  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Geçerli bir e-posta adresi yazın.';
  return '';
};

// Ziyaretçinin e-posta uygulamasını hazır mesajla açar.
const openMail = (data: FormData) => {
  const subject = String(data.get('subject') ?? '');
  const body = `${data.get('message') ?? ''}\n\n${data.get('name') ?? ''}\n${data.get('email') ?? ''}`;
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

// Pano API'si yoksa (http, eski tarayıcı) gizli metin alanıyla kopyalar.
const legacyCopy = (text: string) => {
  const t = document.createElement('textarea');
  t.value = text;
  t.setAttribute('readonly', '');
  t.style.cssText = 'position:fixed;top:0;opacity:0';
  document.body.appendChild(t);
  t.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  t.remove();
  return ok;
};

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

const channels = [
  { label: 'GitHub', text: bare(github), href: github },
  { label: 'LinkedIn', text: bare(linkedin), href: linkedin },
  ...(medium ? [{ label: 'Medium', text: bare(medium), href: medium }] : []),
];

const inputBase =
  'block w-full rounded-[10px] border bg-white px-4 text-base text-ink placeholder:text-soft transition-colors duration-150 ease-in-out focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand';

// Etiket, alan ve satır içi hata iletisi.
const FieldShell: React.FC<{ id: Field; label: string; error?: string; children: React.ReactNode }> = ({
  id,
  label,
  error,
  children,
}) => (
  <div>
    <label htmlFor={id} className="mb-2 block font-medium">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 text-[15px] text-red-700">
        {error}
      </p>
    )}
  </div>
);

const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [copy, setCopy] = useState<'idle' | 'ok' | 'fail'>('idle');
  const copyTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copyMail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = legacyCopy(email);
    setCopy(ok ? 'ok' : 'fail');
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopy('idle'), 2000);
  };

  // Hatalı alan düzeltilince hata hemen kalkar.
  const onFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as Field;
    if (!errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: check(field, e.target.value) || undefined }));
  };

  // Sitenin sunucusu yok: form adresi varsa mesaj Formspree ile gider, yoksa e-posta uygulaması açılır.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const next: Errors = {};
    for (const f of FIELDS) {
      const msg = check(f, String(data.get(f) ?? ''));
      if (msg) next[f] = msg;
    }
    setErrors(next);
    const firstInvalid = FIELDS.find((f) => next[f]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    if (!endpoint) {
      openMail(data);
      setStatus('mailto');
      return;
    }
    setStatus('sending');
    data.set('_subject', `Portfolyo: ${data.get('subject') ?? ''}`);
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      // Yazılanlar formda kalır; ziyaretçi aynı mesajı e-postayla gönderebilir.
      setStatus('error');
    }
  };

  const statusText: Record<Status, string> = {
    idle: endpoint ? 'Mesajınız doğrudan bana ulaşır.' : 'Mesaj, e-posta uygulamanızda hazır olarak açılır.',
    sending: 'Gönderiliyor…',
    sent: 'Mesajınız gönderildi. En kısa sürede dönüş yapacağım.',
    error: 'Mesaj gönderilemedi.',
    mailto: 'E-posta uygulamanız açıldı. Açılmadıysa adrese doğrudan yazabilirsiniz.',
  };

  // Alanın ortak öznitelikleri: hata durumu, hata iletisine bağ, kenar rengi.
  const fieldProps = (f: Field, extra: string) => ({
    id: f,
    name: f,
    required: true,
    onChange: onFieldChange,
    'aria-invalid': errors[f] ? true : undefined,
    'aria-describedby': errors[f] ? `${f}-error` : undefined,
    className: `${inputBase} ${extra} ${errors[f] ? 'border-red-600' : 'border-line-strong hover:border-soft'}`,
  });

  return (
    <>
      {/* İletişim bilgileri */}
      <div className="wrap grid gap-12 pt-12 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:items-end lg:gap-20">
        <Reveal>
          <h1 className="text-display font-semibold">İletişim</h1>
          <p className="mt-4 max-w-[520px] text-lead text-muted">İş ve proje görüşmeleri için en kısa yol e-posta.</p>
          <a
            href={`mailto:${email}`}
            className="group-nudge mt-7 inline-flex min-h-[44px] max-w-full items-center gap-3.5 border-b-2 border-line pb-2.5 text-[clamp(22px,5.6vw,40px)] font-semibold leading-[1.1] tracking-[-0.02em] transition-colors duration-300 ease-in-out [overflow-wrap:anywhere] hover:border-brand hover:text-brand md:mt-10"
          >
            {email}
            <ArrowRight size={28} strokeWidth={1.6} className="nudge-r" aria-hidden="true" />
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={copyMail} className="btn btn-secondary">
              {copy === 'ok' ? (
                <Check size={16} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
              ) : (
                <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
              {copy === 'ok' ? 'Kopyalandı' : copy === 'fail' ? 'Kopyalanamadı' : 'E-postayı kopyala'}
            </button>
            {cvUrl && (
              <a href={cvUrl} download className="btn btn-secondary">
                CV'yi indir <Download size={16} strokeWidth={1.75} className="nudge-d" aria-hidden="true" />
              </a>
            )}
          </div>
          <p className="sr-only" aria-live="polite">
            {copy === 'ok' ? 'Kopyalandı: e-posta adresi panoda.' : copy === 'fail' ? 'Kopyalanamadı. Adresi elle seçin.' : ''}
          </p>
        </Reveal>

        <Reveal delayMs={90}>
          <ul className="border-t border-ink">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group-nudge grid min-h-[56px] grid-cols-[90px_minmax(0,1fr)_20px] items-center gap-4 border-b border-line md:grid-cols-[110px_minmax(0,1fr)_20px]"
                >
                  <span className="text-sm font-semibold text-muted">{c.label}</span>
                  <span className="truncate transition-colors duration-150 ease-in-out group-hover:text-brand">
                    {c.text}
                    <span className="sr-only"> (yeni sekmede açılır)</span>
                  </span>
                  <ArrowUpRight size={16} strokeWidth={1.75} className="nudge-ur text-soft group-hover:text-brand" aria-hidden="true" />
                </a>
              </li>
            ))}
            {phone && (
              <li>
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                  className="group grid min-h-[56px] grid-cols-[90px_minmax(0,1fr)_20px] items-center gap-4 border-b border-line md:grid-cols-[110px_minmax(0,1fr)_20px]"
                >
                  <span className="text-sm font-semibold text-muted">Telefon</span>
                  <span className="tabular-nums transition-colors duration-150 ease-in-out group-hover:text-brand">{phone}</span>
                  <span />
                </a>
              </li>
            )}
            <li className="grid min-h-[56px] grid-cols-[90px_minmax(0,1fr)_20px] items-center gap-4 border-b border-line md:grid-cols-[110px_minmax(0,1fr)_20px]">
              <span className="text-sm font-semibold text-muted">Konum</span>
              <span>{location}</span>
            </li>
          </ul>
        </Reveal>
      </div>

      {/* Mesaj formu */}
      <section aria-labelledby="form-title" className="section wrap">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,640px)] lg:gap-20">
          <Reveal>
            <h2 id="form-title" className="section-title">
              Mesaj gönderin
            </h2>
            <p className="section-lead">Kısa bir not bırakın; en kısa sürede dönüş yapacağım.</p>
          </Reveal>

          <Reveal delayMs={90}>
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-6">
              {/* Bot tuzağı: insan görmez; dolu gelen mesajı Formspree atar. */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="grid gap-6 sm:grid-cols-2">
                <FieldShell id="name" label="Adınız" error={errors.name}>
                  <input {...fieldProps('name', 'h-12')} type="text" autoComplete="name" placeholder="Ahmet Yılmaz" />
                </FieldShell>
                <FieldShell id="email" label="E-posta" error={errors.email}>
                  <input
                    {...fieldProps('email', 'h-12')}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="ornek@eposta.com"
                  />
                </FieldShell>
              </div>
              <FieldShell id="subject" label="Konu" error={errors.subject}>
                <input {...fieldProps('subject', 'h-12')} type="text" placeholder="Proje teklifi hakkında" />
              </FieldShell>
              <FieldShell id="message" label="Mesajınız" error={errors.message}>
                <textarea {...fieldProps('message', 'resize-y py-3')} rows={6} placeholder="Mesajınızı buraya yazın…" />
              </FieldShell>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button type="submit" disabled={status === 'sending'} className="btn btn-primary max-sm:w-full disabled:cursor-wait">
                  {endpoint ? 'Gönder' : 'E-posta ile gönder'}
                  <ArrowRight size={16} strokeWidth={1.75} className="nudge-r" aria-hidden="true" />
                </button>
                <p
                  role="status"
                  className={`text-[15px] ${status === 'sent' ? 'text-green-700' : status === 'error' ? 'text-red-700' : 'text-muted'}`}
                >
                  {statusText[status]}
                  {status === 'error' && (
                    <>
                      {' '}
                      <button
                        type="button"
                        onClick={() => formRef.current && openMail(new FormData(formRef.current))}
                        className="inline-flex min-h-[44px] items-center font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
                      >
                        E-posta uygulamasında aç
                      </button>
                    </>
                  )}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Contact;

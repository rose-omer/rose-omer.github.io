import React, { useEffect, useRef } from 'react';
import { Maximize2, X } from 'lucide-react';

interface ImageLightboxProps {
  src: string;
  alt: string;
  children: React.ReactNode; // küçük görünüm; tıklanınca büyük görsel açılır
}

// Yerel <dialog>: odak içeride kalır, Esc kapatır, kaydırma kilitlenir; kapanınca odak düğmeye döner.
const ImageLightbox: React.FC<ImageLightboxProps> = ({ src, alt, children }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = () => dialogRef.current?.close();

  const open = () => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    document.documentElement.classList.add('scroll-lock');
    d.showModal();
  };

  // Kapanış (Esc, düğme, arka plan): kilit kalkar, odak açan düğmeye döner.
  // `close` olayı her ortamda güvenilir gelmediği için `open` özniteliği izlenir.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const mo = new MutationObserver(() => {
      if (d.open) return;
      document.documentElement.classList.remove('scroll-lock');
      triggerRef.current?.focus({ preventScroll: true });
    });
    mo.observe(d, { attributes: true, attributeFilter: ['open'] });
    return () => {
      mo.disconnect();
      // Sayfa açıkken kapanırsa kilit kalmasın.
      document.documentElement.classList.remove('scroll-lock');
    };
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="group relative block w-full cursor-zoom-in rounded-[12px] text-left"
        aria-label={`${alt}: büyüt`}
      >
        {children}
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium text-ink shadow-tab opacity-0 transition-opacity duration-150 ease-in-out group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <Maximize2 size={14} /> Büyüt
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClick={(e) => {
          // Yalnız boş alana (arka plana) tıklayınca kapanır.
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-[92vh] max-w-[95vw] overflow-visible bg-transparent p-0 backdrop:bg-ink/75 open:motion-safe:animate-zoom-in"
      >
        <img
          src={src}
          alt={alt}
          className="block max-h-[88vh] max-w-[calc(95vw-8px)] rounded-[12px] border border-line bg-white object-contain"
        />
        <button
          type="button"
          onClick={close}
          className="absolute -right-2 -top-2 inline-grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink shadow-tab transition-colors duration-150 ease-in-out hover:bg-wash sm:-right-4 sm:-top-4"
          aria-label="Kapat"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
};

export default ImageLightbox;

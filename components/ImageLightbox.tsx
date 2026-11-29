import React, { useRef } from 'react';
import { Maximize2, X } from 'lucide-react';

interface ImageLightboxProps {
  src: string;
  alt: string;
  children: React.ReactNode; // küçük görünüm; tıklanınca büyük görsel açılır
}

// Yerel <dialog>: odak içeride kalır, Esc kapatır, odak açan düğmeye döner.
const ImageLightbox: React.FC<ImageLightboxProps> = ({ src, alt, children }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="group relative block w-full rounded-2xl text-left cursor-zoom-in"
        aria-label={`${alt}: büyüt`}
      >
        {children}
        <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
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
        className="m-auto max-w-[95vw] max-h-[92vh] overflow-visible bg-transparent p-0 backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm open:motion-safe:animate-zoom-in"
      >
        <img src={src} alt={alt} className="block max-w-[95vw] max-h-[88vh] rounded-xl border border-slate-700 object-contain" />
        <button
          type="button"
          onClick={close}
          className="absolute -top-3 -right-3 rounded-full bg-slate-800 border border-slate-600 p-2 text-slate-200 hover:bg-slate-700 hover:text-white"
          aria-label="Kapat"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
};

export default ImageLightbox;

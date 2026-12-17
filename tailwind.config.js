/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './{components,pages,hooks,utils}/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Tema: beyaz zemin, mürekkep metin, tek mavi vurgu
        ink: '#111827',
        muted: '#4B5563', // ikincil metin
        soft: '#6B7280', // yalnız 18px üstü ya da metin dışı
        line: { DEFAULT: '#E5E7EB', strong: '#D1D5DB' },
        wash: '#F9FAFB',
        brand: { DEFAULT: '#2563EB', hover: '#1D4ED8', tint: '#EFF6FF' },
        // Eski adlar: sayfalar yeniden boyanana kadar derlensin
        primary: '#2563EB',
        secondary: '#F9FAFB',
        accent: '#111827',
      },
      fontFamily: {
        sans: ['"Geist Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', '"Cascadia Mono"', 'Consolas', 'monospace'],
      },
      fontSize: {
        // Başlık ölçüleri (akışkan)
        display: ['clamp(2.25rem, 1.2rem + 3.75vw, 4.125rem)', { lineHeight: '1.04', letterSpacing: '-0.032em' }],
        title: ['clamp(1.875rem, 1.25rem + 1.5vw, 2.375rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        lead: ['clamp(1.0625rem, 1rem + 0.5vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      maxWidth: { wrap: '1200px' },
      boxShadow: {
        hairline: '0 1px 2px rgba(17,24,39,.04), 0 6px 16px -10px rgba(17,24,39,.16)',
        raise: '0 14px 30px -16px rgba(17,24,39,.24), 0 2px 6px -2px rgba(17,24,39,.06)',
        tab: '0 1px 2px rgba(17,24,39,.08), 0 1px 1px rgba(17,24,39,.04)',
        drawer: '-16px 0 40px -20px rgba(17,24,39,.28)',
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)',
        'in-out': 'var(--ease-in-out)',
        in: 'var(--ease-in)',
      },
      transitionDuration: { 600: '600ms' },
      keyframes: {
        'page-in': { from: { opacity: '0', transform: 'translate3d(0,8px,0)' }, to: { opacity: '1', transform: 'none' } },
        rise: { from: { opacity: '0', transform: 'translate3d(0,14px,0)' }, to: { opacity: '1', transform: 'none' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'zoom-in': { from: { opacity: '0', transform: 'scale(0.96)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        'page-in': 'page-in var(--dur-2) var(--ease-out) both',
        rise: 'rise var(--dur-3) var(--ease-out) both',
        'fade-in': 'fade-in var(--dur-2) var(--ease-in-out) both',
        'zoom-in': 'zoom-in 200ms var(--ease-out)',
      },
    },
  },
  plugins: [],
};

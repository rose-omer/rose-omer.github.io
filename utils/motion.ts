// Hareket efektleri ziyaretçinin ayarına uyar.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

// Ziyaretçi azaltılmış hareket istemiyorsa true.
export const motionAllowed = () => !reducedMotion.matches;

// Fareye bağlı efektler: dokunmatik ekranda ve azaltılmış harekette kapalı.
export const pointerEffectsAllowed = () => motionAllowed() && finePointer.matches;

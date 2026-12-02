/** Kurs: Derin Öğrenme Türkçe. Ders listesi dersler.ts'te (üretilir); bu dosya elle düzenlenir. */
export const kurs = {
  ad: "Derin Öğrenme Türkçe",
  tanim: "Makine öğrenmesi, yapay zekâ ve görüntü işleme için ileri düzey, Türkçe, baştan anlatan ders dizisi.",
  site: "https://rose-omer.github.io/ml-yol-haritasi/",
  yolHaritasi: "https://github.com/rose-omer/ml-yol-haritasi",
  medium: "https://medium.com/@omersofware",
};

/** Şu an çalışılan aşama; sayfada açık gelir. */
export const etkinAsama = 3;

/**
 * Yayımlanmış Medium yazıları. Her modül tek yazıdır; anahtar modül numarasıdır ("aşama.modül", ör. "3.2").
 * Yeni yazı çıkınca tek satır ekle: "3.2": "https://medium.com/p/...",
 */
export const medium: Record<string, string> = {
  "3.1": "https://medium.com/p/4f69d8aab8e8",
  "3.2": "https://medium.com/p/1f116f01c7df",
  "3.3": "https://medium.com/p/03bce7d416da",
  "3.4": "https://medium.com/p/4fdb98684003",
  "3.5": "https://medium.com/p/bb9e99aeb4b9",
};

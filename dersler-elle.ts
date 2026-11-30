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
export const medium: Record<string, string> = {};

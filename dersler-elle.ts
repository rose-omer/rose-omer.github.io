import { MediumParca } from "./types";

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
 * Yayımlanmış Medium parçaları. Anahtar ders numarasıdır ("aşama.sıra", ör. "3.04").
 * Yeni yazı çıkınca ilgili satıra tek öğe ekle: { parca: 2, url: "https://medium.com/p/..." }
 */
export const medium: Record<string, MediumParca[]> = {
  "3.01": [
    { parca: 1, url: "https://medium.com/p/bdb21e304474" },
    { parca: 2, url: "https://medium.com/p/94fd13cf9217" },
  ],
  "3.02": [
    { parca: 1, url: "https://medium.com/p/eeef4b040aa7" },
    { parca: 2, url: "https://medium.com/p/68592abf9741" },
  ],
  "3.03": [{ parca: 1, url: "https://medium.com/p/d53591667104" }],
};

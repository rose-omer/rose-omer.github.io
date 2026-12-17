# Tasarım: Türün standardı

Geliştirici portfolyolarının beklenen düzeni, en iyi işçilikle (Linear / Vercel / Stripe düzeyi). Ürün bilgisi: `PRODUCT.md`.

## Renk
| Ad | Değer | Kullanım |
|---|---|---|
| zemin | #FFFFFF | Sayfa |
| `ink` | #111827 | Ana metin |
| `muted` | #4B5563 | İkincil metin |
| `soft` | #6B7280 | Yalnız 16 px ve üstü ya da metin dışı |
| `line` / `line-strong` | #E5E7EB / #D1D5DB | Çizgi, çerçeve |
| `wash` | #F9FAFB | İkinci yüzey |
| `brand` | #2563EB (üzerine gelince #1D4ED8, açık ton #EFF6FF) | Tek vurgu: birincil eylem, etkin durum, ilerleme |

Kaynak: `tailwind.config.js`. Metin kontrastı en az 4.5:1.

## Yazı
- Geist Sans: başlık, gövde, arayüz.
- Geist Mono: küçük etiket, sayı.
- İkisi de `@fontsource` paketinden, site içinden yüklenir (latin ve latin-ext).
- Gövde en az 16 px. Boyutlar: `text-display`, `text-title`, `text-lead`.

## Düzen
- Kap: `wrap`. Bölüm: `Section` bileşeni (`components/Section.tsx`).
- Yapışkan üst çubuk: 8 px kaydırınca çizgi ve hafif gölge alır. Etkin sayfa kayan alt çizgiyle gösterilir.
- Projeler: ilk 4 proje büyük, kalanlar hizalı satır. Tıklayınca yan panel açılır (`ProjectDrawer`).

## Hareket
- Değişkenler `index.css` içinde: `--ease-out` (expo), `--ease-in-out`, `--dur-1` 150 ms, `--dur-2` 300 ms, `--dur-3` 600 ms.
- Açılış (yaklaşık 900 ms): rol satırı, başlık sözcükleri, destek cümlesi ve düğmeler sırayla yükselir, sonra proje görselleri gelir.
- Kaydırma: bölümler bir kez belirir (`Reveal`). Zaman çizgisi aşağı doğru çizilir. Ders çizgileri sırayla dolar.
- Süzgeç geçişi View Transitions ile, desteklemeyen tarayıcıda FLIP ile.
- Yalnız transform ve opacity canlandırılır. Azaltılmış harekette her şey son hâliyle durur.

## Bileşen sınıfları
- Düğme: `btn btn-primary`, `btn btn-secondary`, `btn-sm`.
- Bağlantı: `link-arrow`.
- Etiket: `tag`, `tag-list`.
- Bölüm başlığı: `section-head`, `eyebrow`, `section-title`, `section-lead`.
- Dokunma hedefi en az 44 px.

## Yasak
Gradyan metin, cam efekti, renkli kare içinde ikon, istatistik sayı ızgarası, sekme/zıplama eğrisi, yüzdeli yetenek çubuğu, İyex ürünlerinin ekran görüntüsü (İyex işleri yalnız soyut akış şemasıyla gösterilir).

# Tasarım: Eğri Kat

Site, tek bir eğri katla yükselen kâğıt kabuğun teknik çizimi gibi kurulur. Bu dosya kalıcı görsel kararları tutar. Ürün bilgisi: `PRODUCT.md`.

## Renk
| Ad | Değer | Kullanım |
|---|---|---|
| `paper` | #F3F1EC | Zemin (hafif lif dokusu) |
| `paper-deep` | Tailwind ayarında | İkinci yüzey |
| `ink` | #2A2A2A | Ana metin, pergel yayı |
| `ink-soft` | #535353 | İkincil metin |
| `graphite` | #6E6E6E | Yalnız gölge ve çizgi; metinde kullanılmaz |
| `vermilion` | #C8361D | Yalnız etkin durum ve birincil eylem |

- Kaynak: `tailwind.config.js`.
- Metin kontrastı en az 4.5:1. Metin için `ink` ya da `ink-soft` kullanılır.

## Yazı
- Barlow (300–700): başlık, gövde, arayüz.
- JetBrains Mono (400–500): levha numarası, ölçü, şekil etiketi.
- İkisi de `@fontsource` paketinden, site içinden yüklenir (latin ve latin-ext).
- Gövde en az 16 px.

## Düzen
- Her bölüm numaralı levhadır: `LEVHA 0N` (`components/Plate.tsx`).
- Sayfayı bir pergel yayı yönlendirir (`components/CompassArc.tsx`). Dar ekranda levha yayı gizlenir.
- Şekiller "Şekil N.M" diye numaralanır.
- Ana sayfa imzası: eğri katlı kabuk (`components/CreaseShell.tsx`) ve kılavuz çizgileri (`components/LeaderLine.tsx`).

## Hareket
- Değişkenler `index.css` içinde: `--ease-out` (expo), `--ease-in-out`, `--dur-1` 160 ms, `--dur-2` 320 ms, `--dur-3` 700 ms.
- Açılış: yay çizilir, kabuk katlanır, kılavuz çizgileri çizilir, yazılar sırayla yükselir, ölçüler sayar.
- Kaydırma: levhalar bir kez belirir (`components/Reveal.tsx`); kabuk kaydırınca açılır, imleçle en çok 4° eğilir.
- Yalnız transform, opacity ve stroke-dashoffset canlandırılır.
- Azaltılmış harekette her şey son hâliyle durur.

## Bileşen sınıfları
- Düğme: `btn btn-primary` (vermilyon, katlı köşe), `btn btn-secondary` (mürekkep çerçeve), `btn-link` (eğri alt çizgi).
- Alt çizgi: `crease-underline` (etkin bağlantı), `line-draw`.
- Etiket: `plate-label`.
- Dokunma hedefi en az 44 px.

## Yasak
Gradyan metin, cam efekti, renkli kare içinde ikon, sekme/zıplama eğrisi, yüzdeli yetenek çubuğu, İyex ürünlerinin görseli.

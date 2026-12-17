# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Birincil: işe alımcı ve işveren. Yeni mezun ama aktif çalışan bir yapay zekâ / görüntü işleme mühendisini değerlendiriyor. Bakacağı şey: kim, ne yaptı, ne ölçtü, nasıl ulaşırım, CV.
- İkincil: projelere ve derslere bakan geliştirici ve öğrenci topluluğu (Dersler sayfası, GitHub depoları).

## Product Purpose
Kişisel tanıtım ve iş arama sitesi. Sahibini tanıtır, projelerini gösterir, iletişime ve CV indirmeye götürür. Başarı: ziyaretçi birkaç saniyede kişiyi ve uzmanlığını anlar, en güçlü işi görür, iletişime geçer ya da CV indirir.

## Positioning
Derin öğrenme modellerini sahada, kapalı ağda çalışan ürünlere dönüştüren yeni mezun mühendis. Okul projesiyle yetinmeyen, ölçülmüş sonuçla konuşan biri: İyex Teknoloji'de iki endüstriyel ürün (YOLO tabanlı video yönetim sistemi, günde ~1.200 lastik okuyan OCR sistemi).

## Operating Context
- Ziyaretçi bağlantıyı CV'den, LinkedIn'den ya da GitHub'dan açar; masaüstü ve mobil.
- Site dili Türkçe.
- Yayın: GitHub Pages (`rose-omer.github.io`), `main` dalına birleştirme canlıya çıkar.

## Capabilities and Constraints
- Sayfalar: Ana Sayfa, Hakkımda, Projeler, Proje Detayı, Dersler, İletişim, 404.
- Mevcut yığın: React 18 + Vite + Tailwind, HashRouter, statik yayın.
- İyex işleri (IyexVMS, Lastiksayar) projeler bölümünde kısa açıklama, teknoloji listesi ve akış şemasıyla gösterilir; ekran görüntüsü, müşteri ya da saha bilgisi yok.
- İletişim formunun uç noktası boş; gönderim e-posta uygulamasını açar.
- Sohbet (Gemini) widget'ı isteğe bağlı; korunması şart değil.
- Üçüncü kişilerin (referanslar) iletişim bilgisi yayımlanmaz.

## Brand Commitments
- Dersler sayfası (aşama.modül düzeni ve içeriği) korunur.
- "OmerKSoft" adı, koyu tema ve mevcut renkler bağlayıcı değil; kullanıcı mevcut renkleri beğenmiyor, değişecek.
- Ses: sade Türkçe, ölçülmüş sonuç, sınırları açık söyleyen dil.

## Evidence on Hand
- Profil, deneyim, eğitim, projeler, sertifikalar: `data.ts`.
- Dersler içeriği: `dersler.ts`, `dersler-elle.ts`.
- Proje görselleri: `public/projects/`; CV: `public/cv/Omer-Faruk-Kose-CV.pdf`; OG görseli: `public/og-image.png`.
- Ölçümler: günde ~1.200 lastik, %94–96 OCR, 3 sahada çalışan video sistemi.
- İyex işleri (IyexVMS, Lastiksayar): kısa açıklama, teknoloji listesi ve akış şeması (`data.ts`, `components/PipelineDiagram.tsx`).
- Yok: İyex ürünlerinin ekran görüntüsü, müşteri ya da saha bilgisi, müşteri yorumu. Bunlar uydurulmaz.

## Product Principles
1. İş önce gelir: en güçlü kanıt ilk ekranlarda görünür.
2. Ölçülmüş sonuç konuşur; uydurma ölçü (yüzdeli yetenek gibi) kullanılmaz.
3. Gizli iş gizli kalır: İyex işleri (IyexVMS, Lastiksayar) projeler bölümünde kısa açıklama, teknoloji listesi ve akış şemasıyla gösterilir; ekran görüntüsü, müşteri ya da saha bilgisi yok.
4. İletişim ve CV her sayfadan bir adımda ulaşılır.

## Accessibility & Inclusion
WCAG 2.1 AA: metin kontrastı en az 4.5:1, dokunma hedefi 44 px, hareket azaltma tercihine uyum.

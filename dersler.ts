import { Asama, Modul } from "./types";

/** Kurs: Derin Öğrenme Türkçe. Kaynak: ml-yol-haritasi deposu (asama-3/MUFREDAT.md). */
export const kurs = {
  ad: "Derin Öğrenme Türkçe",
  tanim: "Makine öğrenmesi, yapay zekâ ve görüntü işleme için ileri düzey, Türkçe, baştan anlatan ders dizisi.",
  yolHaritasi: "https://github.com/rose-omer/ml-yol-haritasi",
  asama3Dizin: "https://rose-omer.github.io/ml-yol-haritasi/asama-3/index.html",
  medium: "https://medium.com/@omersofware",
};

/** Tam ders bağlantısının kökü; dosya adı derse eklenir. */
export const dersKoku = "https://rose-omer.github.io/ml-yol-haritasi/asama-3/lessons/";

/**
 * Yeni Medium yazısı çıkınca ilgili dersin `medium` listesine tek satır ekle:
 *   { parca: 3, url: "https://medium.com/p/..." }
 * Dersler numarasız tutulur; numara (3.01 ...) sıradan hesaplanır.
 */
export const asama3: Modul[] = [
  {
    ad: "Yapı taşları",
    dersler: [
      { dosya: "0001-noron-ve-dogrusal-katman.html", ad: "Nöron ve doğrusal katman", medium: [{ parca: 1, url: "https://medium.com/p/bdb21e304474" }, { parca: 2, url: "https://medium.com/p/94fd13cf9217" }] },
      { dosya: "0002-aktivasyon-fonksiyonlari.html", ad: "Aktivasyon fonksiyonları", medium: [{ parca: 1, url: "https://medium.com/p/eeef4b040aa7" }, { parca: 2, url: "https://medium.com/p/68592abf9741" }] },
      { dosya: "0003-kayip-fonksiyonlari.html", ad: "Kayıp fonksiyonları ve olabilirlik", medium: [{ parca: 1, url: "https://medium.com/p/d53591667104" }] },
      { dosya: "0004-turev-zincir-kurali-hesap-grafi.html", ad: "Türev, zincir kuralı ve hesap grafı", medium: [] },
    ],
  },
  {
    ad: "Geri yayılım",
    dersler: [
      { dosya: "0005-otomatik-turev-sifirdan.html", ad: "Otomatik türev motorunu sıfırdan yazmak", medium: [] },
      { dosya: "0006-matris-biciminde-geri-yayilim.html", ad: "Matris biçiminde geri yayılım", medium: [] },
      { dosya: "0007-softmax-capraz-entropi-gradyani.html", ad: "Softmax ve çapraz entropinin gradyanı", medium: [] },
      { dosya: "0008-mlp-sifirdan-egitim.html", ad: "MLP'yi sıfırdan eğitmek", medium: [] },
    ],
  },
  {
    ad: "Optimizasyon",
    dersler: [
      { dosya: "0009-gradyan-inisi-sgd-mini-batch.html", ad: "Gradyan inişi, SGD ve mini-batch", medium: [] },
      { dosya: "0010-momentum-nesterov.html", ad: "Momentum ve Nesterov", medium: [] },
      { dosya: "0011-rmsprop-adam.html", ad: "AdaGrad, RMSProp ve Adam", medium: [] },
      { dosya: "0012-adamw-agirlik-sonumu.html", ad: "Ağırlık sönümü ve AdamW", medium: [] },
      { dosya: "0013-ogrenme-orani-cizelgeleri.html", ad: "Öğrenme oranı çizelgeleri ve warmup", medium: [] },
    ],
  },
  {
    ad: "Eğitimi kararlı kılmak",
    dersler: [
      { dosya: "0014-kaybolan-patlayan-gradyan.html", ad: "Kaybolan ve patlayan gradyan", medium: [] },
      { dosya: "0015-ilklendirme-xavier-kaiming.html", ad: "İlklendirme: Xavier ve Kaiming", medium: [] },
      { dosya: "0016-batchnorm.html", ad: "Batch Normalization", medium: [] },
      { dosya: "0017-layernorm-groupnorm-rmsnorm.html", ad: "LayerNorm, GroupNorm ve RMSNorm", medium: [] },
      { dosya: "0018-artik-baglantilar.html", ad: "Artık bağlantılar", medium: [] },
      { dosya: "0019-gradyan-kirpma.html", ad: "Gradyan kırpma", medium: [] },
    ],
  },
  {
    ad: "Genelleme",
    dersler: [
      { dosya: "0020-asiri-ogrenme-bias-variance-double-descent.html", ad: "Aşırı öğrenme, bias-variance ve double descent", medium: [] },
      { dosya: "0021-duzenlilestirme.html", ad: "Düzenlileştirme: L2, dropout, label smoothing, early stopping", medium: [] },
      { dosya: "0022-veri-artirma.html", ad: "Veri artırma: mixup, CutMix, RandAugment", medium: [] },
      { dosya: "0023-kayip-yuzeyi-keskinlik-grokking.html", ad: "Kayıp yüzeyi: keskinlik, SAM, grokking, lottery ticket", medium: [] },
    ],
  },
  {
    ad: "PyTorch ve eğitim pratiği",
    dersler: [
      { dosya: "0024-pytorch-tensor-ve-autograd.html", ad: "PyTorch tensörü ve autograd iç yapısı", medium: [] },
      { dosya: "0025-module-dataloader-egitim-dongusu.html", ad: "nn.Module, DataLoader ve eğitim döngüsü", medium: [] },
      { dosya: "0026-egitim-recetesi-hata-ayiklama.html", ad: "Eğitim reçetesi ve hata ayıklama", medium: [] },
      { dosya: "0027-amp-karisik-duyarlik.html", ad: "Karışık duyarlık (AMP)", medium: [] },
      { dosya: "0028-performans-torch-compile.html", ad: "Performans: profil çıkarma, bellek biçimi, torch.compile", medium: [] },
      { dosya: "0029-cok-gpu-ddp.html", ad: "Çok GPU'lu eğitim: DDP", medium: [] },
      { dosya: "0030-deney-takibi-yeniden-uretilebilirlik.html", ad: "Deney takibi ve yeniden üretilebilirlik", medium: [] },
    ],
  },
];

/** Henüz yayımlanmamış aşamalar; yalnız ad. */
export const digerAsamalar: Asama[] = [
  { no: 1, ad: "Matematik ve teori" },
  { no: 2, ad: "Klasik ML derinlemesine" },
  { no: 4, ad: "Görüntü işleme ve geometrik görü" },
  { no: 5, ad: "Modern bilgisayarlı görü" },
  { no: 6, ad: "Üretken modeller ve 3B görü" },
  { no: 7, ad: "Transformer, LLM ve görü-dil modelleri" },
  { no: 8, ad: "Üretim, hız ve ML sistemleri" },
  { no: 9, ad: "Araştırma becerisi ve teknik yazarlık" },
];

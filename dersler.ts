// Bu dosya üretilir; elle düzenleme. Kaynak: ml-yol-haritasi deposu, asama-N/MUFREDAT.md.
// Yeniden üretmek için: python araclar/dersler_ts_uret.py <portfolyo_deposu>
// Kurs bilgisi ve Medium bağlantıları: dersler-elle.ts
import { Asama } from "./types";

export const asamalar: Asama[] = [
  {
    "no": 1,
    "ad": "Matematik ve teori",
    "moduller": [
      {
        "no": 1,
        "ad": "Lineer cebir: türev, ayrışım ve sayısal hesap",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-1/modul-1.html",
        "hazir": false,
        "bolumler": [
          "Matris türevi ve diferansiyel yöntem",
          "Özayrışım, SVD ve düşük rütbe yaklaşımı",
          "PCA: özdeğerler neden varyansı gösterir",
          "Kayan nokta, koşul sayısı ve en küçük kareler",
          "Proje: güç yinelemesiyle SVD ve sıkıştırma"
        ]
      },
      {
        "no": 2,
        "ad": "Olasılık, çıkarım ve bilgi kuramı",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-1/modul-2.html",
        "hazir": false,
        "bolumler": [
          "Bilgi kuramı: entropi, KL ve karşılıklı bilgi",
          "En büyük olabilirlik ve MAP",
          "Bayes çıkarımı ve yaklaşık çıkarım"
        ]
      },
      {
        "no": 3,
        "ad": "Konveks optimizasyon ve SGD kuramı",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-1/modul-3.html",
        "hazir": false,
        "bolumler": [
          "Konveks optimizasyon, dualite ve KKT",
          "Gradyan inişi ve SGD dinamiği",
          "Proje: lojistik regresyonda öğrenme oranı ve batch taraması"
        ]
      },
      {
        "no": 4,
        "ad": "İstatistiksel öğrenme kuramı",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-1/modul-4.html",
        "hazir": false,
        "bolumler": [
          "PAC öğrenme ve VC boyutu",
          "Rademacher karmaşıklığı ve interpolasyon",
          "Proje: rastgele özniteliklerle double descent"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-1/"
  },
  {
    "no": 2,
    "ad": "Klasik ML derinlemesine",
    "moduller": [
      {
        "no": 1,
        "ad": "Doğrusal modeller ve düzenlileştirme",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/modul-1.html",
        "hazir": false,
        "bolumler": [
          "Doğrusal regresyonun istatistiksel modeli",
          "Ridge, lasso ve elastic net",
          "Lojistik regresyon ve genelleştirilmiş doğrusal modeller"
        ]
      },
      {
        "no": 2,
        "ad": "Ağaçlar ve topluluk yöntemleri",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/modul-2.html",
        "hazir": false,
        "bolumler": [
          "Karar ağaçları: CART",
          "Bagging ve rastgele orman",
          "Gradient boosting: fonksiyon uzayında gradyan inişi",
          "XGBoost: ikinci dereceden amaç ve bölme",
          "LightGBM ve CatBoost",
          "Proje: gradient boosting'i sıfırdan yazmak"
        ]
      },
      {
        "no": 3,
        "ad": "Değerlendirme, kalibrasyon ve veri sızıntısı",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/modul-3.html",
        "hazir": false,
        "bolumler": [
          "Sınıflandırma metrikleri ve uygun skor kuralları",
          "Veri sızıntısı ve doğru veri bölme",
          "Kalibrasyon: ECE, reliability diyagramı, sıcaklık ölçeklemesi",
          "Proje: sızıntılı ve temiz boru hattı",
          "Proje: ikili sınıflandırıcıda kalibrasyon"
        ]
      },
      {
        "no": 4,
        "ad": "Çekirdek yöntemleri, Gauss süreçleri ve hiperparametre arama",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/modul-4.html",
        "hazir": false,
        "bolumler": [
          "Çekirdek hilesi ve RKHS",
          "Destek vektör makineleri",
          "Gauss süreçleri: posterior ve belirsizlik",
          "Hiperparametre arama: rastgele, Bayesçi ve Hyperband"
        ]
      },
      {
        "no": 5,
        "ad": "Olasılıksal grafik modeller, kümeleme ve gömme görselleştirme",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/modul-5.html",
        "hazir": false,
        "bolumler": [
          "Bayes ağları ve koşullu bağımsızlık",
          "Değişken eliminasyonu ve inanç yayılımı",
          "Kümeleme: k-means, GMM ve EM",
          "t-SNE ve UMAP ile gömme görselleştirme"
        ]
      },
      {
        "no": 6,
        "ad": "Tabular derin öğrenme karşılaştırması ve nedensellik",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/modul-6.html",
        "hazir": false,
        "bolumler": [
          "Tabular veride ağaçlar ve derin ağlar",
          "Nedensel çıkarıma giriş"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/"
  },
  {
    "no": 3,
    "ad": "Derin öğrenme çekirdeği",
    "moduller": [
      {
        "no": 1,
        "ad": "Yapı taşları",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/modul-1.html",
        "hazir": true,
        "bolumler": [
          "Nöron ve doğrusal katman",
          "Aktivasyon fonksiyonları",
          "Kayıp fonksiyonları ve olabilirlik",
          "Türev, zincir kuralı ve hesap grafı"
        ]
      },
      {
        "no": 2,
        "ad": "Geri yayılım",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/modul-2.html",
        "hazir": true,
        "bolumler": [
          "Otomatik türev motorunu sıfırdan yazmak",
          "Matris biçiminde geri yayılım",
          "Softmax ve çapraz entropinin gradyanı",
          "MLP'yi sıfırdan eğitmek"
        ]
      },
      {
        "no": 3,
        "ad": "Optimizasyon",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/modul-3.html",
        "hazir": true,
        "bolumler": [
          "Gradyan inişi, SGD ve mini-batch",
          "Momentum ve Nesterov",
          "AdaGrad, RMSProp ve Adam",
          "Ağırlık sönümü ve AdamW",
          "Öğrenme oranı çizelgeleri ve warmup"
        ]
      },
      {
        "no": 4,
        "ad": "Eğitimi kararlı kılmak",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/modul-4.html",
        "hazir": true,
        "bolumler": [
          "Kaybolan ve patlayan gradyan",
          "İlklendirme: Xavier ve Kaiming",
          "Batch Normalization",
          "LayerNorm, GroupNorm ve RMSNorm",
          "Artık bağlantılar",
          "Gradyan kırpma"
        ]
      },
      {
        "no": 5,
        "ad": "Genelleme",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/modul-5.html",
        "hazir": true,
        "bolumler": [
          "Aşırı öğrenme, bias-variance ve double descent",
          "Düzenlileştirme: L2, dropout, label smoothing, early stopping",
          "Veri artırma: mixup, CutMix, RandAugment",
          "Kayıp yüzeyi: keskinlik, SAM, grokking, lottery ticket"
        ]
      },
      {
        "no": 6,
        "ad": "PyTorch ve eğitim pratiği",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/modul-6.html",
        "hazir": true,
        "bolumler": [
          "PyTorch tensörü ve autograd iç yapısı",
          "nn.Module, DataLoader ve eğitim döngüsü",
          "Eğitim reçetesi ve hata ayıklama",
          "Karışık duyarlık (AMP)",
          "Performans: profil çıkarma, bellek biçimi, torch.compile",
          "Çok GPU'lu eğitim: DDP",
          "Deney takibi ve yeniden üretilebilirlik"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/"
  },
  {
    "no": 4,
    "ad": "Görüntü işleme ve geometrik görü",
    "moduller": [
      {
        "no": 1,
        "ad": "Görüntü oluşumu ve kamera modeli",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/modul-1.html",
        "hazir": false,
        "bolumler": [
          "Delikli kamera, iç ve dış parametreler",
          "Lens bozulması modelleri",
          "Sensör ve ISP hattı",
          "Renk uzayları ve video kare biçimleri"
        ]
      },
      {
        "no": 2,
        "ad": "Filtreleme, frekans ve verimli uygulama",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/modul-2.html",
        "hazir": false,
        "bolumler": [
          "Konvolüsyon ve görüntü filtreleme",
          "Görüntü gradyanı, kenar ve köşe tespiti",
          "Fourier dönüşümü, örnekleme ve piramitler",
          "OpenCV ile verimli uygulama"
        ]
      },
      {
        "no": 3,
        "ad": "Klasik öznitelikler, homografi ve kalibrasyon",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/modul-3.html",
        "hazir": false,
        "bolumler": [
          "SIFT: ölçek uzayı ve tanımlayıcı",
          "ORB ve ikili tanımlayıcılar",
          "RANSAC ve sağlam kestirim",
          "Homografi, DLT ve düzlem tabanlı eşleme",
          "Kamera kalibrasyonu: Zhang yöntemi"
        ]
      },
      {
        "no": 4,
        "ad": "İki görüntü geometrisi ve stereo",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/modul-4.html",
        "hazir": false,
        "bolumler": [
          "Epipolar geometri ve temel matris",
          "Sekiz nokta algoritması",
          "Esas matris ve göreli poz",
          "Üçgenleme ile 3B nokta kestirimi",
          "Stereo düzeltme ve disparite",
          "Stereo eşleme: blok eşleme ve SGM",
          "Proje: kendi kamera çiftinde stereo derinlik"
        ]
      },
      {
        "no": 5,
        "ad": "Hareket ve çok görüntülü yeniden yapılandırma",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/modul-5.html",
        "hazir": false,
        "bolumler": [
          "Klasik optik akış: Lucas-Kanade ve Horn-Schunck",
          "Demet ayarı ve seyrek çözüm",
          "Hareketten yapı ve COLMAP",
          "Görsel SLAM ve ORB-SLAM3",
          "Proje: 200 karelik videoda COLMAP ve ORB-SLAM3"
        ]
      },
      {
        "no": 6,
        "ad": "Öğrenilmiş öznitelikler ve eşleme",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/modul-6.html",
        "hazir": false,
        "bolumler": [
          "SuperPoint: öz-denetimli öznitelik noktası",
          "Öğrenilmiş eşleme: SuperGlue ve LightGlue",
          "Proje: öznitelik eşleme karşılaştırması"
        ]
      },
      {
        "no": 7,
        "ad": "Öğrenilmiş akış ve kalibrasyonsuz 3B",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/modul-7.html",
        "hazir": false,
        "bolumler": [
          "RAFT: öğrenilmiş optik akış",
          "DUSt3R: kalibrasyonsuz nokta haritası",
          "MASt3R: eşlemeli nokta haritası ve SfM'e yerleşim",
          "VGGT: tek geçişte çok görüntülü geometri"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/"
  },
  {
    "no": 5,
    "ad": "Modern bilgisayarlı görü",
    "moduller": [
      {
        "no": 1,
        "ad": "Evrişim katmanı",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-1.html",
        "hazir": false,
        "bolumler": [
          "Evrişim işlemi: dolgu, adım, genişletme",
          "Alıcı alan, havuzlama ve derinlik ayrık evrişim",
          "Evrişim ve havuzlamanın geri geçişi"
        ]
      },
      {
        "no": 2,
        "ad": "CNN mimarileri",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-2.html",
        "hazir": false,
        "bolumler": [
          "LeNet, AlexNet ve VGG",
          "ResNet ailesi: ResNet, ResNet-D, ResNeXt",
          "MobileNet ve EfficientNet: verimli CNN'ler",
          "ConvNeXt: CNN'i yeniden tasarlamak"
        ]
      },
      {
        "no": 3,
        "ad": "Görü transformer'ları ve yorumlama",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-3.html",
        "hazir": false,
        "bolumler": [
          "Öz-dikkat ve Vision Transformer",
          "Swin: pencereli hiyerarşik transformer",
          "Görü modellerini yorumlama: Grad-CAM ve dikkat haritaları"
        ]
      },
      {
        "no": 4,
        "ad": "Öz-denetimli öğrenme",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-4.html",
        "hazir": false,
        "bolumler": [
          "Kontrastif öğrenme: SimCLR ve MoCo",
          "Maskeli otokodlayıcı: MAE",
          "Öz-damıtma: DINO, DINOv2, DINOv3"
        ]
      },
      {
        "no": 5,
        "ad": "Nesne tespiti",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-5.html",
        "hazir": false,
        "bolumler": [
          "Tespit değerlendirmesi: IoU, NMS, mAP",
          "İki aşamalı tespit: Faster R-CNN",
          "Tek aşamalı tespit ve YOLO ailesi",
          "Sınıf dengesizliği ve uzun kuyruklu veri",
          "Atama problemi ve Macar algoritması",
          "DETR: küme tahmini ile tespit",
          "Gerçek zamanlı DETR'ler: RT-DETR'den RF-DETR'e",
          "Proje: YOLO26, RT-DETR ve D-FINE karşılaştırması"
        ]
      },
      {
        "no": 6,
        "ad": "Açık sözlüklü tanıma",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-6.html",
        "hazir": false,
        "bolumler": [
          "CLIP ve SigLIP: metin-görüntü hizalama",
          "Açık sözlüklü tespit: Grounding DINO, OWLv2, YOLO-World"
        ]
      },
      {
        "no": 7,
        "ad": "Bölütleme",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-7.html",
        "hazir": false,
        "bolumler": [
          "Anlamsal bölütleme: FCN, U-Net, DeepLab",
          "Örnek ve panoptik bölütleme: Mask R-CNN ve PQ",
          "Mask2Former: maske sınıflandırma ile bölütleme",
          "SAM, SAM 2 ve SAM 3"
        ]
      },
      {
        "no": 8,
        "ad": "Çoklu nesne takibi, metrik öğrenme ve ReID",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-8.html",
        "hazir": false,
        "bolumler": [
          "Kalman filtresinin türetilmesi",
          "SORT ve takip metrikleri: MOTA, IDF1, HOTA",
          "Metrik öğrenme: üçlü kayıp ve açısal marj",
          "Yeniden tanıma (ReID)",
          "DeepSORT ve ByteTrack",
          "BoT-SORT ve OC-SORT",
          "Proje: ByteTrack ve OC-SORT ile takip"
        ]
      },
      {
        "no": 9,
        "ad": "Video, poz, OCR, derinlik, veri ve anomali",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/modul-9.html",
        "hazir": false,
        "bolumler": [
          "Video anlama: VideoMAE ve V-JEPA 2",
          "Poz tahmini: ViTPose ve RTMPose",
          "OCR: metin tespiti ve tanıma",
          "Tek gözle derinlik: Depth Anything",
          "Veri etiketleme ve aktif öğrenme",
          "Anomali tespiti: PatchCore",
          "Proje: anomalib ile PatchCore"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/"
  },
  {
    "no": 6,
    "ad": "Üretken modeller ve 3B görü",
    "moduller": [
      {
        "no": 1,
        "ad": "Gizil değişkenli modeller, GAN ve normalizing flow",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/modul-1.html",
        "hazir": false,
        "bolumler": [
          "Üretken modelleri değerlendirme ölçütleri",
          "VAE: ELBO türetmesi",
          "Yeniden parametreleme ve VAE eğitimi",
          "GAN: min-max amaç ve optimal ayırıcı",
          "Normalizing flow: değişken değişimi"
        ]
      },
      {
        "no": 2,
        "ad": "Difüzyon: DDPM",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/modul-2.html",
        "hazir": false,
        "bolumler": [
          "Difüzyonun ileri süreci ve gürültü takvimi",
          "Difüzyonun ters süreci ve sonsal",
          "DDPM kaybı: ELBO'dan basit kayba",
          "DDPM için U-Net, eğitim ve örnekleme"
        ]
      },
      {
        "no": 3,
        "ad": "Skor, SDE, hızlı örnekleme ve yönlendirme",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/modul-3.html",
        "hazir": false,
        "bolumler": [
          "Skor eşleme ve Langevin dinamiği",
          "SDE bakışı ve olasılık akışı ODE'si",
          "DDIM: deterministik ve hızlı örnekleme",
          "EDM ve yüksek mertebe ODE çözücüleri",
          "Sınıflandırıcılı ve sınıflandırıcısız yönlendirme",
          "Proje: Sıfırdan DDPM ve DDIM"
        ]
      },
      {
        "no": 4,
        "ad": "Flow matching ve rectified flow",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/modul-4.html",
        "hazir": false,
        "bolumler": [
          "Flow matching türetmesi",
          "Rectified flow ve düz yollar",
          "Proje: Gizil uzayda flow matching ve rectified flow"
        ]
      },
      {
        "no": 5,
        "ad": "Latent difüzyon ve difüzyon transformer",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/modul-5.html",
        "hazir": false,
        "bolumler": [
          "Latent difüzyon ve otokodlayıcı sıkıştırması",
          "Difüzyon transformer: yama tokenları ve koşullandırma",
          "MMDiT: SD3 ve FLUX.1"
        ]
      },
      {
        "no": 6,
        "ad": "Az adımlı üretim, kontrol ve video",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/modul-6.html",
        "hazir": false,
        "bolumler": [
          "Difüzyon damıtma: ilerlemeli, DMD ve ADD",
          "Tutarlılık modelleri ve tek adımlı üretim",
          "ControlNet ile koşullu kontrol",
          "LoRA ile üretken modelde ince ayar",
          "Video üretimi: zamansal dikkat ve video difüzyonu"
        ]
      },
      {
        "no": 7,
        "ad": "3B görü: NeRF, Gaussian Splatting ve ileri beslemeli yeniden kurma",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/modul-7.html",
        "hazir": false,
        "bolumler": [
          "NeRF: hacimsel görüntüleme türetmesi",
          "3D Gaussian Splatting",
          "Proje: Sıfırdan 2B Gaussian rasterizasyonu",
          "İleri beslemeli 3B yeniden kurma"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/"
  },
  {
    "no": 7,
    "ad": "Transformer, LLM ve görü-dil modelleri",
    "moduller": [
      {
        "no": 1,
        "ad": "Dil modelleme ve tokenizasyon",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-1.html",
        "hazir": false,
        "bolumler": [
          "Dil modelleme ve n-gram modelleri",
          "BPE tokenizasyonu sıfırdan"
        ]
      },
      {
        "no": 2,
        "ad": "Dikkat ve konum kodlama",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-2.html",
        "hazir": false,
        "bolumler": [
          "Gömme ve ölçekli nokta çarpımı dikkat",
          "Çok başlı dikkat ve maskeleme",
          "Konum kodlama: mutlak ve RoPE",
          "RoPE ile bağlam uzatma"
        ]
      },
      {
        "no": 3,
        "ad": "Transformer ve sıfırdan GPT",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-3.html",
        "hazir": false,
        "bolumler": [
          "Transformer bloğunun tamamı",
          "Sıfırdan GPT: model ve eğitim"
        ]
      },
      {
        "no": 4,
        "ad": "Ön eğitim",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-4.html",
        "hazir": false,
        "bolumler": [
          "Ön eğitim verisi ve veri hattı",
          "Ölçekleme yasaları ve hesap bütçesi",
          "Ön eğitimde kararlılık"
        ]
      },
      {
        "no": 5,
        "ad": "Çıkarım",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-5.html",
        "hazir": false,
        "bolumler": [
          "Kod çözme ve örnekleme stratejileri",
          "KV önbellek, MQA ve GQA",
          "FlashAttention: çevrimiçi softmax ve döşeme",
          "LLM nicemleme: GPTQ, AWQ, GGUF",
          "vLLM ve PagedAttention ile sunum",
          "Proje: RoPE ve KV önbellekli GPT"
        ]
      },
      {
        "no": 6,
        "ad": "İnce ayar, hizalama ve değerlendirme",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-6.html",
        "hazir": false,
        "bolumler": [
          "Denetimli ince ayar (SFT)",
          "LoRA: düşük ranklı adaptörün türetmesi",
          "QLoRA: NF4 ve 4-bit adaptör eğitimi",
          "RLHF: ödül modeli, PPO ve GRPO",
          "DPO: doğrudan tercih optimizasyonunun türetmesi",
          "LLM değerlendirmesi: ölçütler ve istatistik",
          "Proje: BPE tokenizer ve QLoRA ince ayarı"
        ]
      },
      {
        "no": 7,
        "ad": "RAG ve ajanlar",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-7.html",
        "hazir": false,
        "bolumler": [
          "RAG: geri getirme ve üretim",
          "Ajanlar ve araç kullanımı",
          "Proje: RAG ve araç çağıran ajan"
        ]
      },
      {
        "no": 8,
        "ad": "Görü-dil modelleri",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-8.html",
        "hazir": false,
        "bolumler": [
          "CLIP ve SigLIP kayıpları",
          "BLIP-2: Q-Former ile görüntüyü dil modeline bağlamak",
          "LLaVA: görsel talimat ince ayarı",
          "Güncel açık VLM'ler ve Qwen-VL ailesi",
          "VLM ile video anlama"
        ]
      },
      {
        "no": 9,
        "ad": "Mekanistik yorumlanabilirlik",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/modul-9.html",
        "hazir": false,
        "bolumler": [
          "Mekanistik yorumlanabilirliğe giriş"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/"
  },
  {
    "no": 8,
    "ad": "Üretim, hız ve ML sistemleri",
    "moduller": [
      {
        "no": 1,
        "ad": "GPU, CUDA ve profil çıkarma",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/modul-1.html",
        "hazir": false,
        "bolumler": [
          "GPU mimarisi ve roofline modeli",
          "CUDA iş parçacığı hiyerarşisi",
          "CUDA bellek hiyerarşisi ve birleştirilmiş erişim",
          "Akışlar, eşzamansız kopya ve CUDA Graphs",
          "Çıkarım profili: Nsight Systems ve PyTorch profiler"
        ]
      },
      {
        "no": 2,
        "ad": "Model sıkıştırma",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/modul-2.html",
        "hazir": false,
        "bolumler": [
          "Nicemleme: ölçek ve sıfır noktası",
          "Eğitim sonrası nicemleme ve kalibrasyon",
          "Nicemlemeye duyarlı eğitim ve düz-geçiş tahmincisi",
          "FP16, FP8 ve INT8: doğruluk kaybı",
          "Budama ve seyreklik",
          "Bilgi damıtma ve verimli öğrenci mimarisi"
        ]
      },
      {
        "no": 3,
        "ad": "ONNX, TensorRT ve OpenVINO",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/modul-3.html",
        "hazir": false,
        "bolumler": [
          "ONNX dışa aktarma ve hesap grafı",
          "ONNX Runtime ve yürütme sağlayıcıları",
          "TensorRT motoru: derleme ve katman füzyonu",
          "TensorRT'de hassasiyet ve INT8/FP8 kalibrasyonu",
          "TensorRT eklentisi yazmak",
          "OpenVINO ve NNCF",
          "torch.export, AOTInductor ve ExecuTorch",
          "Proje: YOLO'yu TensorRT ile FP16 ve INT8 derlemek"
        ]
      },
      {
        "no": 4,
        "ad": "Toplu çıkarım ve model sunumu",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/modul-4.html",
        "hazir": false,
        "bolumler": [
          "Toplu çıkarım ve dinamik batch",
          "Triton Inference Server ile model sunumu",
          "Proje: Triton'da dinamik batch ölçümü"
        ]
      },
      {
        "no": 5,
        "ad": "Video hattı ve kenar cihazlar",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/modul-5.html",
        "hazir": false,
        "bolumler": [
          "RTSP, FFmpeg ve donanım kod çözme",
          "GStreamer ile video hattı",
          "DeepStream ile çok akışlı analitik",
          "Proje: dört RTSP akışını DeepStream ile işlemek",
          "Jetson: güç modu, bellek ve sıcaklık"
        ]
      },
      {
        "no": 6,
        "ad": "MLOps, izleme ve ML sistem tasarımı",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/modul-6.html",
        "hazir": false,
        "bolumler": [
          "DVC ile veri sürümleme ve yeniden üretilebilir hat",
          "MLflow model kaydı ve CI kalite kapısı",
          "Üretimde izleme, veri kayması ve veri merkezli YZ",
          "ML sistem tasarımı"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/"
  },
  {
    "no": 9,
    "ad": "Araştırma becerisi ve teknik yazarlık",
    "moduller": [
      {
        "no": 1,
        "ad": "Makale okuma ve takip",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-9/modul-1.html",
        "hazir": false,
        "bolumler": [
          "Üç geçişli makale okuma",
          "Makale takip kaynakları",
          "Konferanslar ve hakem süreci",
          "Proje: üç CVPR makalesini Keshav yöntemiyle okumak"
        ]
      },
      {
        "no": 2,
        "ad": "Araştırma yönü, yeniden üretme ve deney tasarımı",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-9/modul-2.html",
        "hazir": false,
        "bolumler": [
          "Araştırma yönü ve araştırma günlüğü",
          "Makale yeniden üretme",
          "Deney tasarımı ve ablation",
          "Deney sonuçlarının istatistiksel karşılaştırması",
          "Proje: bir makalenin ana sonucunu yeniden üretmek"
        ]
      },
      {
        "no": 3,
        "ad": "Açık kaynak ve Kaggle",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-9/modul-3.html",
        "hazir": false,
        "bolumler": [
          "Açık kaynağa katkı",
          "Kaggle ve çözüm arşivleri"
        ]
      },
      {
        "no": 4,
        "ad": "Teknik yazarlık ve yayın",
        "sayfa": "https://rose-omer.github.io/ml-yol-haritasi/asama-9/modul-4.html",
        "hazir": false,
        "bolumler": [
          "Teknik yazı ve Distill tarzı anlatım",
          "Şekil üretimi: matplotlib ve excalidraw",
          "Manim ile algoritma animasyonu",
          "Medium'da yayın ve okur büyütme",
          "Proje: üretim projesinden teknik yazı yayımlamak"
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-9/"
  }
];

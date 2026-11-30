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
        "ad": "Lineer cebir: türev, ayrışım ve sayısal hesap",
        "dersler": [
          {
            "dosya": "0001-matris-turevi-diferansiyel-yontem.html",
            "ad": "Matris türevi ve diferansiyel yöntem",
            "hazir": false
          },
          {
            "dosya": "0002-ozayrisim-svd-dusuk-rutbe.html",
            "ad": "Özayrışım, SVD ve düşük rütbe yaklaşımı",
            "hazir": false
          },
          {
            "dosya": "0003-pca-ozdeger-ve-varyans.html",
            "ad": "PCA: özdeğerler neden varyansı gösterir",
            "hazir": false
          },
          {
            "dosya": "0004-kosul-sayisi-ve-en-kucuk-kareler.html",
            "ad": "Kayan nokta, koşul sayısı ve en küçük kareler",
            "hazir": false
          },
          {
            "dosya": "0005-proje-guc-yinelemesiyle-svd.html",
            "ad": "Proje: güç yinelemesiyle SVD ve sıkıştırma",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Olasılık, çıkarım ve bilgi kuramı",
        "dersler": [
          {
            "dosya": "0006-bilgi-kurami-entropi-kl.html",
            "ad": "Bilgi kuramı: entropi, KL ve karşılıklı bilgi",
            "hazir": false
          },
          {
            "dosya": "0007-en-buyuk-olabilirlik-ve-map.html",
            "ad": "En büyük olabilirlik ve MAP",
            "hazir": false
          },
          {
            "dosya": "0008-bayes-cikarimi-yaklasik-cikarim.html",
            "ad": "Bayes çıkarımı ve yaklaşık çıkarım",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Konveks optimizasyon ve SGD kuramı",
        "dersler": [
          {
            "dosya": "0009-konveks-optimizasyon-dualite-kkt.html",
            "ad": "Konveks optimizasyon, dualite ve KKT",
            "hazir": false
          },
          {
            "dosya": "0010-gradyan-inisi-ve-sgd-dinamigi.html",
            "ad": "Gradyan inişi ve SGD dinamiği",
            "hazir": false
          },
          {
            "dosya": "0011-proje-lojistik-regresyon-sgd.html",
            "ad": "Proje: lojistik regresyonda öğrenme oranı ve batch taraması",
            "hazir": false
          }
        ]
      },
      {
        "ad": "İstatistiksel öğrenme kuramı",
        "dersler": [
          {
            "dosya": "0012-pac-ogrenme-vc-boyutu.html",
            "ad": "PAC öğrenme ve VC boyutu",
            "hazir": false
          },
          {
            "dosya": "0013-rademacher-ve-interpolasyon.html",
            "ad": "Rademacher karmaşıklığı ve interpolasyon",
            "hazir": false
          },
          {
            "dosya": "0014-proje-double-descent.html",
            "ad": "Proje: rastgele özniteliklerle double descent",
            "hazir": false
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-1/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-1/lessons/"
  },
  {
    "no": 2,
    "ad": "Klasik ML derinlemesine",
    "moduller": [
      {
        "ad": "Doğrusal modeller ve düzenlileştirme",
        "dersler": [
          {
            "dosya": "0001-dogrusal-regresyonun-istatistigi.html",
            "ad": "Doğrusal regresyonun istatistiksel modeli",
            "hazir": false
          },
          {
            "dosya": "0002-ridge-lasso-elastic-net.html",
            "ad": "Ridge, lasso ve elastic net",
            "hazir": false
          },
          {
            "dosya": "0003-lojistik-regresyon-ve-glm.html",
            "ad": "Lojistik regresyon ve genelleştirilmiş doğrusal modeller",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Ağaçlar ve topluluk yöntemleri",
        "dersler": [
          {
            "dosya": "0004-karar-agaclari-cart.html",
            "ad": "Karar ağaçları: CART",
            "hazir": false
          },
          {
            "dosya": "0005-bagging-ve-rastgele-orman.html",
            "ad": "Bagging ve rastgele orman",
            "hazir": false
          },
          {
            "dosya": "0006-gradient-boosting.html",
            "ad": "Gradient boosting: fonksiyon uzayında gradyan inişi",
            "hazir": false
          },
          {
            "dosya": "0007-xgboost-ikinci-dereceden-amac.html",
            "ad": "XGBoost: ikinci dereceden amaç ve bölme",
            "hazir": false
          },
          {
            "dosya": "0008-lightgbm-ve-catboost.html",
            "ad": "LightGBM ve CatBoost",
            "hazir": false
          },
          {
            "dosya": "0009-proje-gradient-boosting-sifirdan.html",
            "ad": "Proje: gradient boosting'i sıfırdan yazmak",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Değerlendirme, kalibrasyon ve veri sızıntısı",
        "dersler": [
          {
            "dosya": "0010-siniflandirma-metrikleri.html",
            "ad": "Sınıflandırma metrikleri ve uygun skor kuralları",
            "hazir": false
          },
          {
            "dosya": "0011-veri-sizintisi-dogru-bolme.html",
            "ad": "Veri sızıntısı ve doğru veri bölme",
            "hazir": false
          },
          {
            "dosya": "0012-kalibrasyon-ece-sicaklik-olcekleme.html",
            "ad": "Kalibrasyon: ECE, reliability diyagramı, sıcaklık ölçeklemesi",
            "hazir": false
          },
          {
            "dosya": "0013-proje-sizintili-ve-temiz-boru-hatti.html",
            "ad": "Proje: sızıntılı ve temiz boru hattı",
            "hazir": false
          },
          {
            "dosya": "0014-proje-kalibrasyon.html",
            "ad": "Proje: ikili sınıflandırıcıda kalibrasyon",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Çekirdek yöntemleri, Gauss süreçleri ve hiperparametre arama",
        "dersler": [
          {
            "dosya": "0015-cekirdek-hilesi-ve-rkhs.html",
            "ad": "Çekirdek hilesi ve RKHS",
            "hazir": false
          },
          {
            "dosya": "0016-destek-vektor-makineleri.html",
            "ad": "Destek vektör makineleri",
            "hazir": false
          },
          {
            "dosya": "0017-gauss-surecleri.html",
            "ad": "Gauss süreçleri: posterior ve belirsizlik",
            "hazir": false
          },
          {
            "dosya": "0018-hiperparametre-arama.html",
            "ad": "Hiperparametre arama: rastgele, Bayesçi ve Hyperband",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Olasılıksal grafik modeller, kümeleme ve gömme görselleştirme",
        "dersler": [
          {
            "dosya": "0019-bayes-aglari.html",
            "ad": "Bayes ağları ve koşullu bağımsızlık",
            "hazir": false
          },
          {
            "dosya": "0020-degisken-eliminasyonu-inanc-yayilimi.html",
            "ad": "Değişken eliminasyonu ve inanç yayılımı",
            "hazir": false
          },
          {
            "dosya": "0021-kumeleme-kmeans-gmm-em.html",
            "ad": "Kümeleme: k-means, GMM ve EM",
            "hazir": false
          },
          {
            "dosya": "0022-tsne-ve-umap.html",
            "ad": "t-SNE ve UMAP ile gömme görselleştirme",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Tabular derin öğrenme karşılaştırması ve nedensellik",
        "dersler": [
          {
            "dosya": "0023-tabular-veride-agaclar-ve-derin-aglar.html",
            "ad": "Tabular veride ağaçlar ve derin ağlar",
            "hazir": false
          },
          {
            "dosya": "0024-nedensel-cikarima-giris.html",
            "ad": "Nedensel çıkarıma giriş",
            "hazir": false
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-2/lessons/"
  },
  {
    "no": 3,
    "ad": "Derin öğrenme çekirdeği",
    "moduller": [
      {
        "ad": "Yapı taşları",
        "dersler": [
          {
            "dosya": "0001-noron-ve-dogrusal-katman.html",
            "ad": "Nöron ve doğrusal katman",
            "hazir": true
          },
          {
            "dosya": "0002-aktivasyon-fonksiyonlari.html",
            "ad": "Aktivasyon fonksiyonları",
            "hazir": true
          },
          {
            "dosya": "0003-kayip-fonksiyonlari.html",
            "ad": "Kayıp fonksiyonları ve olabilirlik",
            "hazir": true
          },
          {
            "dosya": "0004-turev-zincir-kurali-hesap-grafi.html",
            "ad": "Türev, zincir kuralı ve hesap grafı",
            "hazir": true
          }
        ]
      },
      {
        "ad": "Geri yayılım",
        "dersler": [
          {
            "dosya": "0005-otomatik-turev-sifirdan.html",
            "ad": "Otomatik türev motorunu sıfırdan yazmak",
            "hazir": true
          },
          {
            "dosya": "0006-matris-biciminde-geri-yayilim.html",
            "ad": "Matris biçiminde geri yayılım",
            "hazir": true
          },
          {
            "dosya": "0007-softmax-capraz-entropi-gradyani.html",
            "ad": "Softmax ve çapraz entropinin gradyanı",
            "hazir": true
          },
          {
            "dosya": "0008-mlp-sifirdan-egitim.html",
            "ad": "MLP'yi sıfırdan eğitmek",
            "hazir": true
          }
        ]
      },
      {
        "ad": "Optimizasyon",
        "dersler": [
          {
            "dosya": "0009-gradyan-inisi-sgd-mini-batch.html",
            "ad": "Gradyan inişi, SGD ve mini-batch",
            "hazir": true
          },
          {
            "dosya": "0010-momentum-nesterov.html",
            "ad": "Momentum ve Nesterov",
            "hazir": true
          },
          {
            "dosya": "0011-rmsprop-adam.html",
            "ad": "AdaGrad, RMSProp ve Adam",
            "hazir": true
          },
          {
            "dosya": "0012-adamw-agirlik-sonumu.html",
            "ad": "Ağırlık sönümü ve AdamW",
            "hazir": true
          },
          {
            "dosya": "0013-ogrenme-orani-cizelgeleri.html",
            "ad": "Öğrenme oranı çizelgeleri ve warmup",
            "hazir": true
          }
        ]
      },
      {
        "ad": "Eğitimi kararlı kılmak",
        "dersler": [
          {
            "dosya": "0014-kaybolan-patlayan-gradyan.html",
            "ad": "Kaybolan ve patlayan gradyan",
            "hazir": true
          },
          {
            "dosya": "0015-ilklendirme-xavier-kaiming.html",
            "ad": "İlklendirme: Xavier ve Kaiming",
            "hazir": true
          },
          {
            "dosya": "0016-batchnorm.html",
            "ad": "Batch Normalization",
            "hazir": true
          },
          {
            "dosya": "0017-layernorm-groupnorm-rmsnorm.html",
            "ad": "LayerNorm, GroupNorm ve RMSNorm",
            "hazir": true
          },
          {
            "dosya": "0018-artik-baglantilar.html",
            "ad": "Artık bağlantılar",
            "hazir": true
          },
          {
            "dosya": "0019-gradyan-kirpma.html",
            "ad": "Gradyan kırpma",
            "hazir": true
          }
        ]
      },
      {
        "ad": "Genelleme",
        "dersler": [
          {
            "dosya": "0020-asiri-ogrenme-bias-variance-double-descent.html",
            "ad": "Aşırı öğrenme, bias-variance ve double descent",
            "hazir": true
          },
          {
            "dosya": "0021-duzenlilestirme.html",
            "ad": "Düzenlileştirme: L2, dropout, label smoothing, early stopping",
            "hazir": true
          },
          {
            "dosya": "0022-veri-artirma.html",
            "ad": "Veri artırma: mixup, CutMix, RandAugment",
            "hazir": true
          },
          {
            "dosya": "0023-kayip-yuzeyi-keskinlik-grokking.html",
            "ad": "Kayıp yüzeyi: keskinlik, SAM, grokking, lottery ticket",
            "hazir": true
          }
        ]
      },
      {
        "ad": "PyTorch ve eğitim pratiği",
        "dersler": [
          {
            "dosya": "0024-pytorch-tensor-ve-autograd.html",
            "ad": "PyTorch tensörü ve autograd iç yapısı",
            "hazir": true
          },
          {
            "dosya": "0025-module-dataloader-egitim-dongusu.html",
            "ad": "nn.Module, DataLoader ve eğitim döngüsü",
            "hazir": true
          },
          {
            "dosya": "0026-egitim-recetesi-hata-ayiklama.html",
            "ad": "Eğitim reçetesi ve hata ayıklama",
            "hazir": true
          },
          {
            "dosya": "0027-amp-karisik-duyarlik.html",
            "ad": "Karışık duyarlık (AMP)",
            "hazir": true
          },
          {
            "dosya": "0028-performans-torch-compile.html",
            "ad": "Performans: profil çıkarma, bellek biçimi, torch.compile",
            "hazir": true
          },
          {
            "dosya": "0029-cok-gpu-ddp.html",
            "ad": "Çok GPU'lu eğitim: DDP",
            "hazir": true
          },
          {
            "dosya": "0030-deney-takibi-yeniden-uretilebilirlik.html",
            "ad": "Deney takibi ve yeniden üretilebilirlik",
            "hazir": true
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-3/lessons/"
  },
  {
    "no": 4,
    "ad": "Görüntü işleme ve geometrik görü",
    "moduller": [
      {
        "ad": "Görüntü oluşumu ve kamera modeli",
        "dersler": [
          {
            "dosya": "0001-delikli-kamera-ic-ve-dis-parametreler.html",
            "ad": "Delikli kamera, iç ve dış parametreler",
            "hazir": false
          },
          {
            "dosya": "0002-lens-bozulmasi-modelleri.html",
            "ad": "Lens bozulması modelleri",
            "hazir": false
          },
          {
            "dosya": "0003-sensor-ve-isp-hatti.html",
            "ad": "Sensör ve ISP hattı",
            "hazir": false
          },
          {
            "dosya": "0004-renk-uzaylari-ve-kare-bicimleri.html",
            "ad": "Renk uzayları ve video kare biçimleri",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Filtreleme, frekans ve verimli uygulama",
        "dersler": [
          {
            "dosya": "0005-konvolusyon-ve-goruntu-filtreleme.html",
            "ad": "Konvolüsyon ve görüntü filtreleme",
            "hazir": false
          },
          {
            "dosya": "0006-gradyan-kenar-ve-kose-tespiti.html",
            "ad": "Görüntü gradyanı, kenar ve köşe tespiti",
            "hazir": false
          },
          {
            "dosya": "0007-fourier-ornekleme-ve-piramitler.html",
            "ad": "Fourier dönüşümü, örnekleme ve piramitler",
            "hazir": false
          },
          {
            "dosya": "0008-opencv-ile-verimli-uygulama.html",
            "ad": "OpenCV ile verimli uygulama",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Klasik öznitelikler, homografi ve kalibrasyon",
        "dersler": [
          {
            "dosya": "0009-sift-olcek-uzayi-ve-tanimlayici.html",
            "ad": "SIFT: ölçek uzayı ve tanımlayıcı",
            "hazir": false
          },
          {
            "dosya": "0010-orb-ve-ikili-tanimlayicilar.html",
            "ad": "ORB ve ikili tanımlayıcılar",
            "hazir": false
          },
          {
            "dosya": "0011-ransac-ve-saglam-kestirim.html",
            "ad": "RANSAC ve sağlam kestirim",
            "hazir": false
          },
          {
            "dosya": "0012-homografi-dlt-ve-duzlem-esleme.html",
            "ad": "Homografi, DLT ve düzlem tabanlı eşleme",
            "hazir": false
          },
          {
            "dosya": "0013-kamera-kalibrasyonu-zhang-yontemi.html",
            "ad": "Kamera kalibrasyonu: Zhang yöntemi",
            "hazir": false
          }
        ]
      },
      {
        "ad": "İki görüntü geometrisi ve stereo",
        "dersler": [
          {
            "dosya": "0014-epipolar-geometri-ve-temel-matris.html",
            "ad": "Epipolar geometri ve temel matris",
            "hazir": false
          },
          {
            "dosya": "0015-sekiz-nokta-algoritmasi.html",
            "ad": "Sekiz nokta algoritması",
            "hazir": false
          },
          {
            "dosya": "0016-esas-matris-ve-goreli-poz.html",
            "ad": "Esas matris ve göreli poz",
            "hazir": false
          },
          {
            "dosya": "0017-ucgenleme.html",
            "ad": "Üçgenleme ile 3B nokta kestirimi",
            "hazir": false
          },
          {
            "dosya": "0018-stereo-duzeltme-ve-disparite.html",
            "ad": "Stereo düzeltme ve disparite",
            "hazir": false
          },
          {
            "dosya": "0019-stereo-eslesme-blok-ve-sgm.html",
            "ad": "Stereo eşleme: blok eşleme ve SGM",
            "hazir": false
          },
          {
            "dosya": "0020-proje-stereo-derinlik.html",
            "ad": "Proje: kendi kamera çiftinde stereo derinlik",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Hareket ve çok görüntülü yeniden yapılandırma",
        "dersler": [
          {
            "dosya": "0021-optik-akis-lucas-kanade-horn-schunck.html",
            "ad": "Klasik optik akış: Lucas-Kanade ve Horn-Schunck",
            "hazir": false
          },
          {
            "dosya": "0022-demet-ayari.html",
            "ad": "Demet ayarı ve seyrek çözüm",
            "hazir": false
          },
          {
            "dosya": "0023-sfm-ve-colmap.html",
            "ad": "Hareketten yapı ve COLMAP",
            "hazir": false
          },
          {
            "dosya": "0024-gorsel-slam-ve-orb-slam3.html",
            "ad": "Görsel SLAM ve ORB-SLAM3",
            "hazir": false
          },
          {
            "dosya": "0025-proje-colmap-ve-orb-slam3.html",
            "ad": "Proje: 200 karelik videoda COLMAP ve ORB-SLAM3",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Öğrenilmiş öznitelikler ve eşleme",
        "dersler": [
          {
            "dosya": "0026-superpoint.html",
            "ad": "SuperPoint: öz-denetimli öznitelik noktası",
            "hazir": false
          },
          {
            "dosya": "0027-superglue-ve-lightglue.html",
            "ad": "Öğrenilmiş eşleme: SuperGlue ve LightGlue",
            "hazir": false
          },
          {
            "dosya": "0028-proje-oznitelik-esleme-karsilastirmasi.html",
            "ad": "Proje: öznitelik eşleme karşılaştırması",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Öğrenilmiş akış ve kalibrasyonsuz 3B",
        "dersler": [
          {
            "dosya": "0029-raft-optik-akis.html",
            "ad": "RAFT: öğrenilmiş optik akış",
            "hazir": false
          },
          {
            "dosya": "0030-dust3r-nokta-haritasi.html",
            "ad": "DUSt3R: kalibrasyonsuz nokta haritası",
            "hazir": false
          },
          {
            "dosya": "0031-mast3r-eslemeli-nokta-haritasi.html",
            "ad": "MASt3R: eşlemeli nokta haritası ve SfM'e yerleşim",
            "hazir": false
          },
          {
            "dosya": "0032-vggt-ileri-beslemeli-geometri.html",
            "ad": "VGGT: tek geçişte çok görüntülü geometri",
            "hazir": false
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-4/lessons/"
  },
  {
    "no": 5,
    "ad": "Modern bilgisayarlı görü",
    "moduller": [
      {
        "ad": "Evrişim katmanı",
        "dersler": [
          {
            "dosya": "0001-evrisim-dolgu-adim-genisletme.html",
            "ad": "Evrişim işlemi: dolgu, adım, genişletme",
            "hazir": false
          },
          {
            "dosya": "0002-alici-alan-havuzlama-derinlik-ayrik.html",
            "ad": "Alıcı alan, havuzlama ve derinlik ayrık evrişim",
            "hazir": false
          },
          {
            "dosya": "0003-evrisimin-geri-gecisi.html",
            "ad": "Evrişim ve havuzlamanın geri geçişi",
            "hazir": false
          }
        ]
      },
      {
        "ad": "CNN mimarileri",
        "dersler": [
          {
            "dosya": "0004-lenet-alexnet-vgg.html",
            "ad": "LeNet, AlexNet ve VGG",
            "hazir": false
          },
          {
            "dosya": "0005-resnet-ailesi.html",
            "ad": "ResNet ailesi: ResNet, ResNet-D, ResNeXt",
            "hazir": false
          },
          {
            "dosya": "0006-mobilenet-efficientnet.html",
            "ad": "MobileNet ve EfficientNet: verimli CNN'ler",
            "hazir": false
          },
          {
            "dosya": "0007-convnext.html",
            "ad": "ConvNeXt: CNN'i yeniden tasarlamak",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Görü transformer'ları ve yorumlama",
        "dersler": [
          {
            "dosya": "0008-oz-dikkat-ve-vit.html",
            "ad": "Öz-dikkat ve Vision Transformer",
            "hazir": false
          },
          {
            "dosya": "0009-swin-transformer.html",
            "ad": "Swin: pencereli hiyerarşik transformer",
            "hazir": false
          },
          {
            "dosya": "0010-goru-modellerini-yorumlama.html",
            "ad": "Görü modellerini yorumlama: Grad-CAM ve dikkat haritaları",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Öz-denetimli öğrenme",
        "dersler": [
          {
            "dosya": "0011-kontrastif-ogrenme-simclr.html",
            "ad": "Kontrastif öğrenme: SimCLR ve MoCo",
            "hazir": false
          },
          {
            "dosya": "0012-maskeli-otokodlayici-mae.html",
            "ad": "Maskeli otokodlayıcı: MAE",
            "hazir": false
          },
          {
            "dosya": "0013-dino-dinov2-dinov3.html",
            "ad": "Öz-damıtma: DINO, DINOv2, DINOv3",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Nesne tespiti",
        "dersler": [
          {
            "dosya": "0014-tespit-degerlendirme-iou-nms-map.html",
            "ad": "Tespit değerlendirmesi: IoU, NMS, mAP",
            "hazir": false
          },
          {
            "dosya": "0015-faster-rcnn-iki-asamali-tespit.html",
            "ad": "İki aşamalı tespit: Faster R-CNN",
            "hazir": false
          },
          {
            "dosya": "0016-tek-asamali-tespit-yolo.html",
            "ad": "Tek aşamalı tespit ve YOLO ailesi",
            "hazir": false
          },
          {
            "dosya": "0017-sinif-dengesizligi-uzun-kuyruk.html",
            "ad": "Sınıf dengesizliği ve uzun kuyruklu veri",
            "hazir": false
          },
          {
            "dosya": "0018-macar-algoritmasi-atama.html",
            "ad": "Atama problemi ve Macar algoritması",
            "hazir": false
          },
          {
            "dosya": "0019-detr-uctan-uca-tespit.html",
            "ad": "DETR: küme tahmini ile tespit",
            "hazir": false
          },
          {
            "dosya": "0020-gercek-zamanli-detr.html",
            "ad": "Gerçek zamanlı DETR'ler: RT-DETR'den RF-DETR'e",
            "hazir": false
          },
          {
            "dosya": "0021-proje-tespit-karsilastirmasi.html",
            "ad": "Proje: YOLO26, RT-DETR ve D-FINE karşılaştırması",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Açık sözlüklü tanıma",
        "dersler": [
          {
            "dosya": "0022-clip-siglip.html",
            "ad": "CLIP ve SigLIP: metin-görüntü hizalama",
            "hazir": false
          },
          {
            "dosya": "0023-acik-sozluk-tespit.html",
            "ad": "Açık sözlüklü tespit: Grounding DINO, OWLv2, YOLO-World",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Bölütleme",
        "dersler": [
          {
            "dosya": "0024-anlamsal-bolutleme.html",
            "ad": "Anlamsal bölütleme: FCN, U-Net, DeepLab",
            "hazir": false
          },
          {
            "dosya": "0025-ornek-ve-panoptik-bolutleme.html",
            "ad": "Örnek ve panoptik bölütleme: Mask R-CNN ve PQ",
            "hazir": false
          },
          {
            "dosya": "0026-mask2former.html",
            "ad": "Mask2Former: maske sınıflandırma ile bölütleme",
            "hazir": false
          },
          {
            "dosya": "0027-sam-ailesi.html",
            "ad": "SAM, SAM 2 ve SAM 3",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Çoklu nesne takibi, metrik öğrenme ve ReID",
        "dersler": [
          {
            "dosya": "0028-kalman-filtresi.html",
            "ad": "Kalman filtresinin türetilmesi",
            "hazir": false
          },
          {
            "dosya": "0029-sort-ve-takip-metrikleri.html",
            "ad": "SORT ve takip metrikleri: MOTA, IDF1, HOTA",
            "hazir": false
          },
          {
            "dosya": "0030-metrik-ogrenme.html",
            "ad": "Metrik öğrenme: üçlü kayıp ve açısal marj",
            "hazir": false
          },
          {
            "dosya": "0031-yeniden-tanima-reid.html",
            "ad": "Yeniden tanıma (ReID)",
            "hazir": false
          },
          {
            "dosya": "0032-deepsort-bytetrack.html",
            "ad": "DeepSORT ve ByteTrack",
            "hazir": false
          },
          {
            "dosya": "0033-botsort-ocsort.html",
            "ad": "BoT-SORT ve OC-SORT",
            "hazir": false
          },
          {
            "dosya": "0034-proje-coklu-nesne-takibi.html",
            "ad": "Proje: ByteTrack ve OC-SORT ile takip",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Video, poz, OCR, derinlik, veri ve anomali",
        "dersler": [
          {
            "dosya": "0035-video-anlama-videomae-vjepa2.html",
            "ad": "Video anlama: VideoMAE ve V-JEPA 2",
            "hazir": false
          },
          {
            "dosya": "0036-poz-tahmini-vitpose-rtmpose.html",
            "ad": "Poz tahmini: ViTPose ve RTMPose",
            "hazir": false
          },
          {
            "dosya": "0037-ocr-metin-tespiti-tanima.html",
            "ad": "OCR: metin tespiti ve tanıma",
            "hazir": false
          },
          {
            "dosya": "0038-tek-gozle-derinlik.html",
            "ad": "Tek gözle derinlik: Depth Anything",
            "hazir": false
          },
          {
            "dosya": "0039-veri-etiketleme-aktif-ogrenme.html",
            "ad": "Veri etiketleme ve aktif öğrenme",
            "hazir": false
          },
          {
            "dosya": "0040-anomali-tespiti-patchcore.html",
            "ad": "Anomali tespiti: PatchCore",
            "hazir": false
          },
          {
            "dosya": "0041-proje-anomali-tespiti.html",
            "ad": "Proje: anomalib ile PatchCore",
            "hazir": false
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-5/lessons/"
  },
  {
    "no": 6,
    "ad": "Üretken modeller ve 3B görü",
    "moduller": [
      {
        "ad": "Gizil değişkenli modeller, GAN ve normalizing flow",
        "dersler": [
          {
            "dosya": "0001-uretken-model-degerlendirme-olcutleri.html",
            "ad": "Üretken modelleri değerlendirme ölçütleri",
            "hazir": false
          },
          {
            "dosya": "0002-vae-elbo-turetmesi.html",
            "ad": "VAE: ELBO türetmesi",
            "hazir": false
          },
          {
            "dosya": "0003-vae-yeniden-parametreleme-egitim.html",
            "ad": "Yeniden parametreleme ve VAE eğitimi",
            "hazir": false
          },
          {
            "dosya": "0004-gan-min-max-optimal-ayirici.html",
            "ad": "GAN: min-max amaç ve optimal ayırıcı",
            "hazir": false
          },
          {
            "dosya": "0005-normalizing-flow-degisken-degisimi.html",
            "ad": "Normalizing flow: değişken değişimi",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Difüzyon: DDPM",
        "dersler": [
          {
            "dosya": "0006-difuzyon-ileri-sureci.html",
            "ad": "Difüzyonun ileri süreci ve gürültü takvimi",
            "hazir": false
          },
          {
            "dosya": "0007-difuzyon-ters-sureci.html",
            "ad": "Difüzyonun ters süreci ve sonsal",
            "hazir": false
          },
          {
            "dosya": "0008-ddpm-kaybi-elbodan-basit-kayba.html",
            "ad": "DDPM kaybı: ELBO'dan basit kayba",
            "hazir": false
          },
          {
            "dosya": "0009-ddpm-unet-egitim-ornekleme.html",
            "ad": "DDPM için U-Net, eğitim ve örnekleme",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Skor, SDE, hızlı örnekleme ve yönlendirme",
        "dersler": [
          {
            "dosya": "0010-skor-eslestirme-langevin.html",
            "ad": "Skor eşleme ve Langevin dinamiği",
            "hazir": false
          },
          {
            "dosya": "0011-sde-bakisi-olasilik-akisi-ode.html",
            "ad": "SDE bakışı ve olasılık akışı ODE'si",
            "hazir": false
          },
          {
            "dosya": "0012-ddim-deterministik-ornekleme.html",
            "ad": "DDIM: deterministik ve hızlı örnekleme",
            "hazir": false
          },
          {
            "dosya": "0013-edm-yuksek-mertebe-cozuculer.html",
            "ad": "EDM ve yüksek mertebe ODE çözücüleri",
            "hazir": false
          },
          {
            "dosya": "0014-siniflandiricisiz-yonlendirme.html",
            "ad": "Sınıflandırıcılı ve sınıflandırıcısız yönlendirme",
            "hazir": false
          },
          {
            "dosya": "0015-proje-ddpm-ddim-mnist.html",
            "ad": "Proje: Sıfırdan DDPM ve DDIM",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Flow matching ve rectified flow",
        "dersler": [
          {
            "dosya": "0016-flow-matching-turetmesi.html",
            "ad": "Flow matching türetmesi",
            "hazir": false
          },
          {
            "dosya": "0017-rectified-flow-ve-reflow.html",
            "ad": "Rectified flow ve düz yollar",
            "hazir": false
          },
          {
            "dosya": "0018-proje-flow-matching-rectified-flow.html",
            "ad": "Proje: Gizil uzayda flow matching ve rectified flow",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Latent difüzyon ve difüzyon transformer",
        "dersler": [
          {
            "dosya": "0019-latent-difuzyon-otokodlayici.html",
            "ad": "Latent difüzyon ve otokodlayıcı sıkıştırması",
            "hazir": false
          },
          {
            "dosya": "0020-dit-yama-tokenlari-kosullandirma.html",
            "ad": "Difüzyon transformer: yama tokenları ve koşullandırma",
            "hazir": false
          },
          {
            "dosya": "0021-mmdit-sd3-flux.html",
            "ad": "MMDiT: SD3 ve FLUX.1",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Az adımlı üretim, kontrol ve video",
        "dersler": [
          {
            "dosya": "0022-difuzyon-damitma.html",
            "ad": "Difüzyon damıtma: ilerlemeli, DMD ve ADD",
            "hazir": false
          },
          {
            "dosya": "0023-tutarlilik-modelleri.html",
            "ad": "Tutarlılık modelleri ve tek adımlı üretim",
            "hazir": false
          },
          {
            "dosya": "0024-controlnet.html",
            "ad": "ControlNet ile koşullu kontrol",
            "hazir": false
          },
          {
            "dosya": "0025-lora-uretken-ince-ayar.html",
            "ad": "LoRA ile üretken modelde ince ayar",
            "hazir": false
          },
          {
            "dosya": "0026-video-difuzyonu.html",
            "ad": "Video üretimi: zamansal dikkat ve video difüzyonu",
            "hazir": false
          }
        ]
      },
      {
        "ad": "3B görü: NeRF, Gaussian Splatting ve ileri beslemeli yeniden kurma",
        "dersler": [
          {
            "dosya": "0027-nerf-hacimsel-goruntuleme.html",
            "ad": "NeRF: hacimsel görüntüleme türetmesi",
            "hazir": false
          },
          {
            "dosya": "0028-3d-gaussian-splatting.html",
            "ad": "3D Gaussian Splatting",
            "hazir": false
          },
          {
            "dosya": "0029-proje-2b-gauss-rasterizasyonu.html",
            "ad": "Proje: Sıfırdan 2B Gaussian rasterizasyonu",
            "hazir": false
          },
          {
            "dosya": "0030-ileri-beslemeli-3b-yeniden-kurma.html",
            "ad": "İleri beslemeli 3B yeniden kurma",
            "hazir": false
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-6/lessons/"
  },
  {
    "no": 7,
    "ad": "Transformer, LLM ve görü-dil modelleri",
    "moduller": [
      {
        "ad": "Dil modelleme ve tokenizasyon",
        "dersler": [
          {
            "dosya": "0001-dil-modelleme-ve-n-gram.html",
            "ad": "Dil modelleme ve n-gram modelleri",
            "hazir": false
          },
          {
            "dosya": "0002-bpe-tokenizer-sifirdan.html",
            "ad": "BPE tokenizasyonu sıfırdan",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Dikkat ve konum kodlama",
        "dersler": [
          {
            "dosya": "0003-gomme-ve-olcekli-nokta-carpimi-dikkat.html",
            "ad": "Gömme ve ölçekli nokta çarpımı dikkat",
            "hazir": false
          },
          {
            "dosya": "0004-cok-basli-dikkat-ve-maskeleme.html",
            "ad": "Çok başlı dikkat ve maskeleme",
            "hazir": false
          },
          {
            "dosya": "0005-konum-kodlama-mutlak-ve-rope.html",
            "ad": "Konum kodlama: mutlak ve RoPE",
            "hazir": false
          },
          {
            "dosya": "0006-rope-ile-baglam-uzatma.html",
            "ad": "RoPE ile bağlam uzatma",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Transformer ve sıfırdan GPT",
        "dersler": [
          {
            "dosya": "0007-transformer-blogu.html",
            "ad": "Transformer bloğunun tamamı",
            "hazir": false
          },
          {
            "dosya": "0008-sifirdan-gpt-model-ve-egitim.html",
            "ad": "Sıfırdan GPT: model ve eğitim",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Ön eğitim",
        "dersler": [
          {
            "dosya": "0009-on-egitim-verisi.html",
            "ad": "Ön eğitim verisi ve veri hattı",
            "hazir": false
          },
          {
            "dosya": "0010-olcekleme-yasalari.html",
            "ad": "Ölçekleme yasaları ve hesap bütçesi",
            "hazir": false
          },
          {
            "dosya": "0011-on-egitimde-kararlilik.html",
            "ad": "Ön eğitimde kararlılık",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Çıkarım",
        "dersler": [
          {
            "dosya": "0012-kod-cozme-ve-ornekleme.html",
            "ad": "Kod çözme ve örnekleme stratejileri",
            "hazir": false
          },
          {
            "dosya": "0013-kv-onbellek-mqa-gqa.html",
            "ad": "KV önbellek, MQA ve GQA",
            "hazir": false
          },
          {
            "dosya": "0014-flashattention.html",
            "ad": "FlashAttention: çevrimiçi softmax ve döşeme",
            "hazir": false
          },
          {
            "dosya": "0015-llm-nicemleme-gptq-awq-gguf.html",
            "ad": "LLM nicemleme: GPTQ, AWQ, GGUF",
            "hazir": false
          },
          {
            "dosya": "0016-vllm-ve-pagedattention.html",
            "ad": "vLLM ve PagedAttention ile sunum",
            "hazir": false
          },
          {
            "dosya": "0017-proje-rope-ve-kv-onbellekli-gpt.html",
            "ad": "Proje: RoPE ve KV önbellekli GPT",
            "hazir": false
          }
        ]
      },
      {
        "ad": "İnce ayar, hizalama ve değerlendirme",
        "dersler": [
          {
            "dosya": "0018-sft-talimat-ince-ayari.html",
            "ad": "Denetimli ince ayar (SFT)",
            "hazir": false
          },
          {
            "dosya": "0019-lora-turetmesi.html",
            "ad": "LoRA: düşük ranklı adaptörün türetmesi",
            "hazir": false
          },
          {
            "dosya": "0020-qlora-nf4.html",
            "ad": "QLoRA: NF4 ve 4-bit adaptör eğitimi",
            "hazir": false
          },
          {
            "dosya": "0021-rlhf-odul-modeli-ppo-grpo.html",
            "ad": "RLHF: ödül modeli, PPO ve GRPO",
            "hazir": false
          },
          {
            "dosya": "0022-dpo-turetmesi.html",
            "ad": "DPO: doğrudan tercih optimizasyonunun türetmesi",
            "hazir": false
          },
          {
            "dosya": "0023-llm-degerlendirmesi.html",
            "ad": "LLM değerlendirmesi: ölçütler ve istatistik",
            "hazir": false
          },
          {
            "dosya": "0024-proje-bpe-ve-qlora-ince-ayari.html",
            "ad": "Proje: BPE tokenizer ve QLoRA ince ayarı",
            "hazir": false
          }
        ]
      },
      {
        "ad": "RAG ve ajanlar",
        "dersler": [
          {
            "dosya": "0025-rag-geri-getirme-ve-uretim.html",
            "ad": "RAG: geri getirme ve üretim",
            "hazir": false
          },
          {
            "dosya": "0026-ajanlar-ve-arac-kullanimi.html",
            "ad": "Ajanlar ve araç kullanımı",
            "hazir": false
          },
          {
            "dosya": "0027-proje-rag-ve-arac-cagiran-ajan.html",
            "ad": "Proje: RAG ve araç çağıran ajan",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Görü-dil modelleri",
        "dersler": [
          {
            "dosya": "0028-clip-ve-siglip-kayiplari.html",
            "ad": "CLIP ve SigLIP kayıpları",
            "hazir": false
          },
          {
            "dosya": "0029-blip2-ve-q-former.html",
            "ad": "BLIP-2: Q-Former ile görüntüyü dil modeline bağlamak",
            "hazir": false
          },
          {
            "dosya": "0030-llava-gorsel-talimat.html",
            "ad": "LLaVA: görsel talimat ince ayarı",
            "hazir": false
          },
          {
            "dosya": "0031-guncel-acik-vlmler-qwen-vl.html",
            "ad": "Güncel açık VLM'ler ve Qwen-VL ailesi",
            "hazir": false
          },
          {
            "dosya": "0032-vlm-ile-video-anlama.html",
            "ad": "VLM ile video anlama",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Mekanistik yorumlanabilirlik",
        "dersler": [
          {
            "dosya": "0033-mekanistik-yorumlanabilirlik.html",
            "ad": "Mekanistik yorumlanabilirliğe giriş",
            "hazir": false
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-7/lessons/"
  },
  {
    "no": 8,
    "ad": "Üretim, hız ve ML sistemleri",
    "moduller": [
      {
        "ad": "GPU, CUDA ve profil çıkarma",
        "dersler": [
          {
            "dosya": "0001-gpu-mimarisi-roofline.html",
            "ad": "GPU mimarisi ve roofline modeli",
            "hazir": false
          },
          {
            "dosya": "0002-cuda-is-parcacigi-hiyerarsisi.html",
            "ad": "CUDA iş parçacığı hiyerarşisi",
            "hazir": false
          },
          {
            "dosya": "0003-cuda-bellek-hiyerarsisi.html",
            "ad": "CUDA bellek hiyerarşisi ve birleştirilmiş erişim",
            "hazir": false
          },
          {
            "dosya": "0004-cuda-akislar-cuda-graphs.html",
            "ad": "Akışlar, eşzamansız kopya ve CUDA Graphs",
            "hazir": false
          },
          {
            "dosya": "0005-cikarim-profili-nsight-systems.html",
            "ad": "Çıkarım profili: Nsight Systems ve PyTorch profiler",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Model sıkıştırma",
        "dersler": [
          {
            "dosya": "0006-nicemleme-olcek-sifir-noktasi.html",
            "ad": "Nicemleme: ölçek ve sıfır noktası",
            "hazir": false
          },
          {
            "dosya": "0007-ptq-kalibrasyon.html",
            "ad": "Eğitim sonrası nicemleme ve kalibrasyon",
            "hazir": false
          },
          {
            "dosya": "0008-qat-duz-gecis-tahmincisi.html",
            "ad": "Nicemlemeye duyarlı eğitim ve düz-geçiş tahmincisi",
            "hazir": false
          },
          {
            "dosya": "0009-fp8-int8-dogruluk-kaybi.html",
            "ad": "FP16, FP8 ve INT8: doğruluk kaybı",
            "hazir": false
          },
          {
            "dosya": "0010-budama-seyreklik.html",
            "ad": "Budama ve seyreklik",
            "hazir": false
          },
          {
            "dosya": "0011-bilgi-damitma-verimli-mimari.html",
            "ad": "Bilgi damıtma ve verimli öğrenci mimarisi",
            "hazir": false
          }
        ]
      },
      {
        "ad": "ONNX, TensorRT ve OpenVINO",
        "dersler": [
          {
            "dosya": "0012-onnx-disa-aktarma-grafik.html",
            "ad": "ONNX dışa aktarma ve hesap grafı",
            "hazir": false
          },
          {
            "dosya": "0013-onnx-runtime-saglayicilar.html",
            "ad": "ONNX Runtime ve yürütme sağlayıcıları",
            "hazir": false
          },
          {
            "dosya": "0014-tensorrt-motor-derleme.html",
            "ad": "TensorRT motoru: derleme ve katman füzyonu",
            "hazir": false
          },
          {
            "dosya": "0015-tensorrt-nicemleme-hassasiyet.html",
            "ad": "TensorRT'de hassasiyet ve INT8/FP8 kalibrasyonu",
            "hazir": false
          },
          {
            "dosya": "0016-tensorrt-eklenti.html",
            "ad": "TensorRT eklentisi yazmak",
            "hazir": false
          },
          {
            "dosya": "0017-openvino-nncf.html",
            "ad": "OpenVINO ve NNCF",
            "hazir": false
          },
          {
            "dosya": "0018-torch-export-executorch.html",
            "ad": "torch.export, AOTInductor ve ExecuTorch",
            "hazir": false
          },
          {
            "dosya": "0019-proje-yolo-tensorrt-fp16-int8.html",
            "ad": "Proje: YOLO'yu TensorRT ile FP16 ve INT8 derlemek",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Toplu çıkarım ve model sunumu",
        "dersler": [
          {
            "dosya": "0020-dinamik-batch-gecikme-verim.html",
            "ad": "Toplu çıkarım ve dinamik batch",
            "hazir": false
          },
          {
            "dosya": "0021-triton-model-sunumu.html",
            "ad": "Triton Inference Server ile model sunumu",
            "hazir": false
          },
          {
            "dosya": "0022-proje-triton-dinamik-batch.html",
            "ad": "Proje: Triton'da dinamik batch ölçümü",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Video hattı ve kenar cihazlar",
        "dersler": [
          {
            "dosya": "0023-rtsp-ffmpeg-donanim-kod-cozme.html",
            "ad": "RTSP, FFmpeg ve donanım kod çözme",
            "hazir": false
          },
          {
            "dosya": "0024-gstreamer-hatti.html",
            "ad": "GStreamer ile video hattı",
            "hazir": false
          },
          {
            "dosya": "0025-deepstream-hatti.html",
            "ad": "DeepStream ile çok akışlı analitik",
            "hazir": false
          },
          {
            "dosya": "0026-proje-deepstream-dort-rtsp.html",
            "ad": "Proje: dört RTSP akışını DeepStream ile işlemek",
            "hazir": false
          },
          {
            "dosya": "0027-jetson-guc-bellek-sicaklik.html",
            "ad": "Jetson: güç modu, bellek ve sıcaklık",
            "hazir": false
          }
        ]
      },
      {
        "ad": "MLOps, izleme ve ML sistem tasarımı",
        "dersler": [
          {
            "dosya": "0028-dvc-veri-surumleme.html",
            "ad": "DVC ile veri sürümleme ve yeniden üretilebilir hat",
            "hazir": false
          },
          {
            "dosya": "0029-mlflow-model-kaydi-ve-ci.html",
            "ad": "MLflow model kaydı ve CI kalite kapısı",
            "hazir": false
          },
          {
            "dosya": "0030-izleme-veri-kaymasi.html",
            "ad": "Üretimde izleme, veri kayması ve veri merkezli YZ",
            "hazir": false
          },
          {
            "dosya": "0031-ml-sistem-tasarimi.html",
            "ad": "ML sistem tasarımı",
            "hazir": false
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-8/lessons/"
  },
  {
    "no": 9,
    "ad": "Araştırma becerisi ve teknik yazarlık",
    "moduller": [
      {
        "ad": "Makale okuma ve takip",
        "dersler": [
          {
            "dosya": "0001-uc-gecisli-makale-okuma.html",
            "ad": "Üç geçişli makale okuma",
            "hazir": false
          },
          {
            "dosya": "0002-makale-takip-kaynaklari.html",
            "ad": "Makale takip kaynakları",
            "hazir": false
          },
          {
            "dosya": "0003-konferanslar-hakem-sureci.html",
            "ad": "Konferanslar ve hakem süreci",
            "hazir": false
          },
          {
            "dosya": "0004-proje-uc-cvpr-makalesi.html",
            "ad": "Proje: üç CVPR makalesini Keshav yöntemiyle okumak",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Araştırma yönü, yeniden üretme ve deney tasarımı",
        "dersler": [
          {
            "dosya": "0005-arastirma-yonu-gunluk.html",
            "ad": "Araştırma yönü ve araştırma günlüğü",
            "hazir": false
          },
          {
            "dosya": "0006-makale-yeniden-uretme.html",
            "ad": "Makale yeniden üretme",
            "hazir": false
          },
          {
            "dosya": "0007-deney-tasarimi-ablation.html",
            "ad": "Deney tasarımı ve ablation",
            "hazir": false
          },
          {
            "dosya": "0008-istatistiksel-karsilastirma.html",
            "ad": "Deney sonuçlarının istatistiksel karşılaştırması",
            "hazir": false
          },
          {
            "dosya": "0009-proje-makale-yeniden-uretme.html",
            "ad": "Proje: bir makalenin ana sonucunu yeniden üretmek",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Açık kaynak ve Kaggle",
        "dersler": [
          {
            "dosya": "0010-acik-kaynak-katki.html",
            "ad": "Açık kaynağa katkı",
            "hazir": false
          },
          {
            "dosya": "0011-kaggle-cozum-arsivleri.html",
            "ad": "Kaggle ve çözüm arşivleri",
            "hazir": false
          }
        ]
      },
      {
        "ad": "Teknik yazarlık ve yayın",
        "dersler": [
          {
            "dosya": "0012-teknik-yazi-distill-tarzi.html",
            "ad": "Teknik yazı ve Distill tarzı anlatım",
            "hazir": false
          },
          {
            "dosya": "0013-sekil-uretimi-matplotlib-excalidraw.html",
            "ad": "Şekil üretimi: matplotlib ve excalidraw",
            "hazir": false
          },
          {
            "dosya": "0014-manim-animasyon.html",
            "ad": "Manim ile algoritma animasyonu",
            "hazir": false
          },
          {
            "dosya": "0015-medium-okur-buyutme.html",
            "ad": "Medium'da yayın ve okur büyütme",
            "hazir": false
          },
          {
            "dosya": "0016-proje-teknik-yazi-yayini.html",
            "ad": "Proje: üretim projesinden teknik yazı yayımlamak",
            "hazir": false
          }
        ]
      }
    ],
    "dizin": "https://rose-omer.github.io/ml-yol-haritasi/asama-9/index.html",
    "dersKoku": "https://rose-omer.github.io/ml-yol-haritasi/asama-9/lessons/"
  }
];

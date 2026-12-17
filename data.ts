import { ProfileData } from './types';

export const portfolioData: ProfileData = {
  name: "Ömer Faruk Köse",
  title: "Yazılım Mühendisi",
  role: "İyex Teknoloji · Yapay Zekâ ve Görüntü İşleme Mühendisi",
  tagline: "Derin öğrenme modellerini sahada çalışan ürünlere dönüştüren yapay zekâ ve görüntü işleme mühendisi.",
  bio: "Yazılım Mühendisliği mezunuyum (GNO 3,14). İyex Teknoloji'de sahada çalışan iki endüstriyel yapay zekâ ürünü geliştiriyorum: 3 sahada çalışan YOLO tabanlı video yönetim sistemi ve günde 1.200 lastik okuyan OCR sistemi. Derin öğrenme modellerini FastAPI, PostgreSQL ve React ile uçtan uca, kapalı ağda çalışan ürünlere dönüştürüyorum.",
  email: "koseomer332@gmail.com",
  phone: "+90 (507) 496 24 01",
  github: "https://github.com/rose-omer",
  linkedin: "https://linkedin.com/in/omerkose38",
  medium: "https://medium.com/@omersofware",
  cvUrl: "/cv/Omer-Faruk-Kose-CV.pdf",
  formEndpoint: "",
  location: "Kayseri, Türkiye",
  skills: [
    // Araçlar ve Diller
    { name: "Python", level: 95, category: "Diller" },
    { name: "SQL", level: 90, category: "Diller" },
    { name: "NoSQL", level: 85, category: "Diller" },
    { name: "Java", level: 85, category: "Diller" },
    { name: "NodeJs", level: 80, category: "Diller" },
    { name: "Kotlin", level: 75, category: "Diller" },
    { name: "Html/Css", level: 90, category: "Diller" },
    { name: "Javascript", level: 85, category: "Diller" },
    // Framework
    { name: "Selenium", level: 80, category: "Framework" },
    { name: "Tensorflow", level: 85, category: "Framework" },
    { name: "Flask", level: 80, category: "Framework" },
    { name: "Django", level: 75, category: "Framework" },
    { name: "PyTorch", level: 85, category: "Framework" },
    { name: "FastAPI", level: 85, category: "Framework" },
    { name: "React", level: 80, category: "Framework" },
    // Tanıdık Kütüphane
    { name: "OpenCV", level: 90, category: "Kütüphane" },
    { name: "Pandas", level: 85, category: "Kütüphane" },
    { name: "Numpy", level: 85, category: "Kütüphane" },
    { name: "Matplotlib", level: 80, category: "Kütüphane" },
    { name: "PyQT", level: 75, category: "Kütüphane" },
    { name: "Docker", level: 70, category: "Araçlar" },
    { name: "PostgreSQL", level: 85, category: "Araçlar" },
    { name: "TensorRT", level: 75, category: "Araçlar" },
    { name: "Linux", level: 75, category: "Araçlar" },
    { name: "YOLO", level: 85, category: "Kütüphane" },
    { name: "MediaPipe", level: 80, category: "Kütüphane" },
  ],
  experience: [
    {
      id: "exp-iyex",
      role: "Yapay Zekâ ve Görüntü İşleme Mühendisi",
      company: "İyex Teknoloji",
      logo: "/logos/iyex.png",
      period: "Haziran 2026 — Günümüz · Ankara (Şubat – Haziran 2026 stajyer)",
      description: "IyexVMS: güvenlik kameralarını yapay zekâ ile izleyen, kapalı ağda çalışan video yönetim sistemi (3 sahada aktif). YOLO modellerini kameralara bağladım; hangi modelin hangi bölgede ve saatte çalışacağını seçen kural motorunu yazdım. Her kamera ayrı süreçte çalışır; çöken süreç kendiliğinden yeniden başlar.\nLastiksayar: günde ~1.200 lastiğin yanağındaki marka, ebat ve DOT bilgisini okuyup etiketleyen sistem. Birden çok OCR motorunu birleştirerek %94–96 okuma doğruluğuna ulaştım; yazı bulma modelini TensorRT ile hızlandırarak okuma süresini yaklaşık 2,2 kat kısalttım. Siemens S7 PLC, etiket yazıcısı ve QR okuyucu sürücülerini yazdım."
    },
    {
      id: "exp-seasoftw",
      role: "Yazılım Programcısı",
      company: "SeaSoftw",
      logo: "/logos/seasoftw.png",
      period: "Eylül — Ekim 2025 · Proje bazlı",
      description: "arikogluyapi.com arayüzünü tasarladım; hosting ve canlıya alımı CI/CD ile yönettim, teknik SEO ile organik trafiği artırdım."
    },
    {
      id: "exp-emar",
      role: "Stajyer Yazılım Geliştirici",
      company: "Emar Proje Yazılım Danışmanlık",
      logo: "/logos/emar.png",
      period: "Haziran — Ağustos 2025 · Kayseri",
      description: "SQL sorguları ve veri yönetimi üzerinde çalıştım; şirket içi süreçler için CRM yönetim paneli geliştirdim. Yapay zekâ destekli kurumsal uygulamalarla operasyonel verimliliği artırdım."
    },
    {
      id: "exp-gini",
      role: "Arama Kalitesi Geliştirme Uzmanı",
      company: "Gini Talent",
      logo: "/logos/gini.png",
      period: "Ekim 2022 — Eylül 2024 · Yarı zamanlı",
      description: "Arama motoru algoritmalarının doğruluğunu artırmak için veri analizi ve içerik değerlendirme süreçlerini yönettim."
    }
  ],
  education: [
    {
      id: "edu1",
      degree: "Yazılım Mühendisliği, Lisans",
      school: "Mehmet Akif Ersoy Üniversitesi",
      period: "2022 — Haziran 2026",
      description: "GNO: 3,14 / 4,00"
    }
  ],
  projects: [
    // İyex işleri: kapalı kaynak; görsel yerine akış şeması. Olgular yalnız exp-iyex'ten.
    {
      id: "iyexvms",
      title: "IyexVMS",
      shortDescription: "Güvenlik kameralarını yapay zekâ ile izleyen, kapalı ağda çalışan video yönetim sistemi.",
      fullDescription: "YOLO modellerini kameralara bağladım; hangi modelin hangi bölgede ve saatte çalışacağını seçen kural motorunu yazdım. Her kamera ayrı süreçte çalışır; çöken süreç kendiliğinden yeniden başlar. Sistem 3 sahada aktif.",
      technologies: ["Python", "YOLO", "FastAPI", "PostgreSQL", "React"],
      category: "Görüntü İşleme",
      org: "İyex Teknoloji · kapalı kaynak",
      diagram: "vms",
      features: [
        "YOLO modelleri kameralara bağlı; sistem 3 sahada aktif",
        "Hangi modelin hangi bölgede ve saatte çalışacağını seçen kural motoru",
        "Her kamera ayrı süreçte; çöken süreç kendiliğinden yeniden başlar"
      ]
    },
    {
      id: "lastiksayar",
      title: "Lastiksayar",
      shortDescription: "Günde ~1.200 lastiğin yanağındaki marka, ebat ve DOT bilgisini okuyup etiketleyen sistem.",
      fullDescription: "Birden çok OCR motorunu birleştirerek %94–96 okuma doğruluğuna ulaştım. Yazı bulma modelini TensorRT ile hızlandırarak okuma süresini yaklaşık 2,2 kat kısalttım. Siemens S7 PLC, etiket yazıcısı ve QR okuyucu sürücülerini yazdım.",
      technologies: ["Python", "OCR", "TensorRT", "Siemens S7 PLC", "FastAPI", "PostgreSQL", "React"],
      category: "Görüntü İşleme",
      org: "İyex Teknoloji · kapalı kaynak",
      diagram: "lastik",
      features: [
        "Birden çok OCR motorunun birleşimi: %94–96 okuma doğruluğu",
        "TensorRT ile hızlandırılmış yazı bulma: okuma süresi ~2,2 kat kısa",
        "Siemens S7 PLC, etiket yazıcısı ve QR okuyucu sürücüleri"
      ]
    },
    {
      id: "goren-goz",
      title: "Gören Göz",
      shortDescription: "Görme engelliler için sesli engel uyarısı ve Türkçe soru-cevap veren mobil asistan.",
      fullDescription: "Telefon kamerası önü izler; uygulama tehlikeyi sesle, titreşimle ve kısa Türkçe cümleyle bildirir. Algılama şimdilik sunucuda MiDaS derinlik ve YOLO ile çalışır. Uyarı motoru çarpışma süresi (TTC), nesne boyundan mesafe ve histerezis kullanır. Baston ya da rehber köpeğin yerini tutmaz; yardımcı bir araçtır.",
      technologies: ["Flutter", "FastAPI", "YOLO", "MiDaS", "Python"],
      imageUrl: "/projects/goren-goz.png",
      githubUrl: "https://github.com/rose-omer/goren_goz_mobil.app",
      category: "Görüntü İşleme",
      features: [
        "Dört bantlı yürüyüş ekranı, TalkBack ve haptik desen",
        "TTC, mesafe ve histerezis ile uyarı motoru",
        "Kameradan Türkçe soru-cevap (VLM)",
        "API anahtarı ve hız sınırı olan FastAPI backend"
      ]
    },
    {
      id: "spam-mail",
      title: "SpamMailD",
      shortDescription: "Bir e-postayı 0–100 risk skoru ve nedenleriyle değerlendiren servis ve web paneli.",
      fullDescription: "Bir .eml dosyasını ya da ham maili alır. İçerik modeli, kimlik doğrulama (SPF/DKIM/DMARC), URL ve ek analizi ayrı ayrı çalışır; sonuç tek bir risk skoru ve okunur nedenlerdir. Servis hiçbir bağlantıyı açmaz ya da indirmez. EMAR Proje stajında geliştirildi.",
      technologies: ["Python", "FastAPI", "Scikit-learn", "NLP"],
      imageUrl: "/projects/spam-mail.png",
      githubUrl: "https://github.com/rose-omer/Spam-Mail-Detection",
      liveUrl: "https://spammaild.onrender.com/",
      category: "Makine Öğrenmesi",
      features: [
        "Dört ayrı analiz, tek risk skoru",
        "Kararı belirleyen nedenlerin listesi",
        "URL sezgileri: punycode, IP, bağlantı metni uyuşmazlığı",
        "Ek kontrolü: çift uzantı, makro, hash sorgusu"
      ]
    },
    {
      id: "sketch-to-code",
      title: "Sketch-to-Code",
      shortDescription: "Kâğıda çizilmiş sayfa taslağını düzeltir, düzeni algılar ve HTML sayfasına çevirir.",
      fullDescription: "Taslak fotoğrafının perspektifini ve gölgesini düzeltir, kutuları algılar ve bunları Gemini'ye düzen ipucu olarak verir. Üretilen sayfa yalıtılmış bir çerçevede, gerçek cihaz genişliğinde önizlenir. Sayfa sohbetle düzeltilir; her istek yeni bir sürümdür.",
      technologies: ["Python", "OpenCV", "Streamlit", "Gemini"],
      imageUrl: "/projects/sketch-to-code.jpg",
      githubUrl: "https://github.com/rose-omer/Sketch-to-Code-AI",
      liveUrl: "https://sketch-to-code-ai.onrender.com/",
      category: "Görüntü İşleme",
      features: [
        "Perspektif ve gölge düzeltme",
        "Kutu ve renk paleti algılama",
        "Masaüstü, tablet ve mobil önizleme",
        "Sürüm geçmişi, fark ve ZIP indirme"
      ]
    },
    {
      id: "biz-ikimiz",
      title: "Biz İkimiz",
      shortDescription: "Sevgilimle ikimiz için yazdığım uygulama: gün sayacı, sohbet, anılar, sanal yavru ve 19 oyun.",
      fullDescription: "İki kişilik, ücretsiz bir uygulama. Statik site ve Supabase ile çalışır; telefona PWA ya da Android APK olarak kurulur. Her cihaz odaya onayla girer. Sohbet, anılar, mektuplar ve özel günler ikisi arasında anlık eşitlenir. Birlikte bakılan sanal bir yavru ve iki kişilik 19 oyun içerir.",
      technologies: ["JavaScript", "Supabase", "PWA", "Capacitor", "Firebase"],
      imageUrl: "/projects/biz-ikimiz.png",
      githubUrl: "https://github.com/rose-omer/bizim-oyunlar",
      liveUrl: "https://rose-omer.github.io/bizim-oyunlar/",
      downloadUrl: "https://rose-omer.github.io/bizim-oyunlar/indir/",
      category: "Web",
      features: [
        "Fotoğraflı ve sesli mesajlaşma, tepki, görüldü bilgisi",
        "Sanal yavru: ikiniz de bakınca büyür",
        "19 iki kişilik oyun: tavla, satranç, pişti, amiral battı ve diğerleri",
        "Anlık bildirim (Web Push ve FCM) ve Android ana ekran widget'ı"
      ]
    },
    {
      id: "kendin-yap",
      title: "Kendin Yap",
      shortDescription: "ESP32 ve Arduino projesini fikirden çalışan devreye kuran site; yapay zekâya anlat, tarayıcıda simüle et.",
      fullDescription: "Fikrini yazarsın; yapay zekâ (Claude, Gemini ya da GPT) parçaları seçer, kabloları gerçek pin adlarıyla bağlar, kodu ve test listesini yazar. Site sonucu kısa devre, yanlış gerilim ve bilinmeyen pin için denetler, sorun varsa düzelttirir. Kod tarayıcıda çalışır: Uno için avr8js, ESP32 için WebAssembly'ye derlenmiş Arduino API taklidi. 57 hazır proje ve etkileşimli bağlantı şeması içerir.",
      technologies: ["React", "Vite", "avr8js", "WebAssembly", "Claude API"],
      imageUrl: "/projects/kendin-yap.png",
      githubUrl: "https://github.com/rose-omer/kendin-yap",
      liveUrl: "https://rose-omer.github.io/kendin-yap/",
      category: "Web",
      features: [
        "Anlatımdan proje: parça, kablo, kod, montaj ve test",
        "ESP32 (Wi-Fi, MQTT, BLE) ve Uno simülasyonu tarayıcıda",
        "Bağlantı denetimi: kısa devre, 5 V → 3,3 V, yalnız giriş pini",
        "57 hazır proje, gerçek görünüşlü etkileşimli şema"
      ]
    },
    {
      id: "gelir-gider",
      title: "Gelir Gider",
      shortDescription: "Maaşa kadar günde ne kadar harcayabileceğini gösteren, verisi cihazda kalan bütçe defteri.",
      fullDescription: "Telefonda çalışan kişisel gelir-gider defteri. Kira, fatura, taksit ve kart ekstrelerini maaştan maaşa gün gün yürütür; ödemelerden sonra günde ne kaldığını gösterir. Banka dökümlerini (CSV, Excel, PDF) cihazda okur ve düzenli ödemelerle eşleştirir. Sunucu ve hesap yoktur, internetsiz açılır; Android uygulaması Capacitor ile paketlenir. Görseldeki veriler uydurmadır.",
      technologies: ["React", "TypeScript", "Dexie", "Capacitor", "PWA"],
      imageUrl: "/projects/gelir-gider.png",
      githubUrl: "https://github.com/rose-omer/gelir-gider",
      liveUrl: "https://rose-omer.github.io/gelir-gider/",
      category: "Web",
      features: [
        "Ödeme planı: kart ekstresi, taksit ve faturalar gün gün",
        "Banka dökümünü içe aktarma, tekrar eden satırı ayıklama",
        "Harcama takvimi, bütçe sınırları ve birikim hedefi",
        "Parolayla şifreli yedek (AES-GCM)"
      ]
    },
    {
      id: "skin-lesion",
      title: "Dermoskopi Lezyon Sınıflandırma",
      shortDescription: "Dermoskopi görüntüsünden kalibre malign olasılığı ve Grad-CAM açıklaması veren hat.",
      fullDescription: "Eşiği doğrulama kümesinde seçen, olasılığı kalibre eden ve kararını Grad-CAM ile gösteren tekrarlanabilir bir PyTorch/timm hattı. Eğitim ve araştırma demosudur; tıbbi teşhis değildir.",
      technologies: ["PyTorch", "timm", "ONNX", "Grad-CAM", "Python"],
      imageUrl: "/projects/skin-lesion.png",
      githubUrl: "https://github.com/rose-omer/Skin-Cancer-Classification",
      liveUrl: "https://skin-lesion-demo-2cf7.onrender.com/",
      category: "Makine Öğrenmesi",
      features: [
        "Doğrulama kümesinde seçilen karar eşiği",
        "Olasılık kalibrasyonu",
        "Grad-CAM ile görsel açıklama",
        "EfficientNetV2-S: resmî test kümesinde AUROC 0.963",
        "Canlı demo ONNX ile torch kurmadan çalışır"
      ]
    },
    {
      id: "histopatoloji",
      title: "Meme Kanseri Histopatoloji",
      shortDescription: "MiDeSeC'te mitoz tespiti ve NuSeC'te çekirdek segmentasyonu; sızıntısız, test bir kez ölçülür.",
      fullDescription: "Ankara Üniversitesi MiDeSeC ve NuSeC veri setlerinde iki hat: YOLO11 ile mitoz tespiti, U-Net ve watershed ile çekirdek segmentasyonu. Kaggle sınav defterlerimdeki veri sızıntısını, sayıma dayalı ölçümü ve elle yazılmış tabloları düzelttim. Test kümesi yalnız bir kez ölçülür; bütün tablolar koddan üretilir. Eğitim ve araştırma çalışmasıdır.",
      technologies: ["PyTorch", "YOLO11", "U-Net", "scikit-image", "Python"],
      imageUrl: "/projects/histopatoloji.png",
      githubUrl: "https://github.com/rose-omer/Meme-Kanseri-Histopatoloji",
      category: "Görüntü İşleme",
      features: [
        "Mitoz: merkez mesafeli birebir eşleşmeyle test F1 0,53–0,62",
        "Çekirdek: gerçek örnek maskesiyle AJI 0,638, PQ 0,644",
        "Boya normalizasyonu ve bulanık mantık için ablation, 3 tohum",
        "Eşik ve parametreler val'de seçilir; test ikinci kez koşmaz"
      ]
    },
    {
      id: "stajyer-asistani",
      title: "Stajyer Asistanı",
      shortDescription: "Şirketleri bulan, kaynak göstererek analiz eden ve onaylı başvuru maili yazan asistan.",
      fullDescription: "Staj arayan öğrenci için başvuru asistanı. Şehir ya da teknokentteki şirketleri bulur, her şirketi kaynak göstererek analiz eder ve kişiselleştirilmiş mail taslağı yazar. Mail yalnız kullanıcı okuyup onaylayınca, kullanıcının kendi Gmail hesabından gider.",
      technologies: ["React", "Supabase", "Gemini", "Gmail API"],
      imageUrl: "/projects/stajyer-asistani.png",
      githubUrl: "https://github.com/rose-omer/stajyer-asistani",
      liveUrl: "https://rose-omer.github.io/stajyer-asistani/",
      category: "Web",
      features: [
        "PDF özgeçmişten profil önerisi",
        "Kaynaklı şirket analizi",
        "Onay kuyruğu: hiçbir mail onaysız gitmez",
        "Satır düzeyinde güvenlik (RLS)"
      ]
    },
    {
      id: "musteri-paneli",
      title: "Müşteri Yönetim Paneli",
      shortDescription: "İSG firması için harita, filtre, Excel içe aktarım ve rol tabanlı yetkili müşteri paneli.",
      fullDescription: "İş sağlığı ve güvenliği hizmeti veren bir firmanın müşterilerini tehlike sınıfı, fatura ve ödeme durumu ve saha ziyaretiyle birlikte tutar. Yetkiyi rol tabanlı Policy'ler belirler. Excel listesi önizlenerek içe aktarılır; her değişiklik denetim kaydına düşer.",
      technologies: ["Laravel", "Filament", "PHP", "Livewire"],
      imageUrl: "/projects/musteri-paneli.png",
      githubUrl: "https://github.com/rose-omer/MusteriYonetimPaneli",
      liveUrl: "https://musteri-yonetim-paneli.onrender.com/",
      category: "Web",
      features: [
        "İl haritasıyla süzülen müşteri listesi",
        "Gösterge paneli ve gecikmiş ödemeler",
        "Önizlemeli Excel içe aktarım",
        "Rol tabanlı yetki ve denetim kaydı"
      ]
    },
    {
      id: "tahmin-oyunu",
      title: "Akıllı Tahmin Oyunu",
      shortDescription: "Aklınızdakini en çok 30 evet/hayır sorusunda bulan ve her oyundan öğrenen oyun.",
      fullDescription: "Soru ağacıyla başlar. Ağaç bitince Bayes güncellemesi ve beklenen bilgi kazancıyla soru seçen öğrenen motor devam eder. Yanlış tahminde doğru cevap kaydedilir; motor o oyunun cevaplarını öğrenir. EMAR Proje stajında geliştirildi.",
      technologies: ["Next.js", "TypeScript", "Prisma", "Gemini"],
      imageUrl: "/projects/tahmin-oyunu.png",
      githubUrl: "https://github.com/rose-omer/Akilli-Tahmin-Oyunu",
      liveUrl: "https://rose-omer.github.io/Akilli-Tahmin-Oyunu/",
      category: "Web",
      features: [
        "Bayes güncellemesi ve bilgi kazancıyla soru seçimi",
        "Her oyundan öğrenen motor",
        "Klavye kısayolları ve ekran okuyucu desteği",
        "Haftalık başarı istatistikleri"
      ]
    },
    {
      id: "kisilik-testi",
      title: "Kişilik ve İlişki Testi",
      shortDescription: "16 soruluk kişilik testi ve iki kişilik uyum testi; cevapları Gemini yorumlar.",
      fullDescription: "Model serbest metin yerine JSON şemasına uyan yapılandırılmış çıktı döner. Sonuç dört eksenli bir kart olarak gösterilir ve Open Graph görseliyle paylaşılabilir bir bağlantı üretilir.",
      technologies: ["Flask", "Postgres", "Gemini", "Pydantic"],
      imageUrl: "/projects/kisilik-testi.png",
      githubUrl: "https://github.com/rose-omer/Personality-and-Relationship",
      liveUrl: "https://personality-and-relationship.onrender.com",
      category: "Web",
      features: [
        "Şemaya bağlı yapılandırılmış AI çıktısı",
        "Dört eksenli sonuç kartı",
        "Paylaşım görseli (1200x630)",
        "CSRF koruması ve hız sınırı"
      ]
    }
  ],
  certificates: [
    {
      id: "cert1",
      title: "Python ile makine öğrenmesi (yapay zeka) atölyesi (70saat)",
      issuer: "Atölye"
    },
    {
      id: "cert2",
      title: "Aygaz Görüntü İşleme Bootcamp",
      issuer: "Aygaz"
    },
    {
      id: "cert3",
      title: "Aygaz Veri Analizi Bootcamp",
      issuer: "Aygaz"
    }
  ],
  references: [
    {
      id: "ref1",
      name: "Çağatay Yağmur",
      role: "Data Engineer",
      company: "BIS",
      location: "İstanbul"
    },
    {
      id: "ref2",
      name: "Mehmet Emre Doğan",
      role: "Software Developer",
      company: "Emar Proje",
      location: "Kayseri"
    },
    {
      id: "ref3",
      name: "Yavuz Akay",
      role: "Kurucu",
      company: "İyex Teknoloji",
      location: "Ankara"
    }
  ]
};

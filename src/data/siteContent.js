// Sitenin herkese açık içeriği. LinkedIn ve GitHub profilleriyle aynı tutulur.
// İçeriği değiştirmek için bu dosyayı düzenleyip push etmen yeterli.

export const SITE_PROFILE = {
  name: "Furkan Enes Kum",
  title: "Yazılım Mühendisliği Öğrencisi @ Yakın Doğu Üniversitesi",
  badge: "3. sınıf öğrencisi · Staj fırsatlarına açık",
  slogan:
    "Yazılım geliştirmeyi öğrenmeye ve projeler üzerinde çalışarak kendimi geliştirmeye devam ediyorum.",
  about: [
    "Yakın Doğu Üniversitesi'nde İngilizce Yazılım Mühendisliği 3. sınıf öğrencisiyim.",
    "Python ve JavaScript ile programlama yapıyor, kişisel projelerimde FastAPI, React ve Electron kullanıyorum.",
    "Projelerde yalnızca kod yazmaya değil; veri modelini, API yapısını ve uygulamanın parçalarının nasıl birlikte çalıştığını anlamaya önem veriyorum.",
    "Öğrendiklerimi gerçek projelerde uygulamak için yazılım geliştirme alanında staj fırsatı arıyorum.",
  ],
  location: "Lefkoşa, Kıbrıs",
  education: "Yakın Doğu Üniversitesi — Yazılım Mühendisliği (İngilizce) · Lisans, 2023–2028 · 3. sınıf",
  profileImageUrl: "/projects/profil.jpeg",
  heroImageUrl: "/projects/profil-yakin.jpg",
  aboutImageUrl: "/projects/hakkimda.jpeg",
  email: "kumfurkanenes1@gmail.com",
  phone: "05428528282",
  github: "https://github.com/furkaneneskum",
  linkedin: "https://www.linkedin.com/in/furkan-enes-kum-b58459260/",
};

export const SITE_CV = [
  {
    lang: "Türkçe",
    label: "CV (Türkçe)",
    file: "cv/Furkan-Enes-Kum-CV-Turkce.pdf",
    summary:
      "Yakın Doğu Üniversitesi İngilizce Yazılım Mühendisliği programında 3. sınıf öğrencisiyim. Python ve JavaScript ile programlama yapıyor, kişisel projelerimde FastAPI, React ve Electron kullanıyorum. Projelerde yalnızca kod yazmaya değil; veri modelini, API yapısını ve uygulamanın parçalarının nasıl birlikte çalıştığını anlamaya önem veriyorum. Öğrendiklerimi gerçek projelerde uygulamak için yazılım geliştirme alanında staj fırsatı arıyorum.",
  },
  {
    lang: "English",
    label: "CV (English)",
    file: "cv/Furkan-Enes-Kum-CV-English.pdf",
    summary:
      "Third-year Software Engineering student at Near East University, studying in English. I program in Python and JavaScript and use FastAPI, React and Electron in my personal projects. In projects, I care not only about writing code but also about understanding the data model, the API structure and how the parts of an application work together. I am looking for a software development internship where I can apply what I have learned to real projects.",
  },
];

export const SITE_EDUCATION = [
  {
    school: "Yakın Doğu Üniversitesi (Near East University)",
    degree: "Lisans · Yazılım Mühendisliği (İngilizce)",
    period: "Eylül 2023 – Haziran 2028",
    detail: "1 yıllık İngilizce hazırlık programını tamamladım. Şu anda 3. sınıf öğrencisiyim.",
  },
];

export const SITE_SKILLS = [
  { category: "Programlama Dilleri", icon: "code", items: ["Python", "JavaScript", "HTML & CSS"] },
  { category: "Web, Masaüstü ve Backend", icon: "layers", items: ["FastAPI", "REST API", "React", "Electron", "Tailwind CSS"] },
  { category: "Veritabanı ve Araçlar", icon: "tools", items: ["SQL & SQLite", "Firebase", "pytest", "Git & GitHub", "Render"] },
];

export const SITE_PROJECTS = [
  {
    id: "hotel-management-system",
    title: "ATA LİFE Guest House – Otel Yönetim Sistemi",
    description:
      "Bir pansiyon için geliştirdiğim, Windows'ta çalışan masaüstü otel yönetim uygulaması. Rezervasyon, oda durumu, takvim, fiyatlandırma, ödeme takibi ve raporlama tek bir uygulamada toplanıyor; çakışan rezervasyonlar ve oda kapasitesini aşan kayıtlar engelleniyor.",
    tech: ["JavaScript", "Electron.js", "HTML", "CSS"],
    link: "https://github.com/furkaneneskum/hotel-management-system",
    demo: "",
    imageUrl:
      "/projects/screens/hotel-management-system-anasayfa.webp",
    images: [
      "/projects/screens/hotel-management-system-anasayfa.webp",
      "/projects/screens/hotel-management-system-rezervasyonlar.webp",
      "/projects/screens/hotel-management-system-yeni-rezervasyon.webp",
      "/projects/screens/hotel-management-system-odalar.webp",
      "/projects/screens/hotel-management-system-takvim.webp",
      "/projects/screens/hotel-management-system-raporlar.webp",
    ],
  },
  {
    id: "kafe-qr-menu",
    title: "Cafe QR Menu and Ordering System",
    description:
      "Kafeler için geliştirdiğim QR kodlu menü ve sipariş uygulaması. Müşteri masadaki QR kodu okutup fotoğraflı menüden sipariş verir, garson çağırır ve anı fotoğrafı bırakır; personel siparişleri, menüyü, masaları ve raporu tek bir panelden yönetir. Python, FastAPI ve SQLite ile geliştirdim, Render üzerinde yayınladım.",
    tech: ["Python", "FastAPI", "SQLite", "JavaScript"],
    link: "https://github.com/furkaneneskum/kafe-qr-menu",
    demo: "https://kafe-qr-menu-74pw.onrender.com",
    imageUrl:
      "/projects/screens/kafe-qr-menu-musteri-menu.webp",
    images: [
      "/projects/screens/kafe-qr-menu-musteri-menu.webp",
      "/projects/screens/kafe-qr-menu-musteri-sepet.webp",
      "/projects/screens/kafe-qr-menu-panel-siparisler.webp",
      "/projects/screens/kafe-qr-menu-panel-rapor.webp",
    ],
  },
  {
    id: "berber-randevu",
    title: "Barber Appointment System",
    description:
      "Berber ve kuaför dükkânları için geliştirdiğim randevu sitesi. Müşteri dükkânı ve berberi seçip boş saatten üyelik açmadan randevu alıyor; her dükkân randevularını, günlük cirosunu ve takvimini kendi panelinden görüyor. Canlı demodaki dükkânlar örnektir; site uyku modundaysa ilk açılış yaklaşık bir dakika sürebilir.",
    tech: ["Python", "FastAPI", "SQLite", "JavaScript"],
    link: "https://github.com/furkaneneskum/berber-randevu",
    demo: "https://berber-randevu-nav6.onrender.com",
    imageUrl:
      "/projects/screens/berber-randevu-kapak.webp",
    images: [
      "/projects/screens/berber-randevu-dukkanlar.webp",
      "/projects/screens/berber-randevu-musteri.webp",
      "/projects/screens/berber-randevu-onay.webp",
      "/projects/screens/berber-randevu-panel.webp",
      "/projects/screens/berber-randevu-takvim.webp",
      "/projects/screens/berber-randevu-ciro.webp",
    ],
  },
  {
    id: "borsa-kulubu",
    title: "Virtual Stock Club",
    description:
      "Arkadaş gruplarının sanal parayla yarıştığı bir borsa simülasyonu geliştirdim. Kulüp kurma, davet koduyla katılma, hisse alıp satma, sıralama ve fiyat grafikleri var. FastAPI ve SQLite ile API ve veritabanı tasarımı, parola ve oturum güvenliği ve uçtan uca tarayıcı testleri üzerinde çalıştım. Arayüz kütüphanesiz JavaScript ve SVG grafiklerle hazırlandı; telefonda ve bilgisayarda kullanılabiliyor. Canlı demoda kayıt gerekmez; site uyku modundaysa ilk açılış yaklaşık bir dakika sürebilir.",
    tech: ["Python", "FastAPI", "SQLite", "JavaScript"],
    link: "https://github.com/furkaneneskum/borsa-kulubu",
    demo: "https://borsa-kulubu.onrender.com",
    imageUrl:
      "/projects/screens/borsa-kulubu-masaustu-portfoy.webp",
    images: [
      "/projects/screens/borsa-kulubu-masaustu-portfoy.webp",
      "/projects/screens/borsa-kulubu-2-portfoy.webp",
      "/projects/screens/borsa-kulubu-5-siralama.webp",
      "/projects/screens/borsa-kulubu-4-hisse.webp",
      "/projects/screens/borsa-kulubu-3-piyasa.webp",
      "/projects/screens/borsa-kulubu-6-gecmis.webp",
    ],
  },
  {
    id: "python-pathfinder",
    title: "Python Pathfinder – Oyunlaştırılmış Python Öğrenme Platformu",
    description:
      "Python'u sıfırdan, adım adım ve yazarak öğrenmek için hazırladığım web sitesi. 20 ders, kısa testler ve bölüm görevleri var; örnekler tarayıcıda çalışıyor, kurulum gerekmiyor. İlerleme XP ve günlük seriyle takip ediliyor.",
    tech: ["Python", "JavaScript", "Pyodide", "HTML", "CSS"],
    link: "https://github.com/furkaneneskum/python-pathfinder",
    demo: "https://furkaneneskum.github.io/python-pathfinder/",
    imageUrl:
      "/projects/screens/python-pathfinder-01-giris.webp",
    images: [
      "/projects/screens/python-pathfinder-01-giris.webp",
      "/projects/screens/python-pathfinder-02-ana-sayfa.webp",
      "/projects/screens/python-pathfinder-03-ders.webp",
      "/projects/screens/python-pathfinder-05-test.webp",
      "/projects/screens/python-pathfinder-06-editor.webp",
      "/projects/screens/python-pathfinder-08-mobil.webp",
    ],
  },
  {
    id: "portfoy",
    title: "Kişisel Portföy Sitesi",
    description:
      "Projelerimi, dijital CV'mi ve iletişim bilgilerimi bir araya getiren kişisel web sitem. Her projede ekran görüntüleri, canlı demo ve kaynak kod bağlantıları var; site Türkçe ve İngilizce olarak kullanılabiliyor, açık ve koyu tema seçeneği bulunuyor.",
    tech: ["React", "Vite", "Tailwind CSS", "Firebase"],
    link: "https://github.com/furkaneneskum/portfoy",
    demo: "https://furkaneneskum.github.io/portfoy/",
    imageUrl: "/projects/screens/portfoy-ana-sayfa.webp",
    images: ["/projects/screens/portfoy-ana-sayfa.webp", "/projects/screens/portfoy-projeler.webp"],
  },
];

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
      "https://raw.githubusercontent.com/furkaneneskum/hotel-management-system/HEAD/docs/screenshots/anasayfa.png",
    images: [
      "https://raw.githubusercontent.com/furkaneneskum/hotel-management-system/HEAD/docs/screenshots/anasayfa.png",
      "https://raw.githubusercontent.com/furkaneneskum/hotel-management-system/HEAD/docs/screenshots/rezervasyonlar.png",
      "https://raw.githubusercontent.com/furkaneneskum/hotel-management-system/HEAD/docs/screenshots/yeni-rezervasyon.png",
      "https://raw.githubusercontent.com/furkaneneskum/hotel-management-system/HEAD/docs/screenshots/odalar.png",
      "https://raw.githubusercontent.com/furkaneneskum/hotel-management-system/HEAD/docs/screenshots/takvim.png",
      "https://raw.githubusercontent.com/furkaneneskum/hotel-management-system/HEAD/docs/screenshots/raporlar.png",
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
      "https://raw.githubusercontent.com/furkaneneskum/kafe-qr-menu/HEAD/docs/screenshots/musteri-menu.png",
    images: [
      "https://raw.githubusercontent.com/furkaneneskum/kafe-qr-menu/HEAD/docs/screenshots/musteri-menu.png",
      "https://raw.githubusercontent.com/furkaneneskum/kafe-qr-menu/HEAD/docs/screenshots/musteri-menu-yiyecek-tatli.png",
      "https://raw.githubusercontent.com/furkaneneskum/kafe-qr-menu/HEAD/docs/screenshots/musteri-sepet.png",
      "https://raw.githubusercontent.com/furkaneneskum/kafe-qr-menu/HEAD/docs/screenshots/panel-siparisler.png",
      "https://raw.githubusercontent.com/furkaneneskum/kafe-qr-menu/HEAD/docs/screenshots/panel-rapor.png",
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
      "https://raw.githubusercontent.com/furkaneneskum/berber-randevu/HEAD/docs/kapak.png",
    images: [
      "https://raw.githubusercontent.com/furkaneneskum/berber-randevu/HEAD/docs/genis/dukkanlar.png",
      "https://raw.githubusercontent.com/furkaneneskum/berber-randevu/HEAD/docs/genis/musteri.png",
      "https://raw.githubusercontent.com/furkaneneskum/berber-randevu/HEAD/docs/genis/onay.png",
      "https://raw.githubusercontent.com/furkaneneskum/berber-randevu/HEAD/docs/genis/panel.png",
      "https://raw.githubusercontent.com/furkaneneskum/berber-randevu/HEAD/docs/genis/takvim.png",
      "https://raw.githubusercontent.com/furkaneneskum/berber-randevu/HEAD/docs/genis/ciro.png",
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
      "https://raw.githubusercontent.com/furkaneneskum/borsa-kulubu/HEAD/docs/screenshots/masaustu-portfoy.png",
    images: [
      "https://raw.githubusercontent.com/furkaneneskum/borsa-kulubu/HEAD/docs/screenshots/masaustu-portfoy.png",
      "https://raw.githubusercontent.com/furkaneneskum/borsa-kulubu/HEAD/docs/screenshots/2-portfoy.png",
      "https://raw.githubusercontent.com/furkaneneskum/borsa-kulubu/HEAD/docs/screenshots/5-siralama.png",
      "https://raw.githubusercontent.com/furkaneneskum/borsa-kulubu/HEAD/docs/screenshots/4-hisse.png",
      "https://raw.githubusercontent.com/furkaneneskum/borsa-kulubu/HEAD/docs/screenshots/3-piyasa.png",
      "https://raw.githubusercontent.com/furkaneneskum/borsa-kulubu/HEAD/docs/screenshots/6-gecmis.png",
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
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/01-giris.png",
    images: [
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/01-giris.png",
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/02-ana-sayfa.png",
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/03-ders.png",
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/05-test.png",
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/06-editor.png",
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/08-mobil.png",
    ],
  },
  {
    id: "portfoy",
    title: "Kişisel Portföy Sitesi",
    description:
      "Projelerimi, dijital CV'mi ve iletişim bilgilerimi bir araya getiren kişisel web sitem. Her proje kartında ekran görüntüleri, canlı demo ve kaynak kod bağlantıları var; Türkçe ve İngilizce CV seçeneği bulunuyor.",
    tech: ["React", "Vite", "Tailwind CSS", "Firebase"],
    link: "https://github.com/furkaneneskum/portfoy",
    demo: "https://furkaneneskum.github.io/portfoy/",
    imageUrl: "https://raw.githubusercontent.com/furkaneneskum/portfoy/HEAD/docs/screenshots/ana-sayfa.jpg",
    images: ["https://raw.githubusercontent.com/furkaneneskum/portfoy/HEAD/docs/screenshots/ana-sayfa.jpg", "https://raw.githubusercontent.com/furkaneneskum/portfoy/HEAD/docs/screenshots/projeler.jpg"],
  },
];

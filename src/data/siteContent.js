// Sitenin herkese açık içeriği. LinkedIn ve GitHub profilleriyle aynı tutulur.
// İçeriği değiştirmek için bu dosyayı düzenleyip push etmen yeterli.

export const SITE_PROFILE = {
  name: "Furkan Enes Kum",
  title: "Yazılım Mühendisliği Öğrencisi @ Yakın Doğu Üniversitesi | Backend Geliştirme",
  slogan:
    "Python ile backend geliştirme, veritabanları ve API tasarımı üzerine çalışıyorum. Projelerimi baştan sona kendim geliştirip yayına alıyorum.",
  about: [
    "Yakın Doğu Üniversitesi'nde İngilizce Yazılım Mühendisliği 3. sınıf öğrencisiyim. Backend geliştirme alanında uzmanlaşmayı hedefliyorum.",
    "Projelerimi baştan sona kendim geliştirip yayına alıyorum. Bu süreçte masaüstü uygulama, web arayüzü ve Python tabanlı projeler üzerinde çalıştım.",
    "Şu anda Python, veritabanları, API tasarımı ve kimlik doğrulama konularında temelimi güçlendiriyorum. Kendime koyduğum kural basit: Anlatamadığım kodu öğrenmiş saymam.",
    "Backend alanında yaz stajı fırsatlarına açığım.",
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

export const SITE_SKILLS = [
  { category: "Backend", icon: "backend", items: ["Python", "FastAPI", "SQLite"] },
  { category: "Frontend & Masaüstü", icon: "frontend", items: ["JavaScript", "React.js", "Electron.js"] },
  { category: "Araçlar", icon: "tools", items: ["Git", "GitHub Actions", "Firebase"] },
];

export const SITE_PROJECTS = [
  {
    id: "hotel-management-system",
    title: "ATA LİFE Guest House – Otel Yönetim Sistemi",
    description:
      "Butik bir otel için geliştirdiğim masaüstü otel yönetim sistemi. Rezervasyon, oda takibi, ödeme ve raporlama gibi günlük işleri tek bir uygulamada topluyor. Kullanıcı rolleri ve veri doğrulama kurallarıyla güvenli ve kolay kullanılabilir bir yapı kurmayı hedefledim.",
    tech: ["JavaScript", "Electron.js", "HTML", "CSS"],
    link: "https://github.com/furkaneneskum/hotel-management-system",
    demo: "",
    imageUrl:
      "https://raw.githubusercontent.com/furkaneneskum/hotel-management-system/HEAD/docs/screenshots/anasayfa.png",
  },
  {
    id: "python-pathfinder",
    title: "Python Pathfinder – Oyunlaştırılmış Python Öğrenme Platformu",
    description:
      "Python öğrenmeyi adım adım ilerleyen bir yol haritasına dönüştüren web platformu. Kullanıcılar dersleri takip edebiliyor, kodlarını doğrudan tarayıcıda çalıştırabiliyor ve ilerlemelerini puan ve seviye sistemiyle görebiliyor. Platform sunucusuz olarak yayında; geliştirme ortamı için isteğe bağlı bir FastAPI backend'i de bulunuyor.",
    tech: ["Python", "FastAPI", "SQLite", "JavaScript", "Pyodide"],
    link: "https://github.com/furkaneneskum/python-pathfinder",
    demo: "https://furkaneneskum.github.io/python-pathfinder/",
    imageUrl:
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/01-landing.png",
  },
  {
    id: "portfoy",
    title: "Kişisel Portföy Sitesi",
    description:
      "Projelerimi, dijital CV'mi ve iletişim bilgilerimi bir araya getiren kişisel portföy sitesi. Türkçe ve İngilizce dil desteği var. Her güncelleme GitHub Actions ile otomatik olarak yayına alınıyor.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Firebase", "GitHub Actions"],
    link: "https://github.com/furkaneneskum/portfoy",
    demo: "https://furkaneneskum.github.io/portfoy/",
    imageUrl: "",
  },
];

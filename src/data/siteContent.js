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
    "Okulda ve kendi çalışmalarımda web, masaüstü ve Python projeleri üzerinde çalışarak farklı alanlarda deneyim kazanmaya çalışıyorum.",
    "Şu anda programlama temellerimi, veritabanlarını ve yazılım geliştirme süreçlerini daha iyi öğrenmeye odaklanıyorum. Kendime koyduğum kural basit: Anlatamadığım kodu öğrenmiş saymam.",
    "Staj ve yeni öğrenme fırsatlarına açığım.",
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
  { category: "Framework ve Kütüphaneler", icon: "layers", items: ["React.js", "FastAPI", "Electron.js"] },
  { category: "Veritabanı ve Araçlar", icon: "tools", items: ["SQLite", "Firebase", "Git & GitHub"] },
];

export const SITE_PROJECTS = [
  {
    id: "hotel-management-system",
    title: "ATA LIFE Guest House – Hotel Management System",
    description:
      "Bir pansiyon için hazırladığım masaüstü otel yönetim uygulaması. Rezervasyon, oda durumu, takvim, ödeme takibi ve raporlamayı tek bir yerde topluyor. Sade siyah temalı arayüzünde resepsiyon işleri anasayfadan tek tıkla yapılabiliyor; çakışan rezervasyonları engelleme, rol bazlı yetkilendirme ve PDF/CSV rapor çıktısı da var.",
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
      "Python öğrenmeyi adım adım ilerleyen bir yol haritasına dönüştüren web platformu. Dersler takip edilebiliyor, kodlar doğrudan tarayıcıda çalıştırılabiliyor ve ilerleme puan ve seviye sistemiyle görülebiliyor.",
    tech: ["Python", "JavaScript", "Pyodide", "FastAPI"],
    link: "https://github.com/furkaneneskum/python-pathfinder",
    demo: "https://furkaneneskum.github.io/python-pathfinder/",
    imageUrl:
      "https://raw.githubusercontent.com/furkaneneskum/python-pathfinder/HEAD/assets/screenshots/01-landing.png",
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
  },
  {
    id: "portfoy",
    title: "Kişisel Portföy Sitesi",
    description:
      "Projelerimi, dijital CV'mi ve iletişim bilgilerimi bir araya getiren kişisel web sitem. Türkçe ve İngilizce CV seçeneği bulunuyor.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Firebase"],
    link: "https://github.com/furkaneneskum/portfoy",
    demo: "https://furkaneneskum.github.io/portfoy/",
    imageUrl: "",
  },
];

// Arayüz metinleri (TR/EN) ve içerik çevirileri. Türkçe içerik siteContent.js'te, İngilizce karşılıkları burada.

export const UI = {
  tr: {
    skip: "İçeriğe geç",
    nav: { projects: "Projeler", skills: "Yetenekler", about: "Hakkımda", education: "Eğitim", cv: "CV", contact: "İletişim" },
    navLabel: "Ana menü",
    mobileNavLabel: "Mobil menü",
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
    langLabel: "Dil",
    themeLabel: "Tema",
    toDark: "Koyu temaya geç",
    toLight: "Açık temaya geç",
    heroRole: "Yazılım Mühendisliği öğrencisi",
    university: "Yakın Doğu Üniversitesi",
    seeProjects: "Projelerim",
    cvTr: "CV (Türkçe)",
    cvEn: "CV (English)",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "E-posta",
    projectsTitle: "Projeler",
    projectsDesc: "Kodlarına GitHub'dan ulaşabilir, yayında olanları canlı olarak deneyebilirsiniz.",
    liveDemo: "Canlı Demo",
    sourceCode: "Kaynak Kod",
    technologies: "Teknolojiler",
    allProjects: "Tüm projeler GitHub'da",
    screenshots: "Ekran görüntüleri",
    showImage: (n) => `${n}. görseli göster`,
    screenshotAlt: (title, n) => `${title} ekran görüntüsü ${n}`,
    noImage: "Ekran görüntüsü yok",
    skillsTitle: "Yetenekler",
    skillsDesc: "Derslerde ve projelerimde çalıştığım diller, kütüphaneler ve araçlar.",
    aboutTitle: "Hakkımda",
    educationTitle: "Eğitim",
    cvTitle: "Özgeçmiş",
    cvDesc: "CV'mi PDF olarak açabilir veya indirebilirsiniz.",
    view: "Görüntüle",
    download: "PDF İndir",
    contactTitle: "İletişim",
    contactDesc: "Staj, proje ya da herhangi bir soru için e-posta ile veya aşağıdaki formla bana yazabilirsiniz.",
    location: "Konum",
    contactCard: "Kişi kartı (.vcf)",
    contactCardHint: "Rehberinize tek dokunuşla ekleyin.",
    copyEmail: "E-postayı kopyala",
    copied: "Kopyalandı",
    formName: "Ad Soyad",
    formEmail: "E-posta",
    formSubject: "Konu",
    formMessage: "Mesajınız",
    send: "Mesajı Gönder",
    sending: "Gönderiliyor...",
    privacy: "Gönderdiğiniz bilgiler yalnızca size dönüş yapmak için kullanılır ve üçüncü kişilerle paylaşılmaz.",
    status: {
      required: "Lütfen tüm zorunlu alanları doldurun.",
      email: "Geçerli bir e-posta adresi yazın.",
      notConfigured: "Mesaj servisi şu an kullanılamıyor. Lütfen e-posta ile yazın.",
      success: "Mesajınız gönderildi, teşekkürler.",
      generic: "Mesaj gönderilemedi. Lütfen tekrar deneyin veya e-posta ile yazın.",
      permission: "Mesaj gönderilemedi. Lütfen e-posta ile yazın.",
      network: "Bağlantı sorunu. İnterneti kontrol edip tekrar deneyin.",
    },
    footerRights: "Tüm hakları saklıdır.",
    backToTop: "Başa dön",
  },
  en: {
    skip: "Skip to content",
    nav: { projects: "Projects", skills: "Skills", about: "About", education: "Education", cv: "CV", contact: "Contact" },
    navLabel: "Main menu",
    mobileNavLabel: "Mobile menu",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langLabel: "Language",
    themeLabel: "Theme",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    heroRole: "Software Engineering student",
    university: "Near East University",
    seeProjects: "My projects",
    cvTr: "CV (Türkçe)",
    cvEn: "CV (English)",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    projectsTitle: "Projects",
    projectsDesc: "Source code is on GitHub, and the ones that are online can be tried live.",
    liveDemo: "Live demo",
    sourceCode: "Source code",
    technologies: "Technologies",
    allProjects: "All projects on GitHub",
    screenshots: "Screenshots",
    showImage: (n) => `Show image ${n}`,
    screenshotAlt: (title, n) => `${title}, screenshot ${n}`,
    noImage: "No screenshot",
    skillsTitle: "Skills",
    skillsDesc: "Languages, libraries and tools I have worked with in courses and projects.",
    aboutTitle: "About",
    educationTitle: "Education",
    cvTitle: "Résumé",
    cvDesc: "You can open or download my CV as a PDF.",
    view: "View",
    download: "Download PDF",
    contactTitle: "Contact",
    contactDesc: "For an internship, a project or any question, write to me by email or with the form below.",
    location: "Location",
    contactCard: "Contact card (.vcf)",
    contactCardHint: "Add me to your contacts in one tap.",
    copyEmail: "Copy email",
    copied: "Copied",
    formName: "Full name",
    formEmail: "Email",
    formSubject: "Subject",
    formMessage: "Message",
    send: "Send message",
    sending: "Sending...",
    privacy: "The information you send is only used to reply to you and is not shared with anyone else.",
    status: {
      required: "Please fill in all required fields.",
      email: "Please enter a valid email address.",
      notConfigured: "The message service is unavailable right now. Please email me instead.",
      success: "Your message was sent, thank you.",
      generic: "The message could not be sent. Please try again or email me.",
      permission: "The message could not be sent. Please email me instead.",
      network: "Connection problem. Check your internet and try again.",
    },
    footerRights: "All rights reserved.",
    backToTop: "Back to top",
  },
};

export const EN_PROFILE = {
  title: "Software Engineering Student @ Near East University",
  badge: "3rd-year student · Open to internships",
  slogan: "I keep learning software development and improving by working on projects.",
  location: "Nicosia, Cyprus",
  about: [
    "I am a third-year student of Software Engineering (taught in English) at Near East University.",
    "I program in Python and JavaScript and use FastAPI, React and Electron in my personal projects.",
    "In projects, I care not only about writing code but also about understanding the data model, the API structure and how the parts of an application work together.",
    "I am looking for a software development internship where I can apply what I have learned to real projects.",
  ],
};

export const EN_EDUCATION = {
  "Yakın Doğu Üniversitesi (Near East University)": {
    school: "Near East University",
    degree: "Bachelor's · Software Engineering (taught in English)",
    period: "September 2023 – June 2028",
    detail: "I completed the one-year English preparatory program. I am currently a third-year student.",
  },
};

export const EN_SKILLS = {
  "Programlama Dilleri": "Programming languages",
  "Web, Masaüstü ve Backend": "Web, desktop and backend",
  "Veritabanı ve Araçlar": "Databases and tools",
};

export const EN_PROJECTS = {
  "hotel-management-system": {
    title: "ATA LİFE Guest House – Hotel Management System",
    description:
      "A desktop hotel management application for Windows that I developed for a guest house. Reservations, room status, calendar, pricing, payment tracking and reporting are in one app; overlapping reservations and bookings above a room's capacity are blocked.",
  },
  "kafe-qr-menu": {
    description:
      "A QR-code menu and ordering app for cafés. Guests scan the code on the table, order from a menu with photos, call the waiter and leave a photo memory; staff manage orders, the menu, tables and the report from a single panel. I developed it with Python, FastAPI and SQLite and deployed it on Render.",
  },
  "berber-randevu": {
    description:
      "An appointment site for barbershops and hairdressers. Customers pick a shop and a barber and book a free slot without creating an account; each shop sees its appointments, daily revenue and calendar in its own panel. The shops in the live demo are examples; if the site is asleep, the first load can take about a minute.",
  },
  "borsa-kulubu": {
    description:
      "A stock market simulation where groups of friends compete with virtual money. You can create a club, join with an invite code, buy and sell shares, and see rankings and price charts. I worked on API and database design with FastAPI and SQLite, password and session security, and end-to-end browser tests. The interface uses plain JavaScript and SVG charts and works on phones and computers. No sign-up is needed for the live demo; if the site is asleep, the first load can take about a minute.",
  },
  "python-pathfinder": {
    title: "Python Pathfinder – A Gamified Python Learning Platform",
    description:
      "A website I made for learning Python from scratch, step by step, by typing code. It has 20 lessons, short quizzes and chapter tasks; the examples run in the browser, no installation needed. Progress is tracked with XP and a daily streak.",
  },
  portfoy: {
    title: "Personal Portfolio Site",
    description:
      "My personal website that brings together my projects, my digital CV and my contact details. Each project has screenshots, a live demo and a source code link; the site is available in Turkish and English, with a light and a dark theme.",
  },
};

export function pickLang(value, lang) {
  return lang === "en" ? value?.en ?? value : value;
}

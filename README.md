# Kişisel Portföy Sitesi

Projelerimi, dijital CV'mi ve iletişim bilgilerimi bir araya getiren kişisel web sitem.

**Site:** https://furkaneneskum.github.io/portfoy/

![Ana sayfa](docs/screenshots/ana-sayfa.jpg)

## Neler var

- Hakkımda, yetenekler, eğitim ve iletişim bölümleri
- Proje kartları: her projede ekran görüntüsü galerisi, canlı demo ve kaynak kod bağlantıları
- Türkçe ve İngilizce dijital CV; tarayıcıdan PDF olarak yazdırılabiliyor
- Telefonda ve bilgisayarda kullanılabilen tek sayfalık tasarım

![Projeler bölümü](docs/screenshots/projeler.jpg)

## Teknolojiler

- React ve Vite
- Tailwind CSS
- Firebase
- GitHub Pages (GitHub Actions ile otomatik yayın)

## Bilgisayarda çalıştırma

```bash
npm install
npm run dev
```

Site içeriği `src/data/siteContent.js` ve `src/data/cvContent.js` dosyalarından okunur; bir projeyi eklemek veya metni değiştirmek için bu dosyaları düzenlemek yeterli.

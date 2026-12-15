import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  FileText,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Wrench,
  X,
} from "lucide-react";
import { normalizeExternalUrl, resolveAboutImageUrl, resolveImageUrl, resolveProfileImageUrl } from "../utils/url";
import { SITE_CV, SITE_EDUCATION, SITE_PROFILE, SITE_PROJECTS, SITE_SKILLS } from "../data/siteContent";

const NAV_LINKS = [
  { href: "#hakkimda", label: "Hakkımda" },
  { href: "#yetenekler", label: "Yetenekler" },
  { href: "#projeler", label: "Projeler" },
  { href: "#cv", label: "CV" },
  { href: "#egitim", label: "Eğitim" },
  { href: "#iletisim", label: "İletişim" },
];

const cvUrl = (file) => `${import.meta.env.BASE_URL}${file}`;

const SKILL_ICONS = { code: Code2, layers: Layers3, tools: Wrench };

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="text-sm font-semibold text-accent">{eyebrow}</p>
      <h2 id={id} className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

function Header({ name }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled || open ? "border-b border-line bg-paper/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-sm font-bold text-white">
            {initials}
          </span>
          <span className="font-heading text-base font-bold text-ink">{name}</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana menü">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-white hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a href="#cv" className="ml-3 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent">
            <FileText size={15} />
            CV
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-ink lg:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-paper px-5 pb-5 pt-2 lg:hidden" aria-label="Mobil menü">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-white"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a href={cvUrl(SITE_CV[0].file)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white text-center">
              CV (Türkçe)
            </a>
            <a href={cvUrl(SITE_CV[1].file)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="rounded-lg border border-line bg-white px-4 py-3 text-sm font-semibold text-ink text-center">
              CV (English)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function SocialLinks({ profile, className = "" }) {
  const github = normalizeExternalUrl(profile.github);
  const linkedin = normalizeExternalUrl(profile.linkedin);
  const items = [
    github && github !== "#" && { href: github, label: "GitHub", icon: Github },
    linkedin && linkedin !== "#" && { href: linkedin, label: "LinkedIn", icon: Linkedin },
    profile.email && { href: `mailto:${profile.email}`, label: "E-posta", icon: Mail },
  ].filter(Boolean);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          aria-label={label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-muted transition-all hover:-translate-y-0.5 hover:border-ink hover:text-ink"
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}

function Hero({ profile }) {
  return (
    <section id="top" className="relative pt-10 sm:pt-16 lg:pt-20" aria-labelledby="hero-heading">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="order-2 lg:order-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.badge}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Merhaba, ben {profile.name.split(" ")[0]}.
            <span className="mt-2 block text-accent">Yazılım Mühendisliği öğrencisiyim.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.slogan}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <GraduationCap size={16} className="text-ink" />
              Yakın Doğu Üniversitesi
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-ink" />
              {profile.location}
            </span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projeler"
              className="group inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accent"
            >
              Projelerimi Gör
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={cvUrl(SITE_CV[0].file)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-ink">
              <FileText size={16} />
              CV Görüntüle
            </a>
            <a href={cvUrl(SITE_CV[1].file)} target="_blank" rel="noreferrer" className="px-2 py-3.5 text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline">
              English CV
            </a>
          </div>

          <SocialLinks profile={profile} className="mt-8" />
        </div>

        <div className="order-1 mx-auto w-full max-w-[22rem] lg:order-2 lg:max-w-none">
          <div className="relative isolate">
            <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-accent-soft" aria-hidden="true" />
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card">
              <img
                src={resolveProfileImageUrl(profile.profileImageUrl)}
                alt={profile.name}
                className="aspect-[4/5] w-full object-cover object-[center_20%]"
              />
            </div>
            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-line bg-white/95 px-5 py-4 shadow-card backdrop-blur sm:left-8 sm:right-auto">
              <p className="text-sm font-bold text-ink">{profile.name}</p>
              <p className="mt-0.5 text-xs text-muted">Yazılım Mühendisliği · 3. sınıf</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About({ profile }) {
  const facts = [
    { label: "Üniversite", value: "Yakın Doğu Üniversitesi" },
    { label: "Bölüm", value: "Yazılım Mühendisliği (İngilizce)" },
    { label: "Sınıf", value: "3. sınıf" },
    { label: "Konum", value: profile.location },
  ];

  return (
    <section id="hakkimda" className="scroll-mt-20 py-24" aria-labelledby="about-heading">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card">
          <img
            src={resolveAboutImageUrl(profile.aboutImageUrl)}
            alt="Furkan Enes Kum"
            className="h-[340px] w-full object-cover sm:h-[420px]"
          />
        </div>

        <div>
          <SectionHeading id="about-heading" eyebrow="Hakkımda" title="Öğrenerek ilerliyorum" />
          <div className="-mt-4 space-y-4 text-base leading-relaxed text-muted">
            {SITE_PROFILE.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-line bg-white px-4 py-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-muted">{fact.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="yetenekler" className="scroll-mt-20 py-24" aria-labelledby="skills-heading">
      <SectionHeading
        id="skills-heading"
        eyebrow="Yetenekler"
        title="Kullandığım teknolojiler"
        description="Derslerde ve projelerimde çalıştığım diller, kütüphaneler ve araçlar."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {SITE_SKILLS.map((skill) => {
          const Icon = SKILL_ICONS[skill.icon] || Code2;
          return (
            <article
              key={skill.category}
              className="rounded-3xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-ink">{skill.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="rounded-full bg-paper px-3 py-1.5 text-sm font-medium text-ink">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ProjectImage({ project }) {
  const gallery = project.images?.length ? project.images : project.imageUrl ? [project.imageUrl] : [];
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState({});
  const current = gallery[index];

  if (!current || failed[current]) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-accent to-ink">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden="true"
        />
        <span className="relative font-heading text-2xl font-extrabold text-white">{project.title.split("–")[0].trim()}</span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <img
        src={resolveImageUrl(current)}
        alt={`${project.title} ekran görüntüsü ${index + 1}`}
        onError={() => setFailed((prev) => ({ ...prev, [current]: true }))}
        className="h-full w-full object-cover object-top"
      />
      {gallery.length > 1 && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/40 to-transparent px-3 pb-2.5 pt-8">
          {gallery.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1}. görseli göster`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-1.5 bg-white/60 hover:bg-white"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projeler" className="scroll-mt-20 py-24" aria-labelledby="projects-heading">
      <SectionHeading
        id="projects-heading"
        eyebrow="Projeler"
        title="Üzerinde çalıştığım projeler"
        description="Kodlarına GitHub'dan ulaşabilir, yayında olanları canlı olarak deneyebilirsiniz."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {SITE_PROJECTS.map((project, index) => {
          const projectLink = normalizeExternalUrl(project.link);
          const featured = index === 0;
          return (
            <article
              key={project.id}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-card ${
                featured ? "md:col-span-2 md:flex-row" : ""
              }`}
            >
              <div
                className={`overflow-hidden border-line bg-paper ${
                  featured ? "aspect-[16/10] border-b md:aspect-auto md:w-[55%] md:border-b-0 md:border-r" : "aspect-[16/10] border-b"
                }`}
              >
                <ProjectImage project={project} />
              </div>
              <div className={`flex flex-1 flex-col p-7 ${featured ? "md:justify-center md:p-10" : ""}`}>
                <h3 className="font-heading text-xl font-bold leading-snug text-ink">{project.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech?.map((tech) => (
                    <span key={tech} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-3 pt-7">
                  {projectLink && projectLink !== "#" && (
                    <a
                      href={projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                    >
                      <Github size={16} />
                      Kaynak Kod
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
                    >
                      Canlı Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <a
        href={normalizeExternalUrl(SITE_PROFILE.github)}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
      >
        Tüm projeler GitHub'da
        <ArrowUpRight size={16} />
      </a>
    </section>
  );
}

function CvSection() {
  return (
    <section id="cv" className="scroll-mt-20 py-24" aria-labelledby="cv-heading">
      <SectionHeading id="cv-heading" eyebrow="CV" title="Özgeçmişim" description="CV'mi PDF olarak açabilir veya indirebilirsin." />
      <div className="grid gap-6 md:grid-cols-2">
        {SITE_CV.map((cv) => (
          <article key={cv.lang} className="flex flex-col rounded-2xl border border-line bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-white">
                <FileText size={18} />
              </span>
              <h3 className="font-heading text-lg font-bold text-ink">{cv.label}</h3>
            </div>
            <p lang={cv.lang === "English" ? "en" : "tr"} className="mt-4 flex-1 text-sm leading-relaxed text-muted">
              {cv.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={cvUrl(cv.file)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent"
              >
                Görüntüle
                <ArrowUpRight size={15} />
              </a>
              <a
                href={cvUrl(cv.file)}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:border-ink"
              >
                PDF İndir
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="egitim" className="scroll-mt-20 py-24" aria-labelledby="education-heading">
      <SectionHeading id="education-heading" eyebrow="Eğitim" title="Eğitim bilgilerim" />
      <div className="space-y-5">
        {SITE_EDUCATION.map((item) => (
          <article key={item.school} className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-7 sm:flex-row sm:items-start">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <BookOpen size={22} />
            </span>
            <div className="flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-heading text-lg font-bold text-ink">{item.school}</h3>
                <p className="text-sm font-medium text-muted">{item.period}</p>
              </div>
              <p className="mt-1 text-sm font-semibold text-accent">{item.degree}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ profile, contactForm, setContactForm, onSubmit, contactSubmitting, contactStatus }) {
  const phone = profile.phone?.trim() || "";
  const linkedin = normalizeExternalUrl(profile.linkedin);
  const github = normalizeExternalUrl(profile.github);

  const channels = [
    profile.email && { icon: Mail, label: "E-posta", value: profile.email, href: `mailto:${profile.email}` },
    linkedin && linkedin !== "#" && { icon: Linkedin, label: "LinkedIn", value: "Profilimi görüntüle", href: linkedin },
    github && github !== "#" && { icon: Github, label: "GitHub", value: "github.com/furkaneneskum", href: github },
    phone && { icon: Phone, label: "Telefon", value: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Konum", value: profile.location, href: null },
  ].filter(Boolean);

  const inputClass =
    "w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink outline-none transition-all placeholder:text-muted/70 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/10";

  const update = (field) => (event) => setContactForm((prev) => ({ ...prev, [field]: event.target.value }));

  return (
    <section id="iletisim" className="scroll-mt-20 py-24" aria-labelledby="contact-heading">
      <div className="overflow-hidden rounded-[2rem] bg-ink text-white">
        <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="text-sm font-semibold text-blue-300">İletişim</p>
            <h2 id="contact-heading" className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Bana ulaşın
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/70">
              Staj, proje ya da herhangi bir soru için bana yazabilirsiniz. En kısa sürede dönüş yaparım.
            </p>

            <ul className="mt-8 space-y-3">
              {channels.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-xs text-white/50">{label}</span>
                      <span className="block text-sm font-medium">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noreferrer" : undefined}
                        className="flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/5"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-2">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 text-ink sm:p-8">
            <h3 className="font-heading text-xl font-bold">Mesaj gönderin</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Ad Soyad</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Adınız Soyadınız"
                  value={contactForm.name}
                  onChange={update("name")}
                  className={inputClass}
                  required
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">E-posta</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="ornek@mail.com"
                  value={contactForm.email}
                  onChange={update("email")}
                  className={inputClass}
                  required
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-medium">Konu</span>
              <input
                type="text"
                name="subject"
                placeholder="Örn: Staj görüşmesi"
                value={contactForm.subject}
                onChange={update("subject")}
                className={inputClass}
              />
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-medium">Mesajınız</span>
              <textarea
                rows={5}
                name="message"
                placeholder="Mesajınızı yazın..."
                value={contactForm.message}
                onChange={update("message")}
                className={`resize-none ${inputClass}`}
                required
              />
            </label>

            <button
              type="submit"
              disabled={contactSubmitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-ink disabled:opacity-60"
            >
              {contactSubmitting ? "Gönderiliyor..." : "Mesajı Gönder"}
              <Send size={16} />
            </button>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              Gönderdiğiniz bilgiler yalnızca size dönüş yapmak için kullanılır ve üçüncü kişilerle paylaşılmaz.
            </p>

            {contactStatus.text && (
              <p
                role="status"
                className={`mt-3 rounded-lg px-3 py-2 text-sm ${
                  contactStatus.type === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {contactStatus.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer({ profile }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-10 text-center sm:flex-row sm:px-8 sm:text-left">
        <div>
          <p className="font-heading text-base font-bold text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} · Yazılım Mühendisliği Öğrencisi · {profile.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={cvUrl(SITE_CV[0].file)} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:border-ink">
            CV (TR)
          </a>
          <a href={cvUrl(SITE_CV[1].file)} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:border-ink">
            CV (EN)
          </a>
          <SocialLinks profile={profile} />
        </div>
      </div>
    </footer>
  );
}

export default function PublicSite({ profile, onOpenCv, notice, contactProps }) {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased selection:bg-accent/20">
      {notice && (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-800">{notice}</div>
      )}
      <Header name={profile.name} />
      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills />
        <Projects />
        <CvSection />
        <Education />
        <Contact profile={profile} {...contactProps} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}

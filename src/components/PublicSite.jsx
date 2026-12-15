import React, { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin, Menu, Send, X } from "lucide-react";
import { normalizeExternalUrl, resolveAboutImageUrl, resolveImageUrl, resolveProfileImageUrl } from "../utils/url";
import { SITE_CV, SITE_EDUCATION, SITE_PROFILE, SITE_PROJECTS, SITE_SKILLS } from "../data/siteContent";

const NAV_LINKS = [
  { href: "#projeler", label: "Projeler" },
  { href: "#yetenekler", label: "Yetenekler" },
  { href: "#hakkimda", label: "Hakkımda" },
  { href: "#egitim", label: "Eğitim" },
  { href: "#cv", label: "CV" },
  { href: "#iletisim", label: "İletişim" },
];

const cvUrl = (file) => `${import.meta.env.BASE_URL}${file}`;

const btnPrimary =
  "inline-flex items-center gap-2 border border-accent bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-ink hover:border-ink";
const btnLine =
  "inline-flex items-center gap-2 border border-ink/30 px-4 py-2.5 text-sm font-bold text-ink hover:border-ink hover:bg-white";

function SectionHeading({ title, description, id }) {
  return (
    <div className="mb-8 border-t-2 border-ink pt-4">
      <h2 id={id} className="text-2xl font-bold text-ink sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

function Header({ name }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-base font-bold text-ink" onClick={() => setOpen(false)}>
          {name}
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Ana menü">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-muted hover:text-ink hover:underline underline-offset-4">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink lg:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-paper px-5 pb-4 pt-2 lg:hidden" aria-label="Mobil menü">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 text-base font-semibold text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function SocialLinks({ profile }) {
  const github = normalizeExternalUrl(profile.github);
  const linkedin = normalizeExternalUrl(profile.linkedin);
  const items = [
    github && github !== "#" && { href: github, label: "GitHub", icon: Github },
    linkedin && linkedin !== "#" && { href: linkedin, label: "LinkedIn", icon: Linkedin },
    profile.email && { href: `mailto:${profile.email}`, label: "E-posta", icon: Mail },
  ].filter(Boolean);

  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {items.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            <Icon size={16} />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Hero({ profile }) {
  return (
    <section id="top" className="py-12 sm:py-16" aria-labelledby="hero-heading">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_16rem]">
        <div>
          <p className="text-sm font-bold text-accent">{profile.badge}</p>
          <h1 id="hero-heading" className="mt-3 text-4xl font-bold leading-tight text-ink sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-lg font-semibold text-ink">Yazılım Mühendisliği öğrencisi</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{profile.slogan}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span>Yakın Doğu Üniversitesi</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} />
              {profile.location}
            </span>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projeler" className={btnPrimary}>
              Projelerim
            </a>
            <a href={cvUrl(SITE_CV[0].file)} target="_blank" rel="noreferrer" className={btnLine}>
              <FileText size={16} />
              CV (Türkçe)
            </a>
            <a href={cvUrl(SITE_CV[1].file)} target="_blank" rel="noreferrer" className={btnLine}>
              CV (English)
            </a>
          </div>

          <div className="mt-7">
            <SocialLinks profile={profile} />
          </div>
        </div>

        <img
          src={resolveProfileImageUrl(profile.profileImageUrl)}
          alt={profile.name}
          width="512"
          height="640"
          className="aspect-[4/5] w-48 border border-line object-cover object-[center_20%] md:w-full"
        />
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
      <div className="flex aspect-[16/10] w-full items-center justify-center border border-line bg-white text-sm text-muted">
        Ekran görüntüsü yok
      </div>
    );
  }

  return (
    <div>
      <img
        src={resolveImageUrl(current)}
        alt={`${project.title} ekran görüntüsü ${index + 1}`}
        width="1100"
        height="688"
        loading="lazy"
        decoding="async"
        onError={() => setFailed((prev) => ({ ...prev, [current]: true }))}
        className="aspect-[16/10] w-full border border-line bg-white object-cover object-top"
      />
      {gallery.length > 1 && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5" role="group" aria-label="Ekran görüntüleri">
          {gallery.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1}. görseli göster`}
              aria-current={i === index}
              className={`h-7 min-w-[1.75rem] border px-2 text-xs font-bold ${
                i === index ? "border-ink bg-ink text-white" : "border-line bg-white text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projeler" className="scroll-mt-16 py-12" aria-labelledby="projects-heading">
      <SectionHeading
        id="projects-heading"
        title="Projeler"
        description="Kodlarına GitHub'dan ulaşabilir, yayında olanları canlı olarak deneyebilirsiniz."
      />
      <div className="divide-y divide-line">
        {SITE_PROJECTS.map((project) => {
          const projectLink = normalizeExternalUrl(project.link);
          return (
            <article key={project.id} className="grid gap-6 py-8 first:pt-0 md:grid-cols-[1.05fr_1fr] md:gap-8">
              <ProjectImage project={project} />
              <div className="flex flex-col">
                <h3 className="text-xl font-bold leading-snug text-ink">{project.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.description}</p>
                {project.tech?.length > 0 && (
                  <p className="mt-4 text-sm text-ink">
                    <span className="font-bold">Teknolojiler: </span>
                    {project.tech.join(", ")}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-3 pt-5">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                      Canlı Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  {projectLink && projectLink !== "#" && (
                    <a href={projectLink} target="_blank" rel="noopener noreferrer" className={btnLine}>
                      <Github size={16} />
                      Kaynak Kod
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
        className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-accent underline-offset-4 hover:underline"
      >
        Tüm projeler GitHub'da
        <ArrowUpRight size={16} />
      </a>
    </section>
  );
}

function Skills() {
  return (
    <section id="yetenekler" className="scroll-mt-16 py-12" aria-labelledby="skills-heading">
      <SectionHeading id="skills-heading" title="Yetenekler" description="Derslerde ve projelerimde çalıştığım diller, kütüphaneler ve araçlar." />
      <dl className="divide-y divide-line border-y border-line">
        {SITE_SKILLS.map((skill) => (
          <div key={skill.category} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
            <dt className="text-sm font-bold text-ink">{skill.category}</dt>
            <dd className="text-[15px] text-muted">{skill.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function About({ profile }) {
  return (
    <section id="hakkimda" className="scroll-mt-16 py-12" aria-labelledby="about-heading">
      <SectionHeading id="about-heading" title="Hakkımda" />
      <div className="grid gap-8 md:grid-cols-[1fr_18rem]">
        <div className="space-y-4 text-base leading-relaxed text-muted">
          {SITE_PROFILE.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <img
          src={resolveAboutImageUrl(profile.aboutImageUrl)}
          alt={profile.name}
          width="576"
          height="720"
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-48 border border-line object-cover md:w-full"
        />
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="egitim" className="scroll-mt-16 py-12" aria-labelledby="education-heading">
      <SectionHeading id="education-heading" title="Eğitim" />
      {SITE_EDUCATION.map((item) => (
        <article key={item.school} className="border-y border-line py-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-bold text-ink">{item.school}</h3>
            <p className="text-sm text-muted">{item.period}</p>
          </div>
          <p className="mt-1 text-sm font-bold text-accent">{item.degree}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.detail}</p>
        </article>
      ))}
    </section>
  );
}

function CvSection() {
  return (
    <section id="cv" className="scroll-mt-16 py-12" aria-labelledby="cv-heading">
      <SectionHeading id="cv-heading" title="Özgeçmiş" description="CV'mi PDF olarak açabilir veya indirebilirsiniz." />
      <div className="grid gap-6 md:grid-cols-2">
        {SITE_CV.map((cv) => (
          <article key={cv.lang} className="flex flex-col border border-line bg-white p-5">
            <h3 className="text-lg font-bold text-ink">{cv.label}</h3>
            <p lang={cv.lang === "English" ? "en" : "tr"} className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {cv.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={cvUrl(cv.file)} target="_blank" rel="noreferrer" className={btnPrimary}>
                Görüntüle
                <ArrowUpRight size={15} />
              </a>
              <a href={cvUrl(cv.file)} download className={btnLine}>
                PDF İndir
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ profile, contactForm, setContactForm, onSubmit, contactSubmitting, contactStatus }) {
  const linkedin = normalizeExternalUrl(profile.linkedin);
  const github = normalizeExternalUrl(profile.github);

  const channels = [
    profile.email && { label: "E-posta", value: profile.email, href: `mailto:${profile.email}` },
    linkedin && linkedin !== "#" && { label: "LinkedIn", value: "linkedin.com/in/furkan-enes-kum-b58459260", href: linkedin },
    github && github !== "#" && { label: "GitHub", value: "github.com/furkaneneskum", href: github },
    { label: "Konum", value: profile.location, href: null },
  ].filter(Boolean);

  const inputClass =
    "w-full border border-ink/30 bg-white px-3 py-2.5 text-base text-ink outline-none placeholder:text-muted/70 focus:border-accent";

  const update = (field) => (event) => setContactForm((prev) => ({ ...prev, [field]: event.target.value }));

  return (
    <section id="iletisim" className="scroll-mt-16 py-12" aria-labelledby="contact-heading">
      <SectionHeading
        id="contact-heading"
        title="İletişim"
        description="Staj, proje ya da herhangi bir soru için e-posta ile veya aşağıdaki formla bana yazabilirsiniz."
      />
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <dl className="space-y-4">
          {channels.map(({ label, value, href }) => (
            <div key={label}>
              <dt className="text-xs font-bold uppercase text-muted">{label}</dt>
              <dd className="mt-0.5 break-words text-[15px] text-ink">
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="underline underline-offset-4 hover:text-accent"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <form onSubmit={onSubmit} className="border border-line bg-white p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-bold">Ad Soyad</span>
              <input type="text" name="name" autoComplete="name" value={contactForm.name} onChange={update("name")} className={inputClass} required />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-bold">E-posta</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                value={contactForm.email}
                onChange={update("email")}
                className={inputClass}
                required
              />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1 block text-sm font-bold">Konu</span>
            <input type="text" name="subject" value={contactForm.subject} onChange={update("subject")} className={inputClass} />
          </label>
          <label className="mt-4 block">
            <span className="mb-1 block text-sm font-bold">Mesajınız</span>
            <textarea rows={5} name="message" value={contactForm.message} onChange={update("message")} className={`resize-none ${inputClass}`} required />
          </label>

          <button type="submit" disabled={contactSubmitting} className={`${btnPrimary} mt-5 w-full justify-center disabled:opacity-60`}>
            {contactSubmitting ? "Gönderiliyor..." : "Mesajı Gönder"}
            <Send size={16} />
          </button>

          <p className="mt-3 text-xs leading-relaxed text-muted">
            Gönderdiğiniz bilgiler yalnızca size dönüş yapmak için kullanılır ve üçüncü kişilerle paylaşılmaz.
          </p>

          {contactStatus.text && (
            <p
              role="status"
              className={`mt-3 px-3 py-2 text-sm ${contactStatus.type === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}
            >
              {contactStatus.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer({ profile }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <SocialLinks profile={profile} />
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
      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <Hero profile={profile} />
        <Projects />
        <Skills />
        <About profile={profile} />
        <Education />
        <CvSection />
        <Contact profile={profile} {...contactProps} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}

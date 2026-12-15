import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Contact as ContactIcon, Copy, FileText, Github, Linkedin, Mail, MapPin, Menu, Moon, Send, Sun, X } from "lucide-react";
import { normalizeExternalUrl, resolveAboutImageUrl, resolveImageUrl, resolveProfileImageUrl } from "../utils/url";
import { SITE_CV, SITE_EDUCATION, SITE_PROFILE, SITE_PROJECTS, SITE_SKILLS } from "../data/siteContent";
import { EN_EDUCATION, EN_PROFILE, EN_PROJECTS, EN_SKILLS, UI } from "../data/translations";

const NAV_KEYS = [
  { href: "#projeler", key: "projects" },
  { href: "#yetenekler", key: "skills" },
  { href: "#hakkimda", key: "about" },
  { href: "#egitim", key: "education" },
  { href: "#cv", key: "cv" },
  { href: "#iletisim", key: "contact" },
];

const SITE_URL = "https://furkaneneskum.github.io/portfoy/";
const LINKEDIN_LABEL = "linkedin.com/in/furkan-enes-kum-b58459260";
const GITHUB_LABEL = "github.com/furkaneneskum";

const cvUrl = (file) => `${import.meta.env.BASE_URL}${file}`;

const btnPrimary =
  "inline-flex min-h-[44px] items-center gap-2 border border-accent bg-accent px-4 py-2 text-sm font-bold text-onaccent hover:border-ink hover:bg-ink hover:text-paper";
const btnLine =
  "inline-flex min-h-[44px] items-center gap-2 border border-edge px-4 py-2 text-sm font-bold text-ink hover:border-ink hover:bg-surface";
const iconBtn =
  "inline-flex h-11 min-w-[2.75rem] items-center justify-center border border-edge px-2 text-sm font-bold text-ink hover:border-ink hover:bg-surface";

/* ---- Dil ve tema ---- */

function readInitialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "tr") return q;
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "tr") return saved;
  } catch {
    /* depolama kapalıysa sessizce geç */
  }
  return (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en";
}

function usePreferences() {
  const [lang, setLangState] = useState(readInitialLang);
  const [theme, setThemeState] = useState(() =>
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "en"
        ? "Furkan Enes Kum | Software Engineering Student"
        : "Furkan Enes Kum | Yazılım Mühendisliği Öğrencisi";
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Kullanıcı elle seçmediyse cihazın tema değişikliğini izle.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {
        /* yoksay */
      }
      if (saved !== "light" && saved !== "dark") setThemeState(event.matches ? "dark" : "light");
    };
    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, []);

  const setLang = useCallback((value) => {
    setLangState(value);
    try {
      localStorage.setItem("lang", value);
    } catch {
      /* yoksay */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* yoksay */
      }
      return next;
    });
  }, []);

  return { lang, setLang, theme, toggleTheme };
}

function localize(lang) {
  if (lang !== "en") {
    return { profile: SITE_PROFILE, education: SITE_EDUCATION, skills: SITE_SKILLS, projects: SITE_PROJECTS };
  }
  return {
    profile: { ...SITE_PROFILE, ...EN_PROFILE },
    education: SITE_EDUCATION.map((item) => ({ ...item, ...(EN_EDUCATION[item.school] || {}) })),
    skills: SITE_SKILLS.map((skill) => ({ ...skill, category: EN_SKILLS[skill.category] || skill.category })),
    projects: SITE_PROJECTS.map((project) => ({ ...project, ...(EN_PROJECTS[project.id] || {}) })),
  };
}

function buildVCard(profile) {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Kum;Furkan Enes;;;",
    `FN:${profile.name}`,
    "ORG:Near East University",
    "TITLE:Software Engineering Student",
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `URL:${SITE_URL}`,
    `URL:${profile.github}`,
    `URL:${profile.linkedin}`,
    "END:VCARD",
  ];
  return lines.join("\r\n") + "\r\n";
}

function downloadVCard(profile) {
  const blob = new Blob([buildVCard(profile)], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Furkan-Enes-Kum.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---- Parçalar ---- */

function SectionHeading({ title, description, id }) {
  return (
    <div className="mb-8 border-t border-line pt-5">
      <span className="mb-3 block h-1 w-10 bg-warm" aria-hidden="true" />
      <h2 id={id} className="text-2xl font-bold text-ink sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

function LangSwitch({ lang, setLang, t }) {
  const options = [
    { code: "tr", label: "TR", name: "Türkçe" },
    { code: "en", label: "EN", name: "English" },
  ];
  return (
    <div className="flex" role="group" aria-label={t.langLabel}>
      {options.map(({ code, label, name }, i) => (
        <button
          key={code}
          type="button"
          lang={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          aria-label={name}
          title={name}
          className={`inline-flex h-11 min-w-[2.75rem] items-center justify-center border border-edge px-2 text-sm font-bold ${
            i === 0 ? "" : "-ml-px"
          } ${lang === code ? "border-ink bg-ink text-paper" : "text-ink hover:bg-surface"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Header({ name, lang, setLang, theme, toggleTheme, t }) {
  const [open, setOpen] = useState(false);
  const themeLabel = theme === "dark" ? t.toLight : t.toDark;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:px-8">
        <a href="#top" className="text-sm font-bold text-ink sm:text-base" onClick={() => setOpen(false)}>
          {name}
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label={t.navLabel}>
          {NAV_KEYS.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-[44px] min-w-[2.75rem] items-center justify-center text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline">
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} setLang={setLang} t={t} />
          <button type="button" onClick={toggleTheme} className={iconBtn} aria-label={themeLabel} title={themeLabel}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`${iconBtn} lg:hidden`}
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-paper px-4 pb-4 pt-2 lg:hidden" aria-label={t.mobileNavLabel}>
          {NAV_KEYS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 text-base font-semibold text-ink"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function SocialLinks({ profile, t }) {
  const github = normalizeExternalUrl(profile.github);
  const linkedin = normalizeExternalUrl(profile.linkedin);
  const items = [
    github && github !== "#" && { href: github, label: t.github, icon: Github },
    linkedin && linkedin !== "#" && { href: linkedin, label: t.linkedin, icon: Linkedin },
    profile.email && { href: `mailto:${profile.email}`, label: t.email, icon: Mail },
  ].filter(Boolean);

  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
      {items.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            <Icon size={16} />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Hero({ profile, t }) {
  return (
    <section id="top" className="scroll-mt-20 py-12 sm:py-16" aria-labelledby="hero-heading">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_16rem]">
        <div>
          <p className="text-sm font-bold text-accent">{profile.badge}</p>
          <h1 id="hero-heading" className="mt-3 text-4xl font-bold leading-tight text-ink sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-lg font-semibold text-ink">{t.heroRole}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{profile.slogan}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span>{t.university}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} aria-hidden="true" />
              {profile.location}
            </span>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projeler" className={btnPrimary}>
              {t.seeProjects}
            </a>
            <a href={cvUrl(SITE_CV[0].file)} target="_blank" rel="noreferrer" className={btnLine}>
              <FileText size={16} aria-hidden="true" />
              {t.cvTr}
            </a>
            <a href={cvUrl(SITE_CV[1].file)} target="_blank" rel="noreferrer" className={btnLine}>
              {t.cvEn}
            </a>
          </div>

          <div className="mt-4">
            <SocialLinks profile={profile} t={t} />
          </div>
        </div>

        <img
          src={resolveProfileImageUrl(profile.heroImageUrl || profile.profileImageUrl)}
          alt={profile.name}
          width="560"
          height="700"
          className="aspect-[4/5] w-48 border border-line object-cover object-center md:w-full"
        />
      </div>
    </section>
  );
}

function ProjectImage({ project, t }) {
  const gallery = project.images?.length ? project.images : project.imageUrl ? [project.imageUrl] : [];
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState({});
  const current = gallery[index];

  if (!current || failed[current]) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center border border-line bg-surface text-sm text-muted">
        {t.noImage}
      </div>
    );
  }

  return (
    <div>
      <img
        src={resolveImageUrl(current)}
        alt={t.screenshotAlt(project.title, index + 1)}
        width="1200"
        height="750"
        loading="lazy"
        decoding="async"
        onError={() => setFailed((prev) => ({ ...prev, [current]: true }))}
        className="aspect-[16/10] w-full border border-line bg-surface object-cover object-top"
      />
      {gallery.length > 1 && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5" role="group" aria-label={t.screenshots}>
          {gallery.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t.showImage(i + 1)}
              aria-pressed={i === index}
              className={`h-10 min-w-[2.5rem] border px-2 text-sm font-bold ${
                i === index ? "border-ink bg-ink text-paper" : "border-edge bg-surface text-ink hover:border-ink"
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

function Projects({ projects, profile, t }) {
  return (
    <section id="projeler" className="scroll-mt-20 py-12" aria-labelledby="projects-heading">
      <SectionHeading id="projects-heading" title={t.projectsTitle} description={t.projectsDesc} />
      <div className="divide-y divide-line">
        {projects.map((project) => {
          const projectLink = normalizeExternalUrl(project.link);
          return (
            <article key={project.id} className="grid gap-6 py-8 first:pt-0 md:grid-cols-[1.05fr_1fr] md:gap-8">
              <ProjectImage project={project} t={t} />
              <div className="flex flex-col">
                <h3 className="text-xl font-bold leading-snug text-ink">{project.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.description}</p>
                {project.tech?.length > 0 && (
                  <p className="mt-4 text-sm text-ink">
                    <span className="font-bold">{t.technologies}: </span>
                    {project.tech.join(", ")}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-3 pt-5">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                      {t.liveDemo}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {projectLink && projectLink !== "#" && (
                    <a href={projectLink} target="_blank" rel="noopener noreferrer" className={btnLine}>
                      <Github size={16} aria-hidden="true" />
                      {t.sourceCode}
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <a
        href={normalizeExternalUrl(profile.github)}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-accent underline-offset-4 hover:underline"
      >
        {t.allProjects}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}

function Skills({ skills, t }) {
  return (
    <section id="yetenekler" className="scroll-mt-20 py-12" aria-labelledby="skills-heading">
      <SectionHeading id="skills-heading" title={t.skillsTitle} description={t.skillsDesc} />
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((skill) => (
          <div key={skill.category} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
            <dt className="text-sm font-bold text-ink">{skill.category}</dt>
            <dd className="text-[15px] text-muted">{skill.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function About({ profile, t }) {
  return (
    <section id="hakkimda" className="scroll-mt-20 py-12" aria-labelledby="about-heading">
      <SectionHeading id="about-heading" title={t.aboutTitle} />
      <div className="grid gap-8 md:grid-cols-[1fr_18rem]">
        <div className="space-y-4 text-base leading-relaxed text-muted">
          {profile.about.map((paragraph) => (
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

function Education({ education, t }) {
  return (
    <section id="egitim" className="scroll-mt-20 py-12" aria-labelledby="education-heading">
      <SectionHeading id="education-heading" title={t.educationTitle} />
      {education.map((item) => (
        <article key={item.period} className="border-y border-line py-4">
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

function CvSection({ t }) {
  return (
    <section id="cv" className="scroll-mt-20 py-12" aria-labelledby="cv-heading">
      <SectionHeading id="cv-heading" title={t.cvTitle} description={t.cvDesc} />
      <div className="grid gap-6 md:grid-cols-2">
        {SITE_CV.map((cv) => (
          <article key={cv.lang} className="flex flex-col border border-line bg-surface p-5">
            <h3 className="text-lg font-bold text-ink">{cv.label}</h3>
            <p lang={cv.lang === "English" ? "en" : "tr"} className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {cv.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={cvUrl(cv.file)} target="_blank" rel="noreferrer" className={btnPrimary}>
                {t.view}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={cvUrl(cv.file)} download className={btnLine}>
                {t.download}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CopyEmail({ email, t }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const area = document.createElement("textarea");
      area.value = email;
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch {
        /* yoksay */
      }
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <button type="button" onClick={copy} className={btnLine}>
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {copied ? t.copied : t.copyEmail}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? t.copied : ""}
      </span>
    </>
  );
}

function Contact({ profile, t, contactForm, setContactForm, onSubmit, contactSubmitting, contactStatus }) {
  const linkedin = normalizeExternalUrl(profile.linkedin);
  const github = normalizeExternalUrl(profile.github);

  const channels = [
    profile.email && { label: t.email, value: profile.email, href: `mailto:${profile.email}` },
    linkedin && linkedin !== "#" && { label: t.linkedin, value: LINKEDIN_LABEL, href: linkedin },
    github && github !== "#" && { label: t.github, value: GITHUB_LABEL, href: github },
    { label: t.location, value: profile.location, href: null },
  ].filter(Boolean);

  const inputClass =
    "w-full border border-edge bg-surface px-3 py-2.5 text-base text-ink placeholder:text-muted focus:border-accent";

  const update = (field) => (event) => setContactForm((prev) => ({ ...prev, [field]: event.target.value }));
  const statusText = contactStatus.key ? t.status[contactStatus.key] : "";

  return (
    <section id="iletisim" className="scroll-mt-20 py-12" aria-labelledby="contact-heading">
      <SectionHeading id="contact-heading" title={t.contactTitle} description={t.contactDesc} />
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div>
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
                      className="inline-flex min-h-[32px] items-center underline underline-offset-4 hover:text-accent"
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

          <div className="mt-6 flex flex-wrap gap-3">
            <CopyEmail email={profile.email} t={t} />
            <button type="button" onClick={() => downloadVCard(profile)} className={btnLine}>
              <ContactIcon size={16} aria-hidden="true" />
              {t.contactCard}
            </button>
          </div>
        </div>

        <form onSubmit={onSubmit} className="border border-line bg-surface p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-bold">{t.formName}</span>
              <input type="text" name="name" autoComplete="name" value={contactForm.name} onChange={update("name")} className={inputClass} required />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-bold">{t.formEmail}</span>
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
            <span className="mb-1 block text-sm font-bold">{t.formSubject}</span>
            <input type="text" name="subject" value={contactForm.subject} onChange={update("subject")} className={inputClass} />
          </label>
          <label className="mt-4 block">
            <span className="mb-1 block text-sm font-bold">{t.formMessage}</span>
            <textarea rows={5} name="message" value={contactForm.message} onChange={update("message")} className={`resize-none ${inputClass}`} required />
          </label>

          <button type="submit" disabled={contactSubmitting} className={`${btnPrimary} mt-5 w-full justify-center disabled:opacity-60`}>
            {contactSubmitting ? t.sending : t.send}
            <Send size={16} aria-hidden="true" />
          </button>

          <p className="mt-3 text-xs leading-relaxed text-muted">{t.privacy}</p>

          <p
            role="status"
            aria-live="polite"
            className={
              statusText
                ? `mt-3 px-3 py-2 text-sm ${contactStatus.type === "error" ? "bg-danger-soft text-danger" : "bg-accent-soft text-accent"}`
                : "sr-only"
            }
          >
            {statusText}
          </p>
        </form>
      </div>
    </section>
  );
}

function Footer({ profile, t }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <div className="flex flex-wrap items-center gap-x-5">
          <SocialLinks profile={profile} t={t} />
          <a href="#top" className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:underline">
            <ArrowUp size={16} aria-hidden="true" />
            {t.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function PublicSite({ notice, contactProps }) {
  const { lang, setLang, theme, toggleTheme } = usePreferences();
  const t = UI[lang];
  const content = useMemo(() => localize(lang), [lang]);
  const { profile, education, skills, projects } = content;

  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased selection:bg-accent/25">
      <a
        href="#main"
        className="sr-only z-50 bg-ink px-4 py-3 text-sm font-bold text-paper focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        {t.skip}
      </a>
      {notice && <div className="border-b border-line bg-danger-soft px-4 py-2 text-center text-sm text-danger">{notice}</div>}
      <Header name={profile.name} lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} t={t} />
      <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-4 outline-none sm:px-8">
        <Hero profile={profile} t={t} />
        <Projects projects={projects} profile={profile} t={t} />
        <Skills skills={skills} t={t} />
        <About profile={profile} t={t} />
        <Education education={education} t={t} />
        <CvSection t={t} />
        <Contact profile={profile} t={t} {...contactProps} />
      </main>
      <Footer profile={profile} t={t} />
    </div>
  );
}

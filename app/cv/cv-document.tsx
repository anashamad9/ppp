import type { Metadata } from "next"
import Link from "next/link"
import { JsonLd } from "@/components/json-ld"
import type { Locale } from "@/i18n-config"
import { pageMetadata, personId, personSchema } from "@/lib/seo"
import { CV_PATHS, PERSON_NAME_AR, PERSON_NAME_EN, SITE_EMAIL, SITE_URL, profileUrls } from "@/lib/site"
import { cvContent } from "./content"
import { PrintButton } from "./print-button"
import styles from "./cv.module.css"

const labels = {
  en: {
    name: PERSON_NAME_EN,
    role: "AI & Machine Learning Engineer",
    location: "Amman, Jordan",
    home: "Personal site",
    print: "Print / Save PDF",
    navigation: "CV navigation",
    summary: "Professional Summary",
    experience: "Work Experience",
    projects: "Projects",
    skills: "Technical Skills",
    education: "Education",
    certifications: "Certifications",
    awards: "Awards",
    languages: "Languages",
  },
  ar: {
    name: PERSON_NAME_AR,
    role: "مهندس ذكاء اصطناعي وتعلّم آلة",
    location: "عمّان، الأردن",
    home: "الموقع الشخصي",
    print: "طباعة / حفظ PDF",
    navigation: "التنقل في السيرة الذاتية",
    summary: "الملخص المهني",
    experience: "الخبرة العملية",
    projects: "المشاريع",
    skills: "المهارات التقنية",
    education: "التعليم",
    certifications: "الشهادات",
    awards: "الجوائز",
    languages: "اللغات",
  },
}

const cvUrls = { en: SITE_URL + CV_PATHS.en, ar: SITE_URL + CV_PATHS.ar }
const phone = "+962795874662"
const profiles = [
  { name: "LinkedIn", url: profileUrls.linkedin, label: "linkedin.com/in/anas-hamad1909" },
  { name: "GitHub", url: profileUrls.github, label: "github.com/anashamad9" },
]

export function cvMetadata(lang: Locale): Metadata {
  const { name, role, location } = labels[lang]
  const title = lang === "ar" ? `السيرة الذاتية | ${name}` : `${name} | AI & Machine Learning Engineer CV`

  return pageMetadata({
    lang,
    title,
    description: lang === "ar"
      ? `السيرة الذاتية لأنس حمد، ${role} في ${location}. الخبرة العملية والمشاريع والمهارات التقنية.`
      : `${name}'s CV. ${role} in ${location}. Work experience, machine learning projects, education, and technical skills.`,
    url: cvUrls[lang],
    languages: cvUrls,
  })
}

export function CvDocument({ lang }: { lang: Locale }) {
  const isArabic = lang === "ar"
  const otherLang = isArabic ? "en" : "ar"
  const copy = labels[lang]
  const { summary, skills, experience, projects, education, certifications, awards, languages } = cvContent[lang]

  return (
    <div className={styles.page} lang={lang} dir={isArabic ? "rtl" : "ltr"}>
      <JsonLd data={{ "@graph": [
        personSchema(lang),
        {
          "@type": "ProfilePage",
          url: cvUrls[lang],
          name: `${copy.name} | ${isArabic ? "السيرة الذاتية" : "CV"}`,
          inLanguage: lang,
          mainEntity: { "@id": personId },
        },
      ] }} />
      <nav className={styles.actions} aria-label={copy.navigation}>
        <Link href={`/${lang}`}>{copy.home}</Link>
        <Link href={CV_PATHS[otherLang]} lang={otherLang} hrefLang={otherLang}>
          {isArabic ? "English" : "العربية"}
        </Link>
        <PrintButton className={styles.print} label={copy.print} />
      </nav>

      <main id="main-content" tabIndex={-1} className={styles.document} aria-labelledby="cv-name">
        <header className={styles.header}>
          <h1 id="cv-name">{copy.name}</h1>
          <p className={styles.role}>{copy.role}</p>
          <p className={styles.contact}>
            {copy.location}{" · "}
            <a href={`mailto:${SITE_EMAIL}`} dir="ltr">{SITE_EMAIL}</a>{" · "}
            <a href={`tel:${phone}`} dir="ltr">{phone}</a>
            {profiles.map(({ name, url, label }) => (
              <span key={name}>
                {" · "}
                <a href={url} dir="ltr">
                  <span className={styles.profileName}>{name}</span>
                  <span className={styles.profileAddress}>{label}</span>
                </a>
              </span>
            ))}
          </p>
        </header>

        <section aria-labelledby="cv-summary">
          <h2 id="cv-summary">{copy.summary}</h2>
          <p>{summary}</p>
        </section>

        <section className={styles.experience} aria-labelledby="cv-experience">
          <h2 id="cv-experience">{copy.experience}</h2>
          {experience.map(({ company, role, dates, bullets }) => (
            <div className={styles.entry} key={company}>
              <div className={styles.jobHeading}>
                <h3>{role} <span aria-hidden="true">·</span> {company}</h3>
                {dates && <p className={styles.dates}>{dates}</p>}
              </div>
              <ul>
                {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="cv-projects">
          <h2 id="cv-projects">{copy.projects}</h2>
          {projects.map(({ name, description, url }) => (
            <div className={styles.entry} key={name}>
              <h3>{url ? <a href={url}>{name}</a> : name}</h3>
              <p>{description}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills">{copy.skills}</h2>
          {skills.map((line) => <p key={line}>{line}</p>)}
        </section>

        <section aria-labelledby="cv-education">
          <h2 id="cv-education">{copy.education}</h2>
          <h3>{education.degree}</h3>
          <p>{education.institution} <span aria-hidden="true">·</span> <bdi dir="ltr">{education.dates}</bdi></p>
        </section>

        <section aria-labelledby="cv-certifications">
          <h2 id="cv-certifications">{copy.certifications}</h2>
          <ul>
            {certifications.map(({ title, issuer, dates }) => (
              <li key={title}>{title} <span aria-hidden="true">·</span> {issuer} <span aria-hidden="true">·</span> <bdi dir="ltr">{dates}</bdi></li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-awards">
          <h2 id="cv-awards">{copy.awards}</h2>
          <ul>
            {awards.map((award) => <li key={award}>{award}</li>)}
          </ul>
        </section>

        <section aria-labelledby="cv-languages">
          <h2 id="cv-languages">{copy.languages}</h2>
          <p>{languages.join(" · ")}</p>
        </section>
      </main>
    </div>
  )
}

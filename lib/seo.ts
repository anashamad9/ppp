import "server-only"

import type { Metadata } from "next"
import type { Locale } from "@/i18n-config"
import { PERSON_NAME_AR, PERSON_NAME_EN, SITE_EMAIL, SITE_NAME, SITE_URL, personalUrl, profileUrls } from "@/lib/site"

type LanguageUrls = Partial<Record<Locale | "x-default", string>>

type SocialImage = { url: string; width: number; height: number; alt: string; type?: string }

export const personId = `${SITE_URL}/#anas-hamad`
const openGraphLocales = { en: "en_US", ar: "ar_JO" }

export function languageAlternates(urls: LanguageUrls) {
  return { ...urls, "x-default": urls["x-default"] ?? urls.en ?? urls.ar }
}

export function pageMetadata({ lang, title, description, url, languages, image, index = true }: {
  lang: Locale
  title: string
  description: string
  url: string
  languages?: LanguageUrls
  image?: SocialImage
  index?: boolean
}): Metadata {
  const socialImage = image ?? {
    url: `${SITE_URL}/anas-preview.png`, width: 2061, height: 1080, alt: lang === "ar" ? PERSON_NAME_AR : PERSON_NAME_EN,
  }
  const indexable = index && process.env.VERCEL_ENV !== "preview"

  return {
    title,
    description,
    alternates: { canonical: url, languages: languages && languageAlternates(languages) },
    robots: {
      index: indexable,
      follow: true,
      googleBot: { index: indexable, follow: true, "max-image-preview": "large" },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: openGraphLocales[lang],
      alternateLocale: languages?.[lang === "ar" ? "en" : "ar"] ? [openGraphLocales[lang === "ar" ? "en" : "ar"]] : undefined,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, creator: "@buildanas", images: [socialImage.url] },
  }
}

export function personSchema(lang: Locale) {
  const arabic = lang === "ar"

  return {
    "@type": "Person",
    "@id": personId,
    name: arabic ? PERSON_NAME_AR : PERSON_NAME_EN,
    alternateName: arabic ? PERSON_NAME_EN : PERSON_NAME_AR,
    url: personalUrl(lang),
    image: `${SITE_URL}/images/home-profile.webp`,
    email: SITE_EMAIL,
    jobTitle: arabic ? "مهندس ذكاء اصطناعي وتعلّم آلي" : "AI and Machine Learning Engineer",
    homeLocation: { "@type": "City", name: "Amman", containedInPlace: { "@type": "Country", name: "Jordan" } },
    knowsAbout: ["Artificial intelligence", "Machine learning", "Arabic language models", "AI agents", "Python", "Workflow automation"],
    sameAs: Object.values(profileUrls),
  }
}

export function websiteSchema(origin = SITE_URL) {
  return {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    url: `${origin}/`,
    name: SITE_NAME,
    alternateName: PERSON_NAME_AR,
    inLanguage: ["en", "ar"],
    publisher: { "@id": personId },
  }
}

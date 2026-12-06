import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { JsonLd } from "@/components/json-ld"
import { isLocale } from "@/i18n-config"
import { getDictionary } from "@/lib/dictionaries"
import { pageMetadata, personId, personSchema, websiteSchema } from "@/lib/seo"
import { PERSON_NAME_AR, PERSON_NAME_EN, SITE_DESCRIPTION_AR, SITE_DESCRIPTION_EN, SITE_EMAIL, SITE_TITLE_AR, SITE_TITLE_EN, SITE_URL, personalUrl, personalUrls } from "@/lib/site"
import NameIntro from "./name-intro"
import PortfolioClient from "./portfolio-client"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return pageMetadata({
    lang,
    title: lang === "ar" ? SITE_TITLE_AR : SITE_TITLE_EN,
    description: lang === "ar" ? SITE_DESCRIPTION_AR : SITE_DESCRIPTION_EN,
    url: personalUrl(lang),
    languages: personalUrls(),
  })
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const url = personalUrl(lang)
  const name = lang === "ar" ? PERSON_NAME_AR : PERSON_NAME_EN

  return (
    <>
      <NameIntro name={name} lang={lang} />
      <JsonLd data={{ "@graph": [
        websiteSchema(),
        personSchema(lang),
        {
          "@type": "ProfilePage",
          "@id": `${url}#profile`,
          url,
          name: lang === "ar" ? SITE_TITLE_AR : SITE_TITLE_EN,
          description: lang === "ar" ? SITE_DESCRIPTION_AR : SITE_DESCRIPTION_EN,
          inLanguage: lang,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": personId },
        },
      ] }} />
      <PortfolioClient dict={dict} lang={lang} avatarSrc="/images/home-profile.webp" hideExperience hideTechStack hideArticles compactHome directContactHref={`mailto:${SITE_EMAIL}`} />
    </>
  )
}

import { notFound } from "next/navigation"
import { isLocale } from "@/i18n-config"
import { getDictionary } from "@/lib/dictionaries"
import { pageMetadata } from "@/lib/seo"
import { SITE_DESCRIPTION_AR, SITE_DESCRIPTION_EN, personalUrl } from "@/lib/site"
import PortfolioClient from "../portfolio-client"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return pageMetadata({
    lang,
    title: lang === "ar" ? "الخبرة والأعمال السابقة | أنس حمد" : "Experience and previous work | Anas Hamad",
    description: lang === "ar" ? SITE_DESCRIPTION_AR : SITE_DESCRIPTION_EN,
    url: personalUrl(lang, "/resume"),
    index: false,
  })
}

export default async function ResumePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  return <PortfolioClient dict={dict} lang={lang} />
}

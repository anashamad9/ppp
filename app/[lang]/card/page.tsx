import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BadgePage } from "@/components/card/badge-page"
import { isLocale } from "@/i18n-config"
import { pageMetadata } from "@/lib/seo"
import { personalUrl, personalUrls } from "@/lib/site"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const isArabic = lang === "ar"
  return pageMetadata({
    lang,
    title: isArabic ? "أنس حمد | بطاقة التواصل" : "Anas Hamad | Digital Card",
    description: isArabic
      ? "بطاقة التواصل مع أنس حمد، مهندس ذكاء اصطناعي وتعلّم آلة في عمّان، الأردن."
      : "Contact Anas Hamad, AI and machine learning engineer in Amman, Jordan.",
    url: personalUrl(lang, "/card"),
    languages: personalUrls("/card"),
  })
}

export default async function CardPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return <BadgePage lang={lang} />
}

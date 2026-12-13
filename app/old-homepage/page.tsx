import { SkipToContent } from "@/components/skip-to-content"
import { TopControls } from "@/components/top-controls"
import { getDictionary } from "@/lib/dictionaries"
import { pageMetadata } from "@/lib/seo"
import { SITE_DESCRIPTION_AR, SITE_TITLE_AR, SITE_URL } from "@/lib/site"
import PortfolioClient from "../[lang]/portfolio-client"

export const metadata = pageMetadata({
  lang: "ar",
  title: SITE_TITLE_AR,
  description: SITE_DESCRIPTION_AR,
  url: `${SITE_URL}/old-homepage`,
  index: false,
})

export default async function OldHomepagePage() {
  const lang = "ar" as const
  const dict = await getDictionary(lang)

  return (
    <div lang={lang} dir="rtl" className="font-arabic">
      <SkipToContent lang={lang} />
      <PortfolioClient dict={dict} lang={lang} />
      <TopControls lang={lang} />
    </div>
  )
}

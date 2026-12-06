import { i18n } from "@/i18n-config"
import { getDictionary } from "@/lib/dictionaries"
import { BUILD_URLS, CV_PATHS, PERSON_NAME_EN, SITE_DESCRIPTION_EN, SITE_URL, personalUrl } from "@/lib/site"
import { isBuildSiteRequest } from "@/lib/site-url.server"

export async function GET() {
  const isBuildHost = await isBuildSiteRequest()
  const overview = [
    `# ${PERSON_NAME_EN}`,
    "",
    `> ${SITE_DESCRIPTION_EN}`,
    "",
    "## Profile and work",
    "",
    `- [Profile in English](${personalUrl("en")})`,
    `- [الملف الشخصي بالعربية](${personalUrl("ar")})`,
    `- [AI and software development portfolio](${BUILD_URLS.en})`,
    `- [معرض الأعمال بالعربية](${BUILD_URLS.ar})`,
    `- [CV in English](${SITE_URL}${CV_PATHS.en})`,
    `- [السيرة الذاتية بالعربية](${SITE_URL}${CV_PATHS.ar})`,
    "",
    "## Articles",
    "",
    `- [English article index](${personalUrl("en", "/articles")})`,
    `- [فهرس المقالات بالعربية](${personalUrl("ar", "/articles")})`,
  ]

  const articles = isBuildHost ? [] : (await Promise.all(i18n.locales.map(async (lang) => {
    const dict = await getDictionary(lang)
    return dict.articles
      .filter((article) => article.enabled)
      .map((article) => `- [${article.topic.replaceAll("[", "\\[").replaceAll("]", "\\]")}](${personalUrl(lang, `/articles/${article.id}`)})`)
  }))).flat()

  return new Response([...overview, ...articles, ""].join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  })
}

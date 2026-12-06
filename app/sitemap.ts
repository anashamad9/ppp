import type { MetadataRoute } from "next"
import { i18n } from "@/i18n-config"
import { articleAlternates, enabledArticleIds } from "@/lib/article-catalog"
import { languageAlternates } from "@/lib/seo"
import { BUILD_URLS, CV_PATHS, SITE_URL, personalUrl, personalUrls } from "@/lib/site"
import { isBuildSiteRequest } from "@/lib/site-url.server"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (await isBuildSiteRequest()) {
    const languages = languageAlternates({ ...BUILD_URLS, "x-default": BUILD_URLS.ar })
    return i18n.locales.map((lang) => ({ url: BUILD_URLS[lang], alternates: { languages } }))
  }

  const cvUrls = { en: SITE_URL + CV_PATHS.en, ar: SITE_URL + CV_PATHS.ar }
  return i18n.locales.flatMap((lang) => [
    ...["", "/articles", "/card"].map((path) => ({
      url: personalUrl(lang, path),
      alternates: { languages: languageAlternates(personalUrls(path)) },
    })),
    { url: cvUrls[lang], alternates: { languages: languageAlternates(cvUrls) } },
    ...enabledArticleIds(lang).map((id) => ({
      url: personalUrl(lang, `/articles/${id}`),
      alternates: { languages: languageAlternates(articleAlternates(id)) },
    })),
  ])
}

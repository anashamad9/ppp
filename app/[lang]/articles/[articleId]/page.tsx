import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { isLocale } from "@/i18n-config"
import { articleAlternates, articlePublishedDate, enabledArticleIds } from "@/lib/article-catalog"
import { getArticleDescription, getArticleImagePath } from "@/lib/article-preview"
import { getDictionary } from "@/lib/dictionaries"
import { pageMetadata, personId, personSchema } from "@/lib/seo"
import { PERSON_NAME_AR, PERSON_NAME_EN, SITE_URL, personalUrl } from "@/lib/site"
import ArticleDetailClient from "../article-detail-client"

type ArticleParams = {
  params: Promise<{ lang: string; articleId: string }>
}

export const dynamicParams = false

export function generateStaticParams({ params }: { params: { lang: string } }) {
  return isLocale(params.lang) ? enabledArticleIds(params.lang).map((id) => ({ articleId: String(id) })) : []
}

async function loadArticle(params: ArticleParams["params"]) {
  const { lang, articleId } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const article = dict.articles.find((item) => item.enabled && String(item.id) === articleId)
  if (!article) notFound()
  return { lang, article, dict }
}

export async function generateMetadata({ params }: ArticleParams): Promise<Metadata> {
  const { lang, article } = await loadArticle(params)
  const publishedDate = articlePublishedDate(article.id)
  const name = lang === "ar" ? PERSON_NAME_AR : PERSON_NAME_EN
  const metadata = pageMetadata({
    lang,
    title: `${article.topic} | ${name}`,
    description: getArticleDescription(article),
    url: personalUrl(lang, `/articles/${article.id}`),
    languages: articleAlternates(article.id),
    image: {
      url: SITE_URL + getArticleImagePath(lang, article.id, "png"),
      width: 1200,
      height: 630,
      type: "image/png",
      alt: article.topic,
    },
  })

  return {
    ...metadata,
    authors: [{ name, url: personalUrl(lang) }],
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      title: article.topic,
      publishedTime: publishedDate,
      authors: [personalUrl(lang)],
    },
  }
}

export default async function ArticlePage({ params }: ArticleParams) {
  const { lang, article, dict } = await loadArticle(params)
  const arabic = lang === "ar"
  const relatedArticles = dict.articles.filter((item) => item.enabled && item.id !== article.id)
  const url = personalUrl(lang, `/articles/${article.id}`)
  const publishedDate = articlePublishedDate(article.id)
  const previewImage = SITE_URL + getArticleImagePath(lang, article.id, "png")

  return (
    <>
      <JsonLd data={{ "@graph": [
        personSchema(lang),
        {
          "@type": "Article",
          "@id": `${url}#article`,
          url,
          headline: article.topic,
          description: getArticleDescription(article),
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          image: previewImage,
          datePublished: publishedDate,
          author: { "@id": personId },
          publisher: { "@id": personId },
          inLanguage: lang,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: arabic ? PERSON_NAME_AR : PERSON_NAME_EN, item: personalUrl(lang) },
            { "@type": "ListItem", position: 2, name: arabic ? "المقالات" : "Articles", item: personalUrl(lang, "/articles") },
            { "@type": "ListItem", position: 3, name: article.topic, item: url },
          ],
        },
      ] }} />
      <ArticleDetailClient lang={lang} article={article} relatedArticles={relatedArticles} publishedDate={publishedDate} />
    </>
  )
}

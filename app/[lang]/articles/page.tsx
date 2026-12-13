import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { isLocale } from "@/i18n-config"
import { articlePublishedDate } from "@/lib/article-catalog"
import { getArticleDescription, getArticleImagePath } from "@/lib/article-preview"
import { getDictionary } from "@/lib/dictionaries"
import { pageMetadata, personId } from "@/lib/seo"
import { SITE_URL, personalUrl, personalUrls } from "@/lib/site"

const copy = {
  en: {
    title: "Articles on AI, Machine Learning & Software | Anas Hamad",
    heading: "Articles",
    description: "Articles by Anas Hamad on AI agents, machine learning, automation, and building more reliable software.",
  },
  ar: {
    title: "مقالات عن الذكاء الاصطناعي وتعلّم الآلة والبرمجيات | أنس حمد",
    heading: "المقالات",
    description: "مقالات أنس حمد عن وكلاء الذكاء الاصطناعي، وتعلّم الآلة، والأتمتة، وبناء برمجيات أكثر موثوقية.",
  },
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return pageMetadata({
    lang,
    title: copy[lang].title,
    description: copy[lang].description,
    url: personalUrl(lang, "/articles"),
    languages: personalUrls("/articles"),
  })
}

export default async function Articles({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const articles = dict.articles.filter((article) => article.enabled)
  const url = personalUrl(lang, "/articles")

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[720px] px-4 pb-10 pt-14 focus:outline-none sm:px-8 sm:py-14">
      <JsonLd data={{
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: copy[lang].title,
        description: copy[lang].description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": personId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((article, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: article.topic,
            url: personalUrl(lang, `/articles/${article.id}`),
          })),
        },
      }} />
      <header className="mb-8 space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{copy[lang].heading}</h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">{copy[lang].description}</p>
      </header>
      <ul className="divide-y divide-border border-y border-border">
        {articles.map((article) => (
          <li key={article.id}>
            <Link href={`/${lang}/articles/${article.id}`} className="group grid gap-4 rounded-sm py-5 sm:grid-cols-[1fr_150px] sm:items-center">
              <div>
                <h2 className="text-pretty font-semibold underline-offset-4 group-hover:underline group-focus-visible:underline">{article.topic}</h2>
                <p className="mt-1 text-pretty text-sm text-muted-foreground">{getArticleDescription(article)}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                  <time dateTime={articlePublishedDate(article.id)}>{article.date}</time>
                  <span>{article.readTime}</span>
                </div>
              </div>
              <img src={getArticleImagePath(lang, article.id)} alt="" width={1200} height={630} loading="lazy" className="hidden h-auto w-full rounded-md sm:block" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

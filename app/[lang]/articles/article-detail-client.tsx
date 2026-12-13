"use client"

import {HarnessArticleChart} from './harness-article-charts'

import { isValidElement, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, Calendar, Clock, LoaderCircle, LockKeyhole } from "lucide-react"
import type { Locale } from "@/i18n-config"
import { getArticleDescription, getArticleImagePath } from "@/lib/article-preview"
import { PERSON_NAME_AR, PERSON_NAME_EN } from "@/lib/site"
import { ArticleChartBlock } from "./article-charts"
import type { BundledLanguage } from "@/components/ui/shadcn-io/code-block"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeRaw from "rehype-raw"
import {
  CodeBlock,
  CodeBlockBody,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFilename,
  CodeBlockFiles,
  CodeBlockHeader,
  CodeBlockItem,
} from "@/components/ui/shadcn-io/code-block"

type Article = {
  id: number
  enabled: boolean
  topic: string
  date: string
  readTime: string
  content?: string
  description?: string
  coverImage?: string
  ogImage?: string
  coverAlt?: string
}

export default function ArticleDetailClient({
  lang,
  article,
  relatedArticles,
  publishedDate,
}: {
  lang: Locale
  article: Article
  relatedArticles: Article[]
  publishedDate?: string
}) {
  const [navigatingArticleId, setNavigatingArticleId] = useState<number | null>(null)
  const isProtectedArticle = article.id === 6
  const headerImage = getArticleImagePath(lang, article.id)
  const forceSnippetLtr = lang === "ar"

  const renderCodeSnippet = (codeValue: string, rawLanguage?: string) => {
    const languageMeta = rawLanguage ?? "text"
    const [langToken, filenameToken] = languageMeta.split(":")
    const normalizedLanguage = (langToken?.trim().toLowerCase() || "text") as BundledLanguage
    const filename =
      filenameToken?.trim() ||
      (normalizedLanguage && normalizedLanguage !== "text" ? `snippet.${normalizedLanguage}` : "snippet.txt")

    const data = [
      {
        language: normalizedLanguage,
        filename,
        code: codeValue.replace(/\n$/, ""),
      },
    ]

    return (
      <CodeBlock
        data={data}
        defaultValue={data[0].language}
        dir={forceSnippetLtr ? "ltr" : undefined}
        className={`mb-6 border-zinc-700/80 bg-zinc-950 text-zinc-100 [&_.bg-secondary]:!bg-zinc-900 [&_.border-b]:!border-zinc-700/80 [&_.text-muted-foreground]:!text-zinc-300 ${
          forceSnippetLtr ? "[&_pre]:text-left [&_code]:text-left [&_.line]:text-left" : ""
        }`}
      >
        <CodeBlockHeader className="gap-2">
          <CodeBlockFiles>
            {(item) => (
              <CodeBlockFilename key={item.language} value={item.language}>
                {item.filename}
              </CodeBlockFilename>
            )}
          </CodeBlockFiles>
          <CodeBlockCopyButton
            aria-label={lang === "ar" ? "نسخ الشفرة" : "Copy code"}
            copiedLabel={lang === "ar" ? "تم نسخ الشفرة" : "Code copied"}
            className="text-zinc-300 hover:bg-zinc-800 hover:text-white focus-visible:ring-white focus-visible:ring-offset-zinc-950"
          />
        </CodeBlockHeader>
        <CodeBlockBody>
          {(item) => (
            <CodeBlockItem
              key={item.language}
              value={item.language}
              lineNumbers={false}
              className="bg-zinc-950 text-zinc-100 [&_code]:overflow-x-visible [&_code]:whitespace-pre-wrap [&_code]:[overflow-wrap:anywhere] [&_.line]:whitespace-pre-wrap"
            >
              <CodeBlockContent
                language={item.language}
                syntaxHighlighting={item.language !== "text"}
                themes={{ light: "github-dark-high-contrast", dark: "github-dark-high-contrast" }}
              >
                {item.code}
              </CodeBlockContent>
            </CodeBlockItem>
          )}
        </CodeBlockBody>
      </CodeBlock>
    )
  }

  const renderMarkdown = (markdown: string) => (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={{
        h1: ({ children }) => <h2 className="mb-3 mt-8 text-balance text-xl font-semibold text-foreground">{children}</h2>,
        h2: ({ children }) => <h2 className="mb-3 mt-8 text-balance text-xl font-semibold text-foreground">{children}</h2>,
        h3: ({ children }) => <h3 className="mb-2 mt-5 text-balance text-base font-semibold text-foreground">{children}</h3>,
        h4: ({ children }) => <h4 className="mb-2 mt-4 text-balance text-base font-semibold text-foreground">{children}</h4>,
        p: ({ children }) => <p className="mb-5 text-pretty leading-relaxed">{children}</p>,
        strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
        hr: () => <hr className="my-6 border-border/60" />,
        ul: ({ children }) => <ul className="mb-5 list-disc space-y-2 ps-6">{children}</ul>,
        ol: ({ children }) => <ol className="mb-5 list-decimal space-y-2 ps-6">{children}</ol>,
        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
        table: ({ children }) => (
          <div
            className="my-6 overflow-x-auto overscroll-x-contain rounded-lg border bg-background"
            tabIndex={0}
            role="region"
            aria-label={lang === "ar" ? "جدول قابل للتمرير أفقياً" : "Horizontally scrollable table"}
          >
            <table className="w-full min-w-[620px] border-collapse text-sm">{children}</table>
          </div>
        ),
        thead: ({ children }) => <thead className="bg-muted/60 text-foreground">{children}</thead>,
        tbody: ({ children }) => <tbody className="divide-y divide-border/60">{children}</tbody>,
        tr: ({ children }) => <tr className="divide-x divide-x-reverse divide-border/60">{children}</tr>,
        th: ({ children }) => (
          <th className="px-4 py-3 text-start align-top text-sm font-semibold leading-relaxed text-foreground">{children}</th>
        ),
        td: ({ children }) => (
          <td className="px-4 py-3 align-top text-sm leading-relaxed text-muted-foreground">{children}</td>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            {children}
          </a>
        ),
        img: ({ src, alt }) => (
          <span className="my-6 block overflow-hidden rounded-lg border border-border/60 bg-muted/20">
            <img src={src ?? ""} alt={alt ?? ""} className="h-auto w-full object-contain" loading="lazy" />
          </span>
        ),
        pre: ({ children }) => {
          const firstChild = Array.isArray(children) ? children[0] : children
          if (isValidElement(firstChild)) {
            const className = String((firstChild.props as { className?: string }).className ?? "")
            const codeValue = String((firstChild.props as { children?: unknown }).children ?? "")
            const rawLanguage = className.match(/language-([^\s]+)/)?.[1] ?? "text"
            return renderCodeSnippet(codeValue, rawLanguage)
          }
          return <pre className="mb-6 overflow-x-auto rounded-md bg-muted p-3 text-sm">{children}</pre>
        },
        code: ({ children }) => {
          const text = String(children ?? "")
          return <code className="rounded bg-muted px-1 py-0.5 text-[0.85em] text-foreground">{text}</code>
        },
      }}
    >
      {markdown}
    </ReactMarkdown>
  )

  const renderArticleContent = () => {
    const content = (article.content ?? "").replace(/^\s*#\s+.*(?:\r?\n|$)/, "").trimStart()
    const chartRegex = /(\[chart:[a-z0-9-]+\])/gi
    const segments = content.split(chartRegex)

    return segments.map((segment, index) => {
      const chartMatch = segment.trim().match(/^\[chart:([a-z0-9-]+)\]$/i)
      if (chartMatch) {
        if (article.id === 11 && chartMatch[1].startsWith("harness-")) {
          return <HarnessArticleChart key={`harness-${index}`} chartKey={chartMatch[1].slice(8)} lang={lang} />
        }
        return <ArticleChartBlock key={`chart-${chartMatch[1]}-${index}`} id={chartMatch[1]} lang={lang} />
      }
      if (!segment.trim()) {
        return null
      }
      return <div key={`md-${index}`}>{renderMarkdown(segment)}</div>
    })
  }

  if (isProtectedArticle) {
    const BackIcon = lang === "ar" ? ArrowRight : ArrowLeft

    return (
      <main id="main-content" tabIndex={-1} className="flex flex-col items-center bg-background focus:outline-none">
        <div className="flex w-full flex-col bg-background px-4 pt-16 pb-8 sm:px-6 sm:py-10 md:px-8">
          <Card className="mx-auto flex w-full max-w-[720px] border-none bg-transparent shadow-none">
            <CardContent className="flex min-h-[calc(100svh-13rem)] w-full flex-col justify-center gap-6 p-0 sm:p-4">
              <section className="flex flex-col gap-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <LockKeyhole className="h-4 w-4" />
                  <span className={lang === "ar" ? "" : "uppercase"}>
                    {lang === "ar" ? "مقال مخفي" : "Protected article"}
                  </span>
                </div>
                <div className="max-w-[560px] space-y-3">
                  <h1 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                    {lang === "ar" ? "هذا المقال محمي أو مخفي من المالك" : "This article is protected or hidden by the owner"}
                  </h1>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {lang === "ar"
                      ? "يمكنك الرجوع إلى قائمة المقالات وقراءة المقالات المتاحة حالياً."
                      : "You can go back to the articles list and read the articles that are currently available."}
                  </p>
                </div>
                <div>
                  <Link
                    href={`/${lang}/articles`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <BackIcon className="h-4 w-4" />
                    <span className="border-b border-border pb-[2px]">
                      {lang === "ar" ? "العودة للمقالات" : "Back to articles"}
                    </span>
                  </Link>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main id="main-content" tabIndex={-1} className="flex min-h-svh flex-col items-center bg-background focus:outline-none">
      <div className="w-full px-4 pb-10 pt-14 sm:px-6 sm:py-12 md:px-8">
        <Card className="mx-auto w-full max-w-[720px] border-none bg-transparent shadow-none">
          <CardContent className="flex min-w-0 flex-col gap-8 p-0 sm:p-4">
            <div className="flex flex-col gap-4">
              <nav aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"} className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <Link href={`/${lang}`} className="underline-offset-4 hover:text-foreground hover:underline">{lang === "ar" ? PERSON_NAME_AR : PERSON_NAME_EN}</Link>
                <span aria-hidden="true">/</span>
                <Link href={`/${lang}/articles`} className="underline-offset-4 hover:text-foreground hover:underline">{lang === "ar" ? "المقالات" : "Articles"}</Link>
              </nav>
              <div className="overflow-hidden rounded-md border border-border/50 bg-muted/20">
                <img src={headerImage} alt={getArticleDescription(article)} width={1200} height={630} className="h-auto w-full" fetchPriority="high" />
              </div>
              <h1 id="article-title" className="text-balance text-2xl font-bold leading-tight text-foreground sm:text-3xl">{article.topic}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground tabular-nums sm:text-sm">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={publishedDate}>{article.date}</time>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {article.readTime}
                </span>
              </div>
            </div>

            <article aria-labelledby="article-title" className="min-w-0 text-base leading-relaxed text-foreground/90 [overflow-wrap:anywhere]">{renderArticleContent()}</article>

            {relatedArticles.length > 0 ? (
              <section className="mt-4 space-y-4">
                <h2 className="text-xl font-bold text-foreground">
                  {lang === "ar" ? "اقرأ المزيد من المقالات" : "Read more articles"}
                </h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
                  {relatedArticles.map((related) => {
                    const relatedImage = getArticleImagePath(lang, related.id)
                    const isNavigating = navigatingArticleId === related.id

                    return (
                      <Link
                        key={related.id}
                        href={`/${lang}/articles/${related.id}`}
                        onClick={(event) => {
                          if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                            setNavigatingArticleId(related.id)
                          }
                        }}
                        aria-busy={isNavigating}
                        className="group block min-w-0"
                      >
                        <div className="aspect-[1200/630] w-full overflow-hidden rounded-md border border-border/50 bg-muted/20">
                          <img
                            src={relatedImage}
                            alt=""
                            width={1200}
                            height={630}
                            className="h-full w-full motion-safe:transition-transform motion-safe:group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                        </div>
                        <h3 className="mt-2 flex items-start gap-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-base">
                          <span className="text-pretty">{related.topic}</span>
                          {isNavigating ? <LoaderCircle className="mt-0.5 size-4 shrink-0 motion-safe:animate-spin" aria-hidden="true" /> : null}
                        </h3>
                      </Link>
                    )
                  })}
                </div>
              </section>
            ) : null}

          </CardContent>
        </Card>
      </div>
    </main>
  )
}

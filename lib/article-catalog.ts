import "server-only"

import enDictionary from "@/dictionaries/en.json"
import arDictionary from "@/dictionaries/ar.json"
import { i18n, type Locale } from "@/i18n-config"
import { personalUrl } from "@/lib/site"

const articleRegistry = { en: enDictionary.articles, ar: arDictionary.articles }

export function enabledArticleIds(lang: Locale) {
  return articleRegistry[lang].filter((article) => article.enabled).map((article) => article.id)
}

export function articleAlternates(id: number): Partial<Record<Locale, string>> {
  return Object.fromEntries(i18n.locales
    .filter((lang) => articleRegistry[lang].some((article) => article.id === id && article.enabled))
    .map((lang) => [lang, personalUrl(lang, `/articles/${id}`)]))
}

export function articlePublishedDate(id: number) {
  const date = articleRegistry.en.find((article) => article.id === id)?.date
  const timestamp = date ? Date.parse(`${date} UTC`) : NaN
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString().slice(0, 10) : undefined
}

import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import enDictionary from "@/dictionaries/en.json"
import arDictionary from "@/dictionaries/ar.json"

const featuredArticleIds = new Set([11, 8, 7, 1])

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const articleUrls = [
    ...enDictionary.articles.filter((article) => article.enabled).map((article) => ({
      url: `${SITE_URL}/en/articles/${article.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: featuredArticleIds.has(article.id) ? 0.85 : 0.45,
    })),
    ...arDictionary.articles.filter((article) => article.enabled).map((article) => ({
      url: `${SITE_URL}/ar/articles/${article.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: featuredArticleIds.has(article.id) ? 0.85 : 0.45,
    })),
  ]

  return [
    {
      url: `${SITE_URL}/en`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/ar`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/en/build`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/ar/build`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    ...articleUrls,
    { url: `${SITE_URL}/cv` },
    { url: `${SITE_URL}/ar/cv` },
    {
      url: `${SITE_URL}/en/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/ar/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ]
}

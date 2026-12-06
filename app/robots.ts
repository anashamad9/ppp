import type { MetadataRoute } from "next"
import { BUILD_SITE_URL, SITE_URL } from "@/lib/site"
import { isBuildSiteRequest } from "@/lib/site-url.server"

export default async function robots(): Promise<MetadataRoute.Robots> {
  const origin = (await isBuildSiteRequest()) ? BUILD_SITE_URL : SITE_URL
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${origin}/sitemap.xml`,
  }
}

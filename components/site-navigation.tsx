import Link from "next/link"
import type { Locale } from "@/i18n-config"
import { BUILD_URLS, CV_PATHS, SITE_URL } from "@/lib/site"

export function SiteNavigation({ lang, compact = false, onBuildHost = false }: {
  lang: Locale
  compact?: boolean
  onBuildHost?: boolean
}) {
  const arabic = lang === "ar"
  const personalBase = onBuildHost ? SITE_URL : ""
  const links = [
    ...(!compact ? [
      { href: `${personalBase}/${lang}`, label: arabic ? "الموقع الشخصي" : "Profile" },
      { href: `${personalBase}/${lang}/articles`, label: arabic ? "المقالات" : "Articles" },
    ] : []),
    { href: BUILD_URLS[lang], label: arabic ? "الأعمال" : "Portfolio" },
    { href: `${personalBase}${CV_PATHS[lang]}`, label: arabic ? "السيرة الذاتية" : "CV" },
    { href: `${personalBase}/${lang}/card`, label: arabic ? "بطاقة التواصل" : "Contact card" },
  ]

  return (
    <nav aria-label={arabic ? "تصفّح الموقع" : "Explore the site"} className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {links.map(({ href, label }) => (
        <Link key={href} href={href} className="inline-flex min-h-6 items-center rounded-sm underline-offset-4 hover:text-foreground hover:underline">
          {label}
        </Link>
      ))}
    </nav>
  )
}

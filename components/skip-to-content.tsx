import type { Locale } from "@/i18n-config"

export function SkipToContent({ lang }: { lang: Locale }) {
  return (
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-foreground">
      {lang === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
    </a>
  )
}

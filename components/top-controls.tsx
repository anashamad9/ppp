"use client"

import { usePathname, useRouter } from "next/navigation"
import { Languages } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { ThemeToggleButton, useThemeTransition } from "@/components/ui/shadcn-io/theme-toggle-button"
import type { Locale } from "@/i18n-config"
import { BUILD_HOST, CV_PATHS } from "@/lib/site"

const iconButton = "h-8 w-7 rounded-full border-0 bg-transparent text-muted-foreground hover:bg-transparent hover:text-foreground [&_svg]:size-3.5"

export function TopControls({ lang }: { lang: Locale }) {
  const router = useRouter()
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const { startTransition } = useThemeTransition()
  const isArabic = lang === "ar"

  const handleSwitchLang = () => {
    const nextLang = isArabic ? "en" : "ar"
    const { hostname, search, hash } = window.location
    let target = `/${nextLang}`
    if (hostname === BUILD_HOST) {
      target = nextLang === "ar" ? "/" : "/en"
    } else if (pathname === CV_PATHS[lang]) {
      target = CV_PATHS[nextLang]
    } else if (pathname?.startsWith(`/${lang}/`)) {
      target += pathname.slice(lang.length + 1)
    }

    router.push(`${target}${search}${hash}`)
  }

  return (
    <div dir="ltr" className="fixed right-[max(0.5rem,env(safe-area-inset-right))] top-[max(0.5rem,env(safe-area-inset-top))] z-40 flex print:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={iconButton}
        onClick={handleSwitchLang}
        aria-label={isArabic ? "التبديل إلى الإنجليزية" : "Switch to Arabic"}
      >
        <Languages aria-hidden="true" />
      </Button>
      <ThemeToggleButton
        type="button"
        theme={resolvedTheme}
        start="top-right"
        onClick={() => startTransition(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
        className={iconButton}
        aria-label={isArabic ? "تبديل المظهر" : "Toggle theme"}
        aria-pressed={resolvedTheme === "dark"}
      />
    </div>
  )
}

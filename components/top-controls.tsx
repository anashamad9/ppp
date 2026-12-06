"use client"

import { useEffect, useMemo, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Check, ChevronDown } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

import type { Locale } from "@/i18n-config"
import { BUILD_HOST, BUILD_PERSON_NAME_AR, PERSON_NAME_AR, PERSON_NAME_EN } from "@/lib/site"
import { SiteNavigation } from "@/components/site-navigation"
import { cn } from "@/lib/utils"
import { ThemeToggleButton, useThemeTransition } from "@/components/ui/shadcn-io/theme-toggle-button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { usePortalFontVars } from "@/hooks/use-portal-font-vars"

interface TopControlsProps {
  lang: Locale
}

export function TopControls({ lang }: TopControlsProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { resolvedTheme, setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isBuildHost, setIsBuildHost] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { startTransition } = useThemeTransition()

  useEffect(() => {
    setMounted(true)
    setIsBuildHost(window.location.hostname === BUILD_HOST)
    const updateScroll = () => setIsScrolled(window.scrollY > 80)
    updateScroll()
    window.addEventListener("scroll", updateScroll, { passive: true })
    return () => window.removeEventListener("scroll", updateScroll)
  }, [])

  const isRTL = lang === "ar"
  const labels = useMemo(
    () => ({
      toggle: isRTL ? "تبديل المظهر" : "Toggle theme",
      switchLang: isRTL ? "تبديل اللغة" : "Switch language",
      english: "English",
      arabic: "العربية",
    }),
    [isRTL]
  )
  const activeTheme = mounted ? resolvedTheme ?? theme : undefined
  const isDark = activeTheme === "dark"
  const currentTheme = isDark ? "dark" : "light"
  const isMainHomepage = pathname === `/${lang}`
  // The build subdomain is internally rewritten to /{lang}/build by
  // middleware, while usePathname() still reports the public URL (/).
  // Treat the host as the build page too so both entry points render alike.
  const isBuildPage = pathname === `/${lang}/build` || isBuildHost
  const shouldUseCompactHomeControls = isMainHomepage && !isBuildHost

  const handleSwitchLang = (nextLang: Locale) => {
    if (isBuildHost) {
      router.push(`${nextLang === "ar" ? "/" : "/en"}${window.location.hash}`)
      return
    }

    if (!pathname) {
      router.push(`/${nextLang}`)
      return
    }

    const segments = pathname.split("/")
    if (segments.length > 1) {
      segments[1] = nextLang
    }
    const target = segments.join("/") || `/${nextLang}`
    router.push(`${target}${window.location.hash}`)
  }

  const handleToggleTheme = () => {
    const next = isDark ? "light" : "dark"
    startTransition(() => setTheme(next))
  }

  const floatingNav = isBuildPage && (
    <nav
      aria-label={isRTL ? "التنقل العلوي" : "Top navigation"}
      aria-hidden={!isScrolled}
      className={cn(
        "fixed left-1/2 top-3 z-50 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-border/60 bg-background/70 p-1 shadow-sm backdrop-blur-xl transition-[opacity,transform] duration-300 sm:top-4",
        isScrolled ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0",
      )}
    >
      <Link
        href={isBuildHost ? (lang === "ar" ? "/" : "/en") : `/${lang}/build`}
        aria-label={isRTL ? PERSON_NAME_AR : PERSON_NAME_EN}
        tabIndex={isScrolled ? 0 : -1}
        className="flex h-7 min-w-0 items-center gap-1.5 rounded-full px-1.5 text-foreground transition-colors hover:bg-muted"
      >
        <Image src="/images/build-profile.webp" alt="" width={24} height={24} className="size-6 shrink-0 rounded-full object-cover" />
        <span className={cn("max-w-[32vw] truncate whitespace-nowrap text-[11px] font-semibold tracking-tight sm:max-w-none", isRTL && "font-thmanyah")}>
          {isRTL ? BUILD_PERSON_NAME_AR : PERSON_NAME_EN}
        </span>
      </Link>
      <span className="mx-0.5 h-5 w-px shrink-0 bg-border" aria-hidden="true" />
      <LanguageMenu
        lang={lang}
        labels={labels}
        onSelect={handleSwitchLang}
        side="bottom"
        tabIndex={isScrolled ? 0 : -1}
      />
      <ThemeToggleButton
        theme={currentTheme}
        start="center"
        onClick={handleToggleTheme}
        tabIndex={isScrolled ? 0 : -1}
        className="h-7 w-7 rounded-full border-0 bg-muted text-foreground hover:bg-muted/80 hover:text-foreground"
        aria-label={labels.toggle}
        title={labels.toggle}
      />
    </nav>
  )

  if (pathname === "/card" || pathname?.endsWith("/card") || pathname === "/ar/cv") {
    return null
  }

  if (!mounted) {
    return null
  }

  if (shouldUseCompactHomeControls) {
    return (
      <div className={cn("pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 motion-safe:transition-opacity", isScrolled && "opacity-0 [&_*]:pointer-events-none")} aria-hidden={isScrolled}>
        <LanguageMenu lang={lang} labels={labels} onSelect={handleSwitchLang} side="top" tabIndex={isScrolled ? -1 : 0} />
        <ThemeToggleButton
          theme={currentTheme}
          start="center"
          onClick={handleToggleTheme}
          tabIndex={isScrolled ? -1 : 0}
          className={cn(
            "h-7 w-7 rounded-full border-0 bg-muted text-foreground hover:bg-muted/80 hover:text-foreground",
            "pointer-events-auto",
            !mounted && "opacity-0"
          )}
          aria-label={labels.toggle}
          title={labels.toggle}
        />
      </div>
    )
  }

  return (
    <>
      {floatingNav}
      <footer className="flex flex-col items-center gap-3 px-4 pb-5 pt-2">
        <SiteNavigation lang={lang} onBuildHost={isBuildHost} />
        <div className="flex items-center gap-2">
          <LanguageMenu lang={lang} labels={labels} onSelect={handleSwitchLang} side="top" />
          <ThemeToggleButton
            theme={currentTheme}
            start="center"
            onClick={handleToggleTheme}
            className="h-7 w-7 rounded-full border-0 bg-muted text-foreground hover:bg-muted/80 hover:text-foreground"
            aria-label={labels.toggle}
            title={labels.toggle}
          />
        </div>
      </footer>
    </>
  )
}

export default TopControls

function LanguageMenu({
  lang,
  labels,
  onSelect,
  side,
  tabIndex,
}: {
  lang: Locale
  labels: { switchLang: string; english: string; arabic: string }
  onSelect: (locale: Locale) => void
  side: "top" | "bottom"
  tabIndex?: number
}) {
  const { ref, style, capture } = usePortalFontVars<HTMLButtonElement>()
  const opensDown = side === "bottom"
  const currentLanguage = lang === "ar" ? labels.arabic : labels.english

  return (
    <DropdownMenu onOpenChange={(open) => open && capture()}>
      <DropdownMenuTrigger asChild>
        <button
          ref={ref}
          type="button"
          tabIndex={tabIndex}
          className={cn(
            "group pointer-events-auto inline-flex h-7 min-w-[88px] items-center justify-center gap-1 rounded-full border-0 bg-muted px-2.5 font-sans text-[11px] font-medium text-foreground transition-colors hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=open]:bg-muted",
            opensDown ? "data-[state=open]:rounded-b-none" : "data-[state=open]:rounded-t-none",
          )}
          aria-label={`${currentLanguage}, ${labels.switchLang}`}
          title={labels.switchLang}
        >
          {currentLanguage}
          <ChevronDown className="size-3 motion-safe:transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={side}
        lang={lang}
        align="center"
        sideOffset={0}
        avoidCollisions={false}
        style={style}
        className={cn(
          "w-[var(--radix-dropdown-menu-trigger-width)] min-w-0 border-0 bg-muted p-1 text-foreground shadow-none data-[state=open]:animate-none data-[state=closed]:animate-none",
          opensDown ? "rounded-b-2xl rounded-t-none" : "rounded-b-none rounded-t-2xl",
        )}
      >
        <DropdownMenuRadioGroup value={lang} onValueChange={(value) => onSelect(value as Locale)}>
          {(["en", "ar"] as const).map((locale) => (
            <DropdownMenuRadioItem
              key={locale}
              value={locale}
              className={cn(
                "h-7 cursor-pointer justify-center gap-1 rounded-full px-1 py-0 text-[11px] font-medium focus:bg-foreground/10 focus:text-foreground [&>span:first-child]:hidden",
                locale === "ar" ? "font-arabic" : "font-sans",
              )}
              dir={locale === "ar" ? "rtl" : "ltr"}
              lang={locale}
            >
              {locale === "ar" ? labels.arabic : labels.english}
              {lang === locale && <Check className="h-2.5 w-2.5 shrink-0 text-muted-foreground" aria-hidden="true" />}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

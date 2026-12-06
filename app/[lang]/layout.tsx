import type React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { TopControls } from "@/components/top-controls"
import { SkipToContent } from "@/components/skip-to-content"
import { notFound } from "next/navigation"
import { i18n, isLocale } from "@/i18n-config"

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }))
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    <ThemeProvider>
      <div
        lang={lang}
        dir={lang === "ar" ? "rtl" : "ltr"}
        className={lang === "ar" ? "font-arabic" : "font-sans"}
      >
        <SkipToContent lang={lang} />
        {children}
        <TopControls lang={lang} />
      </div>
    </ThemeProvider>
  )
}

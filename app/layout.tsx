import type React from "react"
import type { Metadata, Viewport } from "next"
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"
import { SITE_DESCRIPTION_EN, SITE_TITLE_EN, SITE_URL } from "@/lib/site"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ibm-plex-sans-arabic",
  preload: false,
  fallback: ["Noto Sans Arabic", "Arial Unicode MS", "Tahoma", "sans-serif"],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE_EN,
  description: SITE_DESCRIPTION_EN,
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: true,
  },
  icons: {
    icon: "/images/home-favicon.png",
    apple: "/images/home-favicon.png",
  },
}

// Keep Safari and other mobile browsers on the device-width layout viewport.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

// Set the first paint from Amman time. Theme changes stay in memory until reload.
const ammanThemeScript = `
  try {
    var hour = Number(new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Amman', hour: 'numeric', hourCycle: 'h23'
    }).format(new Date()));
    var isDark = hour < 6 || hour >= 18;
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (_) {}
  try {
    localStorage.removeItem('theme');
    localStorage.removeItem('amman-theme-auto');
  } catch (_) {}
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexSansArabic.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ammanThemeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}

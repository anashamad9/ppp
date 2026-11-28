import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { i18n } from "./i18n-config"

function isStaticAsset(pathname: string) {
  return (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname.startsWith("/images/") ||
    pathname.includes(".")
  )
}

function getLocale(request: NextRequest): string {
  const acceptLanguage = request.headers.get("accept-language")?.toLowerCase() ?? ""
  return acceptLanguage.includes("ar") ? "ar" : i18n.defaultLocale
}

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host")?.split(":")[0] ?? request.nextUrl.hostname
  const pathname = request.nextUrl.pathname
  const isBuildHost = hostname === "build.anashamad.com"
  const [firstSegment, secondSegment] = pathname.split("/").filter(Boolean)
  const requestedLocale = i18n.locales.find((locale) => firstSegment === locale)
  const section = requestedLocale ? secondSegment : firstSegment
  const buildDefaultLocale = "ar"

  const isCv = pathname === "/cv" || pathname === "/en/cv" || pathname === "/ar/cv"
  if (isCv) {
    if (isBuildHost || pathname === "/en/cv") {
      const destination = isBuildHost ? new URL("https://anashamad.com") : request.nextUrl.clone()
      destination.pathname = pathname === "/ar/cv" ? "/ar/cv" : "/cv"
      destination.search = request.nextUrl.search
      return NextResponse.redirect(destination, 308)
    }
    return NextResponse.next()
  }

  // Keep articles and their legacy portfolio listings on the personal site.
  const isArticleSource = pathname.endsWith(".md")
  const needsLocale = !isArticleSource && (section === "articles" || section === "resume")
  if (isBuildHost && (needsLocale || isArticleSource || pathname === "/old-homepage")) {
    const destination = new URL("https://anashamad.com")
    destination.pathname = needsLocale && !requestedLocale ? `/${buildDefaultLocale}${pathname}` : pathname
    destination.search = request.nextUrl.search
    return NextResponse.redirect(destination, 308)
  }

  if (isStaticAsset(pathname) || pathname === "/old-homepage") {
    return NextResponse.next()
  }

  // Subdomain: build.anashamad.com → rewrite to the build page.
  if (isBuildHost) {
    if (requestedLocale) {
      if (pathname === `/${requestedLocale}` || pathname === `/${requestedLocale}/`) {
        return NextResponse.rewrite(new URL(`/${requestedLocale}/build`, request.url))
      }

      return NextResponse.next()
    }

    if (pathname === "/") {
      return NextResponse.rewrite(new URL(`/${buildDefaultLocale}/build`, request.url))
    }

    return NextResponse.rewrite(new URL(`/${buildDefaultLocale}${pathname}`, request.url))
  }

  // If it's the root path, redirect to /en
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/en", request.url))
  }

  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  )

  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    const locale = getLocale(request)
    return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url))
  }
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
}

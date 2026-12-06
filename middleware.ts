import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { i18n, isLocale } from "./i18n-config"
import { BUILD_HOST, BUILD_URLS, CV_PATHS, SITE_URL } from "./lib/site"

function redirectTo(request: NextRequest, url: string, status: 307 | 308 = 308) {
  const destination = new URL(url, request.url)
  destination.search = request.nextUrl.search
  return NextResponse.redirect(destination, status)
}

export function middleware(request: NextRequest) {
  const hostname = (request.headers.get("host")?.split(":")[0] ?? request.nextUrl.hostname).toLowerCase()
  const { pathname } = request.nextUrl
  const isBuildHost = hostname === BUILD_HOST
  const [firstSegment, secondSegment] = pathname.split("/").filter(Boolean)
  const locale = isLocale(firstSegment) ? firstSegment : undefined
  const section = locale ? secondSegment : firstSegment

  if (hostname === "anashamad.com") return redirectTo(request, `${SITE_URL}${pathname}`)

  if (pathname === "/cv" || pathname === "/en/cv" || pathname === "/ar/cv") {
    const cvPath = CV_PATHS[locale === "ar" ? "ar" : "en"]
    if (isBuildHost) return redirectTo(request, `${SITE_URL}${cvPath}`)
    if (pathname !== cvPath) return redirectTo(request, cvPath)
    return NextResponse.next()
  }

  if (isBuildHost) {
    if (section === "articles" || section === "resume" || section === "card") {
      return redirectTo(request, `${SITE_URL}${locale ? pathname : `/ar${pathname}`}`)
    }
    if (pathname === "/old-homepage" || pathname.endsWith(".md")) {
      return redirectTo(request, `${SITE_URL}${pathname}`)
    }
    if (pathname === "/ar" || pathname === "/build" || (locale && pathname === `/${locale}/build`)) {
      return redirectTo(request, BUILD_URLS[locale ?? "ar"])
    }
    if (pathname === "/" || pathname === "/en") {
      const destination = request.nextUrl.clone()
      destination.pathname = pathname === "/" ? "/ar/build" : "/en/build"
      return NextResponse.rewrite(destination)
    }
    return NextResponse.next()
  }

  const isPersonalHost = hostname === new URL(SITE_URL).hostname
  if (isPersonalHost && (pathname === "/build" || (locale && pathname === `/${locale}/build`))) {
    return redirectTo(request, BUILD_URLS[locale ?? "ar"])
  }

  if (pathname === "/") return redirectTo(request, "/en")
  if (pathname.endsWith(".md")) {
    const response = NextResponse.next()
    response.headers.set("X-Robots-Tag", "noindex")
    return response
  }
  if (pathname.includes(".") || pathname === "/old-homepage" || locale) return NextResponse.next()

  if (section === "articles" || section === "resume" || section === "card" || section === "build") {
    const acceptLanguage = request.headers.get("accept-language")?.toLowerCase() ?? ""
    const preferredLocale = acceptLanguage.includes("ar") ? "ar" : i18n.defaultLocale
    return redirectTo(request, `/${preferredLocale}${pathname}`, 307)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|llms.txt).*)"],
}

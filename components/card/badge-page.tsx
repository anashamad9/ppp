"use client"

import { Component, lazy, Suspense, useSyncExternalStore, type ReactNode } from "react"
import { Mail, Phone } from "lucide-react"
import { SiWhatsapp } from "@icons-pack/react-simple-icons"
import { Button } from "@/components/ui/button"
import { SITE_EMAIL } from "@/lib/site"

const BadgeScene = lazy(() => import("./badge-scene"))
const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

function subscribeToMotion(callback: () => void) {
  const preference = window.matchMedia(reducedMotionQuery)
  preference.addEventListener("change", callback)
  return () => preference.removeEventListener("change", callback)
}

class BadgeSceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function BadgePage({ lang }: { lang: "en" | "ar" }) {
  const arabic = lang === "ar"
  const name = arabic ? "أنس حمد" : "Anas Hamad"
  const role = arabic ? "مهندس ذكاء اصطناعي وتعلّم آلة" : "AI & Machine Learning Engineer"
  const showScene = useSyncExternalStore(subscribeToMotion, () => !window.matchMedia(reducedMotionQuery).matches, () => false)
  const fallback = (
    <div className="grid h-full place-items-center p-5">
      <div className="w-full max-w-xs rounded-xl bg-zinc-950 p-6 text-start text-white shadow-xl">
        <p className="text-balance text-2xl font-semibold">{name}</p>
        <p className="mt-1 text-pretty text-sm text-zinc-300">{role}</p>
      </div>
    </div>
  )

  return (
    <main id="main-content" tabIndex={-1} className="flex min-h-svh w-full flex-col bg-white text-zinc-950 focus:outline-none">
      <h1 className="sr-only">{arabic ? `بطاقة التواصل مع ${name}` : `${name} digital card`}</h1>
      <div className="relative min-h-60 flex-1" aria-hidden="true">
        <div className="absolute inset-0">
          {showScene ? (
            <BadgeSceneBoundary fallback={fallback}>
              <Suspense fallback={fallback}><BadgeScene /></Suspense>
            </BadgeSceneBoundary>
          ) : fallback}
        </div>
      </div>
      <nav
        aria-label={arabic ? "تواصل مع أنس" : "Contact Anas"}
        dir={arabic ? "rtl" : "ltr"}
        className="flex shrink-0 flex-wrap items-center justify-center gap-2 px-3 pb-[max(24px,env(safe-area-inset-bottom))] pt-3 [&_a:focus-visible]:ring-zinc-800 [&_a:focus-visible]:ring-offset-white"
      >
        <Button asChild className="h-11 rounded-full border-0 bg-[#25D366] px-3 text-[13px] text-black hover:bg-[#25D366]/90 sm:h-9">
          <a href="https://wa.me/962795874662" target="_blank" rel="noopener noreferrer"><SiWhatsapp className="h-3.5 w-3.5" />{arabic ? "واتساب" : "WhatsApp"}</a>
        </Button>
        <Button asChild className="h-11 rounded-full border-0 bg-black px-3 text-[13px] text-white hover:bg-black/90 sm:h-9">
          <a href={`mailto:${SITE_EMAIL}`}><Mail className="h-3.5 w-3.5" />{arabic ? "إرسال بريد" : "Send Email"}</a>
        </Button>
        <Button asChild variant="outline" className="h-11 rounded-full border-gray-200 bg-white px-3 text-[13px] text-black hover:bg-gray-100 hover:text-black sm:h-9">
          <a href="tel:+962795874662"><Phone className="h-3.5 w-3.5" />{arabic ? "اتصال" : "Call"}</a>
        </Button>
      </nav>
    </main>
  )
}

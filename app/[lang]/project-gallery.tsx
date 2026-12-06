"use client"

import { useEffect, useState, type KeyboardEvent } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetClose, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { usePortalFontVars } from "@/hooks/use-portal-font-vars"
import type { Locale } from "@/i18n-config"
import { cn } from "@/lib/utils"

export type ProjectImage = {
  src: string
  alt: string
  title?: string
  poster?: string
}

const carouselSizes = "(min-width: 904px) 808px, (min-width: 768px) calc(100vw - 6rem), (min-width: 640px) calc(100vw - 5rem), calc(100vw - 2rem)"
const thumbnailSizes = "(min-width: 1120px) 270px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
const iconControlClass = "size-8 shrink-0 rounded-full text-muted-foreground hover:text-foreground [&_svg]:size-3.5"
const modalMotion = "motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none"

function ProjectThumbnail({ image, sizes, loading }: { image: ProjectImage; sizes: string; loading?: "eager" }) {
  if (image.src.endsWith(".mp4") && !image.poster) {
    return <video src={image.src} aria-label={image.alt} muted playsInline preload="metadata" className="h-full w-full object-cover" />
  }

  return <Image src={image.poster ?? image.src} alt={image.alt} fill sizes={sizes} loading={loading} draggable={false} className="object-cover" />
}

export function ProjectGallery({ images, lang }: { images: ProjectImage[]; lang: Locale }) {
  const isArabic = lang === "ar"
  const direction = isArabic ? "rtl" : "ltr"
  const title = isArabic ? "معرض الأعمال" : "Portfolio gallery"
  const [viewportRef, carousel] = useEmblaCarousel({
    direction,
    duration: 18,
    watchFocus: false,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  })
  const [activeIndex, setActiveIndex] = useState(0)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [shouldPlayVideo, setShouldPlayVideo] = useState(false)
  const { ref: galleryRef, style: fontVars, capture: captureFontVars } = usePortalFontVars<HTMLElement>()

  useEffect(() => {
    if (!carousel) return

    const updateIndex = () => setActiveIndex(carousel.selectedScrollSnap())
    updateIndex()
    carousel.on("select", updateIndex).on("reInit", updateIndex)

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let isVisible = false
    const updatePlayback = () => setShouldPlayVideo(isVisible && !motionPreference.matches)
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      updatePlayback()
    })
    observer.observe(carousel.rootNode())
    motionPreference.addEventListener("change", updatePlayback)

    return () => {
      carousel.off("select", updateIndex).off("reInit", updateIndex)
      observer.disconnect()
      motionPreference.removeEventListener("change", updatePlayback)
    }
  }, [carousel])

  const activeImage = images[activeIndex] ?? images[0]
  if (!activeImage) return null
  const activeTitle = activeImage.title ?? activeImage.alt

  function handleArrowKey(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || !event.currentTarget.contains(event.target as Node)) return
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return

    event.preventDefault()
    if ((event.key === "ArrowLeft") === isArabic) carousel?.scrollNext()
    else carousel?.scrollPrev()
  }

  return (
    <section
      ref={galleryRef}
      id="projects"
      dir={direction}
      aria-label={title}
      aria-roledescription={isArabic ? "عارض صور" : "carousel"}
      onKeyDown={handleArrowKey}
      className="w-full scroll-mt-24 focus:outline-none"
      tabIndex={-1}
    >
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <div ref={viewportRef} className="relative overflow-hidden rounded-lg bg-muted">
          <div aria-hidden="true" className="flex touch-pan-y touch-pinch-zoom">
            {images.map((image, index) => (
              <div key={`${image.src}-${index}`} className="relative aspect-[5/4] min-w-0 flex-[0_0_100%]">
                {image.src.endsWith(".mp4") && index === activeIndex && shouldPlayVideo && !isSheetOpen && !isPreviewOpen ? (
                  <video src={image.src} poster={image.poster} autoPlay muted loop playsInline className="h-full w-full object-cover" />
                ) : (
                  <ProjectThumbnail image={image} sizes={carouselSizes} loading={Math.abs(index - activeIndex) <= 1 ? "eager" : undefined} />
                )}
              </div>
            ))}
          </div>
          <DialogTrigger asChild>
            <button
              type="button"
              className="absolute inset-0 cursor-zoom-in rounded-lg touch-pan-y touch-pinch-zoom focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              aria-label={isArabic ? `معاينة ${activeTitle}` : `Preview ${activeTitle}`}
            />
          </DialogTrigger>
        </div>
        <DialogPortal>
          <DialogOverlay className={cn("z-[100]", modalMotion)} />
          <DialogPrimitive.Content
            dir={direction}
            lang={lang}
            aria-describedby={undefined}
            className={cn(
              "fixed inset-0 z-[100] m-auto aspect-square h-fit w-[min(92vw,85dvh,48rem)] overflow-hidden rounded-lg bg-background shadow-xl duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
              modalMotion,
            )}
          >
            <DialogTitle className="sr-only">{activeTitle}</DialogTitle>
            <DialogClose asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={isArabic ? "إغلاق المعاينة" : "Close preview"}
                className="absolute end-2 top-2 z-10 size-11 bg-background/90 hover:bg-background"
              >
                <X aria-hidden="true" />
              </Button>
            </DialogClose>
            <div className="relative aspect-square w-full">
              {activeImage.src.endsWith(".mp4") ? (
                <video src={activeImage.src} poster={activeImage.poster} aria-label={activeImage.alt} autoPlay muted loop playsInline controls className="h-full w-full object-contain" />
              ) : (
                <Image src={activeImage.src} alt={activeImage.alt} fill sizes="(min-width: 835px) 768px, 92vw" className="object-contain" />
              )}
            </div>
          </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 text-xs text-muted-foreground">
        <span className="font-medium">{activeTitle}</span>
        <div className="ms-auto flex items-center gap-1">
          <span role="status" dir="ltr" className="me-1 whitespace-nowrap tabular-nums sm:me-2">
            {String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
          <Button type="button" variant="ghost" size="icon" className={iconControlClass} disabled={!carousel || activeIndex === 0} onClick={() => carousel?.scrollPrev()} aria-label={isArabic ? "الصورة السابقة" : "Previous image"}>
            {isArabic ? <ArrowRight aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />}
          </Button>
          <Button type="button" variant="ghost" size="icon" className={iconControlClass} disabled={!carousel || activeIndex >= images.length - 1} onClick={() => carousel?.scrollNext()} aria-label={isArabic ? "الصورة التالية" : "Next image"}>
            {isArabic ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
          </Button>
          <Sheet open={isSheetOpen} onOpenChange={(open) => {
            if (open) captureFontVars()
            setIsSheetOpen(open)
          }}>
            <SheetTrigger asChild>
              <Button type="button" variant="ghost" size="sm" className="h-8 shrink-0 rounded-full px-2.5 text-xs text-foreground/80 hover:text-foreground">
                {isArabic ? "عرض الكل" : "See all"}
              </Button>
            </SheetTrigger>
            <SheetPortal>
              <SheetOverlay className={cn("z-[100] bg-black/55 duration-150", modalMotion)} />
              <DialogPrimitive.Content
                style={fontVars}
                dir={direction}
                lang={lang}
                aria-describedby={undefined}
                className={cn(
                  "fixed inset-x-0 bottom-0 z-[100] flex max-h-[86dvh] flex-col overflow-hidden rounded-t-2xl bg-background pb-[env(safe-area-inset-bottom)] font-sans shadow-2xl",
                  "data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom data-[state=open]:[animation-duration:240ms] data-[state=open]:[animation-timing-function:cubic-bezier(0.22,1,0.36,1)]",
                  "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=closed]:[animation-duration:180ms] data-[state=closed]:[animation-timing-function:ease-in]",
                  isArabic && "font-arabic",
                  modalMotion,
                )}
              >
                <div className="mx-auto flex w-full max-w-[1120px] shrink-0 items-center justify-between gap-4 px-4 pb-2 pt-3 sm:px-6">
                  <SheetTitle className="text-sm font-medium">{title}</SheetTitle>
                  <SheetClose asChild>
                    <Button type="button" variant="ghost" size="icon" className={iconControlClass} aria-label={isArabic ? "إغلاق المعرض" : "Close gallery"}>
                      <X aria-hidden="true" />
                    </Button>
                  </SheetClose>
                </div>
                <div className="min-h-0 overflow-y-auto overscroll-contain">
                  <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-2 px-4 pb-4 pt-1 sm:grid-cols-3 sm:gap-3 sm:px-6 sm:pb-6 lg:grid-cols-4">
                    {images.map((image, index) => (
                      <SheetClose asChild key={`${image.src}-${index}`}>
                        <button
                          type="button"
                          aria-current={index === activeIndex ? "true" : undefined}
                          onClick={() => carousel?.scrollTo(index, true)}
                          className={cn(
                            "relative aspect-square min-w-0 overflow-hidden rounded-md bg-muted transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                            index === activeIndex && "ring-2 ring-foreground ring-offset-2 ring-offset-background",
                          )}
                        >
                          <ProjectThumbnail image={image} sizes={thumbnailSizes} />
                        </button>
                      </SheetClose>
                    ))}
                  </div>
                </div>
              </DialogPrimitive.Content>
            </SheetPortal>
          </Sheet>
        </div>
      </div>
    </section>
  )
}

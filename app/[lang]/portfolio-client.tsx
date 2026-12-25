// =============================================
// File: (your page) PortfolioClient.tsx  - UPDATED
// Replace your existing file content with this
// =============================================
"use client"

import React, { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import Image from "next/image"
import Link from "next/link"
import type { Locale } from "@/i18n-config"
import type { getDictionary } from "@/lib/dictionaries"
import { ArticleFooter } from "@/components/article-footer"
import { ProjectGallery, type ProjectImage } from "./project-gallery"
import { profileUrls, SITE_EMAIL } from "@/lib/site"
import { cn } from "@/lib/utils"
import { usePortalFontVars } from "@/hooks/use-portal-font-vars"
import { BuildProgramDetails } from "./build/program-details"
import programDetailsStyles from "./build/program-details.module.css"
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  ExternalLink,
  Github,
  User as IdCard,
  Mail,
  Twitter,
  Trophy,
  BookOpen,
  ChevronDown,
  Bot,
  Award,
  Check,
  Copy,
  Globe,
  Link2,
  Eye,
  CalendarDays,
  BrainCircuit,
  Coins,
  Cpu,
  KeyRound,
  LockKeyhole,
  Plug,
  Server,
  ShieldCheck,
  Rocket,
  Users,
  Workflow,
  LoaderCircle,
} from "lucide-react"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import {
  SiDocker,
  SiFastapi,
  SiFigma,
  SiFlask,
  SiGithub,
  SiGitlab,
  SiHuggingface,
  SiLangchain,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPytorch,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiWhatsapp,
} from "@icons-pack/react-simple-icons"

const nameTypography = "min-w-0 text-lg font-semibold tracking-tight text-foreground sm:text-2xl"

// Types
type Dictionary = Awaited<ReturnType<typeof getDictionary>>
type CoreStackCategory = {
  category: string
  items: Array<{
    name: string
    logo: string
    url: string
  }>
}
const showcaseBenefitIcons = {
  ownership: KeyRound,
  tokens: Coins,
  deployment: Server,
  memory: BrainCircuit,
  data: ShieldCheck,
  models: Cpu,
  tools: Plug,
  workflows: Workflow,
  permissions: LockKeyhole,
}

export type ShowcaseCard = {
  tag: string
  highlightTag: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  ctaLabel: string
  benefitsTitle: string
  benefits: Array<{ title: string; icon: keyof typeof showcaseBenefitIcons }>
}
type ProjectItem = {
  tag: string
  title: string
  description: string
  badges: string[]
  images: ProjectImage[]
}
type ProjectsCard = {
  projects: ProjectItem[]
  galleryImages?: ProjectImage[]
}
type TestimonialCtaCard = {
  quoteTag: string
  quote: string
  author: string
  role: string
  avatarSrc: string
  avatarAlt: string
  ctaTitle: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
}
type ImpactCard = {
  metric: string
  label: string
  title: string
  description: string
}
type DescriptionView = "summary" | "tech-stack" | "articles"
type SimpleIconComponent = React.ComponentType<{
  color?: string
  size?: number
  title?: string
}>

export default function PortfolioClient({
  dict,
  lang,
  headerName,
  headerRole,
  avatarSrc = "/anas-hamad.jpeg",
  hideExperience = false,
  hideTechStack = false,
  hideArticles = false,
  compactHome = false,
  topTags,
  description,
  secondaryActionLabel,
  secondaryActionTargetId,
  secondaryActionIcon = "book",
  directContactHref,
  showcaseCard,
  projectsCard,
  testimonialCta,
  impactCards,
  techStack,
  compactTechStackCard = false,
  showArticleFooter = false,
  articleFooterHomeHref,
  splitBuildLayout = false,
}: {
  dict: Dictionary
  lang: Locale
  headerName?: string
  headerRole?: string
  avatarSrc?: string
  hideExperience?: boolean
  hideTechStack?: boolean
  hideArticles?: boolean
  compactHome?: boolean
  topTags?: string[]
  description?: string[]
  secondaryActionLabel?: string
  secondaryActionTargetId?: string
  secondaryActionIcon?: "book" | "eye"
  directContactHref?: string
  showcaseCard?: ShowcaseCard
  projectsCard?: ProjectsCard
  testimonialCta?: TestimonialCtaCard
  impactCards?: ImpactCard[]
  techStack?: CoreStackCategory[]
  compactTechStackCard?: boolean
  showArticleFooter?: boolean
  articleFooterHomeHref?: string
  splitBuildLayout?: boolean
}) {
  const [descriptionView, setDescriptionView] = useState<DescriptionView>("summary")
  const previousDescriptionView = useRef(descriptionView)
  const activeCoreStack = techStack ?? coreStack
  const projectImages = projectsCard?.galleryImages
    ?? (lang === "ar" ? [...(projectsCard?.projects ?? [])].reverse() : projectsCard?.projects)
      ?.flatMap((project) => project.images.map((image) => ({ ...image, title: project.title })))
  const isCompactArticlesView = compactHome && descriptionView === "articles"

  useEffect(() => {
    if (!compactHome) return

    if (window.location.hash === "#articles") {
      setDescriptionView("articles")
    }

    const state = window.history.state
    if (!state?.portfolioDescriptionView) {
      window.history.replaceState({ ...state, portfolioDescriptionView: "summary" }, "", window.location.href)
    }

    const handlePopState = (event: PopStateEvent) => {
      const view = event.state?.portfolioDescriptionView
      if (window.location.hash === "#articles") {
        setDescriptionView("articles")
      } else {
        setDescriptionView(view === "tech-stack" || view === "articles" ? view : "summary")
      }
    }

    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [compactHome])

  useEffect(() => {
    const previousView = previousDescriptionView.current
    if (previousView === descriptionView) return

    previousDescriptionView.current = descriptionView
    const target = descriptionView === "summary" ? `show-${previousView}` : descriptionView
    const frame = requestAnimationFrame(() => document.getElementById(target)?.focus())
    return () => cancelAnimationFrame(frame)
  }, [descriptionView])

  const navigateDescriptionView = (view: DescriptionView) => {
    if (!compactHome) {
      setDescriptionView(view)
      return
    }

    if (view === descriptionView) return

    if (view === "summary") {
      const currentState = window.history.state
      if (currentState?.portfolioDescriptionView && currentState.portfolioDescriptionView !== "summary") {
        window.history.back()
        return
      }

      setDescriptionView("summary")
      const url = new URL(window.location.href)
      if (url.hash === "#articles") url.hash = ""
      window.history.replaceState({ ...currentState, portfolioDescriptionView: "summary" }, "", url)
      return
    }

    setDescriptionView(view)
    const url = new URL(window.location.href)
    url.hash = view === "articles" ? "articles" : ""
    window.history.pushState({ ...window.history.state, portfolioDescriptionView: view }, "", url)
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={cn(
        "flex flex-col items-center bg-background focus:outline-none",
        compactHome ? "min-h-svh justify-start px-4 pb-10 pt-14 sm:justify-center sm:px-6 sm:py-10" : "pb-8",
      )}
    >
      <div className={cn("w-full bg-background", compactHome ? "" : "px-4 pt-14 sm:px-6 sm:pt-10 md:px-8 md:pt-12")}>
        <Card className={cn("mx-auto w-full border-none bg-transparent shadow-none", splitBuildLayout ? "max-w-[840px]" : "max-w-[720px]")}>
          <CardContent
            className={cn(
              "flex flex-col",
              "p-0 sm:p-4",
              compactHome ? "gap-3 sm:gap-4" : showArticleFooter ? "gap-6" : "gap-8 sm:gap-12",
            )}
          >
            {splitBuildLayout ? (
              <>
                {!isCompactArticlesView && (
                  <Header
                    dict={dict}
                    lang={lang}
                    displayName={headerName}
                    headerRole={headerRole}
                    avatarSrc={avatarSrc}
                    topTags={topTags}
                    compact={compactHome}
                    smallName
                    cropCircularAvatar
                  />
                )}
                <Description dict={dict} lang={lang} topTags={topTags} description={description} activeView={descriptionView} setActiveView={navigateDescriptionView} interactive={compactHome} showProfileLinks />
                {!isCompactArticlesView && (
                  <CTAButtons
                    dict={dict}
                    lang={lang}
                    secondaryActionLabel={secondaryActionLabel}
                    secondaryActionTargetId={secondaryActionTargetId}
                    secondaryActionIcon={secondaryActionIcon}
                    directContactHref={directContactHref}
                    onShowArticles={compactHome && !secondaryActionTargetId ? () => navigateDescriptionView("articles") : undefined}
                  />
                )}
                {showcaseCard ? <BuildShowcaseCard card={showcaseCard} lang={lang} /> : null}
                {impactCards?.length ? <ImpactHighlights cards={impactCards} lang={lang} /> : null}
                {!hideTechStack && <CoreTechStack coreStack={activeCoreStack} dict={dict} lang={lang} compactCard={compactTechStackCard} />}
                {projectImages?.length ? <ProjectGallery images={projectImages} lang={lang} /> : null}
                {!hideExperience && <Experience experiences={dict.experiences} dict={dict} lang={lang} />}
                {testimonialCta ? (
                  <TestimonialCtaSection testimonialCta={testimonialCta} lang={lang}>
                    {!hideArticles && (
                      <div className={cn("w-full", lang === "ar" ? "text-right" : "text-left")}>
                        <Articles articles={dict.articles.filter((article) => article.enabled && article.id !== 4).slice(0, 3)} lang={lang} dict={dict} />
                      </div>
                    )}
                  </TestimonialCtaSection>
                ) : !hideArticles ? (
                  <Articles articles={dict.articles.filter((article) => article.enabled && article.id !== 4).slice(0, 3)} lang={lang} dict={dict} />
                ) : null}
                {showArticleFooter ? <ArticleFooter lang={lang} homeHref={articleFooterHomeHref} /> : null}
              </>
            ) : (
              <>
                {!isCompactArticlesView && <Header dict={dict} lang={lang} displayName={headerName} headerRole={headerRole} avatarSrc={avatarSrc} topTags={topTags} compact={compactHome} />}
                <Description dict={dict} lang={lang} topTags={topTags} description={description} activeView={descriptionView} setActiveView={navigateDescriptionView} interactive={compactHome} />
                {!isCompactArticlesView && <CTAButtons dict={dict} lang={lang} secondaryActionLabel={secondaryActionLabel} secondaryActionTargetId={secondaryActionTargetId} secondaryActionIcon={secondaryActionIcon} directContactHref={directContactHref} onShowArticles={compactHome && !secondaryActionTargetId ? () => navigateDescriptionView("articles") : undefined} />}
                {!hideExperience && <Experience experiences={dict.experiences} dict={dict} lang={lang} />}
                {showcaseCard ? <BuildShowcaseCard card={showcaseCard} lang={lang} /> : null}
                {impactCards?.length ? <ImpactHighlights cards={impactCards} lang={lang} /> : null}
                {!hideTechStack && <CoreTechStack coreStack={activeCoreStack} dict={dict} lang={lang} compactCard={compactTechStackCard} />}
                {!hideArticles && <Articles articles={dict.articles} lang={lang} dict={dict} />}
                {projectImages?.length ? <ProjectGallery images={projectImages} lang={lang} /> : null}
              </>
            )}
            {!splitBuildLayout && testimonialCta ? <TestimonialCtaSection testimonialCta={testimonialCta} lang={lang} /> : null}
            {!splitBuildLayout && showArticleFooter ? <ArticleFooter lang={lang} homeHref={articleFooterHomeHref} /> : null}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

/* ---------- Tech stack data (with logos + links) ---------- */
const coreStack: CoreStackCategory[] = [
  {
    category: "Coding",
    items: [
      { name: "Python",        logo: "https://cdn.simpleicons.org/python",        url: "https://www.python.org/" },
      { name: "TensorFlow",    logo: "https://cdn.simpleicons.org/tensorflow",    url: "https://www.tensorflow.org/" },
      { name: "PyTorch",       logo: "https://cdn.simpleicons.org/pytorch",       url: "https://pytorch.org/" },
      { name: "SQL (MySQL)",   logo: "https://cdn.simpleicons.org/mysql",         url: "https://www.mysql.com/" },
      { name: "Scikit-learn",  logo: "https://cdn.simpleicons.org/scikitlearn",   url: "https://scikit-learn.org/" },
      { name: "Keras",         logo: "https://cdn.simpleicons.org/keras",         url: "https://keras.io/" },
      { name: "NumPy",         logo: "https://cdn.simpleicons.org/numpy",         url: "https://numpy.org/" },
      { name: "Pandas",        logo: "https://cdn.simpleicons.org/pandas",        url: "https://pandas.pydata.org/" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Tableau",       logo: "https://img.icons8.com/?size=96&id=9Kvi1p1F0tUo&format=png",       url: "https://www.tableau.com/" },
      { name: "Power BI",      logo: "https://img.icons8.com/?size=96&id=Ny0t2MYrJ70p&format=png",       url: "https://powerbi.microsoft.com/" },
      { name: "Excel",         logo: "https://img.icons8.com/?size=96&id=117561&format=png",url: "https://www.microsoft.com/microsoft-365/excel" },
      { name: "Jupyter",       logo: "https://cdn.simpleicons.org/jupyter",       url: "https://jupyter.org/" },
    ],
  },
  {
    category: "Deployment",
    items: [
      { name: "GitHub",        logo: "https://cdn.simpleicons.org/github",        url: "https://github.com/" },
      { name: "AWS",           logo: "https://img.icons8.com/?size=128&id=wU62u24brJ44&format=png",     url: "https://aws.amazon.com/" },
      { name: "Hugging Face",  logo: "https://cdn.simpleicons.org/huggingface",   url: "https://huggingface.co/" },
      { name: "Oracle",        logo: "https://img.icons8.com/?size=96&id=39913&format=png",        url: "https://www.oracle.com/" },
    ],
  },
  {
    category: "Product & Development",
    items: [
      { name: "Next.js",       logo: "https://cdn.simpleicons.org/nextdotjs",     url: "https://nextjs.org/" },
      { name: "React",         logo: "https://cdn.simpleicons.org/react",          url: "https://react.dev/" },
      { name: "Flask",         logo: "https://cdn.simpleicons.org/flask",          url: "https://flask.palletsprojects.com/" },
      { name: "Node.js",       logo: "https://cdn.simpleicons.org/nodedotjs",      url: "https://nodejs.org/" },
      { name: "Figma",         logo: "https://cdn.simpleicons.org/figma",          url: "https://www.figma.com/" },
      { name: "Supabase",      logo: "https://cdn.simpleicons.org/supabase",       url: "https://supabase.com/" },
    ],
  },
]

/* ---------- Sections (unchanged below this line) ---------- */
function Header({
  dict,
  lang,
  displayName,
  headerRole,
  avatarSrc,
  topTags,
  compact = false,
  smallName = false,
  cropCircularAvatar = false,
}: {
  dict: Dictionary
  lang: Locale
  displayName?: string
  headerRole?: string
  avatarSrc: string
  topTags?: string[]
  compact?: boolean
  smallName?: boolean
  cropCircularAvatar?: boolean
}) {
  return (
    <header
      className={cn(
        "flex w-full flex-col gap-3",
        compact && "mb-[-0.25rem] sm:mb-[-0.5rem]",
      )}
    >
      <div className={cn("flex items-center", !compact && "gap-2.5 sm:gap-3")}>
        <div
          className={cn(
            "group/avatar shrink-0 overflow-hidden rounded-[50%] [view-transition-name:none]",
            "[@media(hover:hover)]:hover:rounded-[16%] motion-safe:[@media(hover:hover)]:hover:scale-105",
            "motion-safe:transition-[border-radius,transform] motion-safe:duration-300 motion-safe:ease-out",
            compact ? "size-14 sm:size-[72px]" : "size-[72px]",
          )}
        >
          <Image
            src={avatarSrc}
            alt=""
            width={80}
            height={80}
            priority
            className={cn(
              "size-full object-cover",
              cropCircularAvatar && "[@media(hover:hover)]:group-hover/avatar:scale-[1.32] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out",
            )}
          />
        </div>
        {compact && <h1 className="sr-only">{dict.header.name}</h1>}
        {!compact && (
          <div className="flex min-w-0 flex-col items-start gap-0">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <h1
                aria-label={displayName ? dict.header.name : undefined}
                className={cn(nameTypography, smallName && "text-base sm:text-xl", lang === "ar" && "font-thmanyah")}
              >
                {displayName ?? dict.header.name}
              </h1>
              <TooltipProvider delayDuration={100}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1 rounded-full border-transparent bg-[#165dfb] px-1.5 py-[2px] text-[9px] font-medium text-white shadow-sm hover:bg-[#165dfb]"
                    >
                      <BadgeCheck className="h-2.5 w-2.5 text-white" />
                      <span>{dict.header.verified}</span>
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent side="top" align="center" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={cn("text-xs", lang === "ar" && "font-arabic")}>
                    <p>{dict.header.verifiedTooltip}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-sm font-medium leading-tight text-muted-foreground sm:text-base">{headerRole ?? dict.header.role}</p>
            <span className="text-xs leading-snug text-muted-foreground sm:text-sm">{dict.header.location}</span>
          </div>
        )}
      </div>
      {!compact && <TechBadges tags={topTags ?? dict.topTechStack} />}
    </header>
  )
}

function Description({
  dict,
  lang,
  topTags,
  description,
  activeView = "summary",
  setActiveView,
  interactive = false,
  showProfileLinks = false,
}: {
  dict: Dictionary
  lang?: Locale
  topTags?: string[]
  description?: string[]
  activeView?: DescriptionView
  setActiveView?: (view: DescriptionView) => void
  interactive?: boolean
  showProfileLinks?: boolean
}) {
  const companyProfiles = [
    ...dict.experiences,
    {
      role: "Founder",
      company: "Atmet",
      logo: "/Atmet.png",
      period: "Now",
      companySummary: lang === "ar" ? "عقل ذكاء اصطناعي تجريبي قيد التطوير." : "An experimental AI brain in development.",
      description: lang === "ar" ? "عقل ذكاء اصطناعي تجريبي قيد التطوير." : "An experimental AI brain in development.",
    },
  ]
  const companyByName = new Map(companyProfiles.map((company) => [company.company.toLowerCase(), company]))
  const emphasisClassName = interactive ? "font-medium text-foreground no-underline" : undefined

  const renderParagraph = (paragraph: string) => {
    const parts = paragraph.split(/(\[icon:[^\]]+\]|\[company:[^\]]+\]|\[tech-stack:[^\]]+\]|\[copy:[^\]]+\]|\[social:[^\]]+\]|<u>.*?<\/u>)/g).filter(Boolean)
    return parts.map((part, index) => {
      const iconMatch = part.match(/^\[icon:([^\]]+)\]$/)
      if (iconMatch) {
        const iconName = iconMatch[1]
        const iconMap = {
          startup: Rocket,
          freelancer: Users,
          business: Building2,
          entrepreneur: BriefcaseBusiness,
        } as const
        const Icon = iconMap[iconName as keyof typeof iconMap]

        return Icon ? <Icon key={`${iconName}-${index}`} className="mx-1 inline h-4 w-4 align-[-2px]" /> : null
      }

      const companyMatch = part.match(/^\[company:([^\]]+)\]$/)
      if (companyMatch && interactive) {
        const company = companyByName.get(companyMatch[1].toLowerCase())
        return company ? (
          <CompanyHoverLink key={`company-${company.company}-${index}`} experience={company} lang={lang ?? "en"} />
        ) : null
      }

      const techStackMatch = part.match(/^\[tech-stack:([^\]]+)\]$/)
      if (techStackMatch && interactive && setActiveView) {
        return (
          <button
            key={`tech-stack-${index}`}
            id="show-tech-stack"
            type="button"
            onClick={() => setActiveView("tech-stack")}
            className="inline-flex items-center gap-1 rounded-sm font-medium text-foreground no-underline transition-colors hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Link2 className="h-3.5 w-3.5" />
            {techStackMatch[1]}
          </button>
        )
      }

      const copyMatch = part.match(/^\[copy:([^\]]+)\]$/)
      if (copyMatch && interactive) {
        return (
          <InlineCopyButton
            key={`copy-${index}`}
            content={copyMatch[1]}
            label={lang === "ar" ? "نسخ البريد الإلكتروني" : "Copy email"}
          />
        )
      }

      const socialMatch = part.match(/^\[social:([^\]]+)\]$/)
      if (socialMatch && interactive) {
        const label = socialMatch[1]
        const socialLink = dict.socialLinks.find(
          (link) => link.label.toLowerCase() === label.toLowerCase() || (label === "LinkedIn" && link.label === "لينكد إن"),
        )

        return socialLink?.href ? (
          <a
            key={`social-${label}-${index}`}
            href={socialLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "transition-colors hover:text-primary",
              interactive ? "font-medium text-foreground no-underline" : "font-normal text-foreground underline underline-offset-4",
            )}
          >
            {label}
          </a>
        ) : (
          <span key={`social-fallback-${label}-${index}`} className={emphasisClassName}>
            {label}
          </span>
        )
      }

      if (!interactive) {
        const plainToken = part.match(/^\[(company|tech-stack|social|copy):([^\]]+)\]$/)
        if (plainToken) {
          if (plainToken[1] === "copy") return null
          const label = plainToken[1] === "company" ? companyByName.get(plainToken[2].toLowerCase())?.company ?? plainToken[2] : plainToken[2]
          return <span key={`plain-${index}`}>{label}</span>
        }
      }

      const underlineMatch = part.match(/^<u>(.*?)<\/u>$/)
      if (underlineMatch) {
        return interactive ? (
          <span
            key={`u-${index}`}
            className={cn(emphasisClassName, lang === "ar" && underlineMatch[1] === "أنس" && "font-thmanyah")}
          >
            {underlineMatch[1]}
          </span>
        ) : (
          <u key={`u-${index}`}>{underlineMatch[1]}</u>
        )
      }

      return (
        <span key={`t-${index}`} className={interactive ? "text-muted-foreground" : undefined}>
          {part}
        </span>
      )
    })
  }

  if (interactive && activeView === "tech-stack" && setActiveView) {
    return (
      <div id="tech-stack" tabIndex={-1} className="flex flex-col gap-4 focus:outline-none">
        <button
          type="button"
          onClick={() => setActiveView("summary")}
          className="w-fit rounded-sm text-sm font-medium text-foreground no-underline transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {lang === "ar" ? "العودة للنبذة" : "Back to summary"}
        </button>
        <TechBadges tags={topTags ?? dict.topTechStack} />
        <CoreTechStack coreStack={coreStack} dict={dict} lang={lang ?? "en"} hideTitle />
      </div>
    )
  }

  if (interactive && activeView === "articles" && setActiveView) {
    return (
      <div
        className="flex flex-col gap-4"
      >
        <Articles articles={dict.articles} lang={lang ?? "en"} dict={dict} primaryHeading />
        <Button
          type="button"
          variant="default"
          onClick={() => setActiveView("summary")}
          className="mt-2 inline-flex h-[32px] w-fit items-center justify-center rounded-[99px] bg-primary px-3 py-1 text-[13px] font-medium leading-5 text-primary-foreground hover:bg-primary/90"
        >
          {lang === "ar" ? "العودة للرئيسية" : "Back to home"}
        </Button>
      </div>
    )
  }

  return (
    <div
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-4 sm:gap-5">
        {(description ?? dict.description).map((paragraph, index) => (
          <p key={index} className={cn("text-pretty text-sm leading-relaxed", interactive ? "text-muted-foreground" : "text-foreground")}>
            {renderParagraph(paragraph)}
          </p>
        ))}
      </div>
      {showProfileLinks && <BuildProfileLinks />}
    </div>
  )
}

function CompanyHoverLink({
  experience,
  lang,
}: {
  experience: Dictionary["experiences"][number]
  lang: Locale
}) {
  return (
    <CompanyHoverCard experience={experience} lang={lang}>
      <button
        type="button"
        className="group inline-flex items-center gap-1 rounded-sm px-1 py-0.5 align-middle transition-colors hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={experience.logo}
          alt=""
          width={14}
          height={14}
          className="inline-block rounded-sm object-contain"
          unoptimized={experience.logo.startsWith("http")}
        />
        <span className="text-sm font-medium text-foreground">{experience.company}</span>
      </button>
    </CompanyHoverCard>
  )
}

function CompanyHoverCard({
  experience,
  lang,
  children,
}: {
  experience: Dictionary["experiences"][number]
  lang: Locale
  children: React.ReactElement
}) {
  const companySummary = (experience as { companySummary?: string }).companySummary ?? experience.description
  const isArabic = lang === "ar"
  const { ref: fontSourceRef, style: fontVars, capture: captureFontVars } = usePortalFontVars<HTMLSpanElement>()

  return (
    <HoverCard openDelay={40} closeDelay={120} onOpenChange={(open) => open && captureFontVars()}>
      <span ref={fontSourceRef} className="contents">
        <HoverCardTrigger asChild>{children}</HoverCardTrigger>
      </span>
      <HoverCardContent
        side="top"
        align="center"
        sideOffset={6}
        dir={isArabic ? "rtl" : "ltr"}
        lang={lang}
        style={fontVars}
        className={cn(
          "z-[9999] w-64 rounded-2xl border-0 bg-muted p-3 text-foreground shadow-none",
          isArabic ? "font-arabic text-right" : "font-sans text-left",
        )}
      >
        <div className="flex items-center gap-2">
          <Image
            src={experience.logo}
            alt=""
            width={24}
            height={24}
            className="size-6 shrink-0 rounded-full object-contain"
            unoptimized={experience.logo.startsWith("http")}
          />
          <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-foreground">{experience.company}</span>
          <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-muted-foreground">{experience.period}</span>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{companySummary}</p>
      </HoverCardContent>
    </HoverCard>
  )
}

function TechBadges({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tech) => (
        <span
          key={tech}
          className="rounded-md bg-muted px-2 py-0.5 text-xs text-foreground"
        >
          {tech}
        </span>
      ))}
    </div>
  )
}

function InlineCopyButton({ content, label }: { content: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch (error) {
      console.error("Failed to copy", error)
    }
  }

  const Icon = copied ? Check : Copy

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? (label === "Copy email" ? "Copied" : "تم النسخ") : label}
      className="mx-1 inline-flex h-4 w-4 items-center justify-center align-[-2px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  )
}

const buildProfileLinks = [
  { label: "LinkedIn", href: profileUrls.linkedin },
  { label: "GitHub", href: profileUrls.github },
  { label: "X", href: profileUrls.x },
]

function BuildProfileLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}>
      {buildProfileLinks.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className="inline-flex items-center gap-1 rounded-sm text-sm leading-relaxed text-foreground transition-colors hover:text-muted-foreground"
        >
          <span className="underline">{label}</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

const meetingHref = "https://cal.com/anashamed/30min?user=anashamed&overlayCalendar=true"

function CTAButtons({
  dict,
  lang,
  secondaryActionLabel,
  secondaryActionTargetId,
  secondaryActionIcon,
  directContactHref,
  onShowArticles,
}: {
  dict: Dictionary
  lang: Locale
  secondaryActionLabel?: string
  secondaryActionTargetId?: string
  secondaryActionIcon?: "book" | "eye"
  directContactHref?: string
  onShowArticles?: () => void
}) {
  const [showContacts, setShowContacts] = useState(false)
  const contactLabel = lang === "ar" ? "تواصل معي" : "Say hi"
  const contactLinks = dict.socialLinks.filter((link) => link.href?.startsWith("mailto") || link.href?.startsWith("tel"))
  const emailLink = contactLinks.find((link) => link.href?.startsWith("mailto"))
  const phoneLink = contactLinks.find((link) => link.href?.startsWith("tel"))
  const whatsappNumber = phoneLink?.href?.replace("tel:", "").replace(/\D/g, "") ?? ""
  const whatsappHref = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "#"
  const hasContactOptions = !directContactHref && Boolean(emailLink || phoneLink)
  const actionLabel = secondaryActionLabel ?? dict.nav.articles
  const ActionIcon = secondaryActionIcon === "eye" ? Eye : BookOpen
  const actionContent = <>{actionLabel}<ActionIcon className="size-3.5" aria-hidden="true" /></>

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-2",
        onShowArticles ? "pt-2 sm:pt-3" : "-mt-4 sm:-mt-5",
      )}
    >
      <div className="flex w-full flex-wrap items-center gap-2.5">
        {directContactHref ? (
          <Button
            asChild
            variant="default"
            className="inline-flex h-[32px] w-auto items-center justify-center gap-1.5 rounded-[99px] bg-primary px-3 py-1 text-[13px] font-medium leading-5 text-primary-foreground hover:bg-primary/90"
          >
            <a href={directContactHref}>
              <span className="text-[13px] font-medium leading-5 text-primary-foreground">{contactLabel}</span>
            </a>
          </Button>
        ) : hasContactOptions ? (
          <Button
            type="button"
            variant="default"
            onClick={() => setShowContacts((prev) => !prev)}
            aria-expanded={showContacts}
            aria-controls="contact-options"
            className="inline-flex h-[32px] w-auto items-center justify-center gap-1.5 rounded-[99px] bg-primary px-3 py-1 text-[13px] font-medium leading-5 text-primary-foreground hover:bg-primary/90"
          >
            <span className="text-[13px] font-medium leading-5 text-primary-foreground">{contactLabel}</span>
          </Button>
        ) : null}
        <Button
          asChild
          variant="secondary"
          className="h-8 rounded-full px-3 text-[13px]"
        >
          <a
            id={onShowArticles ? "show-articles" : undefined}
            href={onShowArticles ? `/${lang}/articles` : secondaryActionTargetId ?? "#articles"}
            onClick={onShowArticles && ((event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              onShowArticles()
            })}
          >
            {actionContent}
          </a>
        </Button>
      </div>
      {hasContactOptions && (
        <div
          id="contact-options"
          hidden={!showContacts}
          className={cn(
            "w-full flex-wrap items-center gap-2",
            showContacts && "flex",
          )}
        >
          {emailLink && (
            <Button
              asChild
              className="h-[32px] w-auto rounded-[99px] bg-[#165dfb] px-3 py-1 text-[13px] font-medium text-white hover:bg-[#165dfb]/90"
            >
              <a href={meetingHref} target="_blank" rel="noopener noreferrer" aria-label={lang === "ar" ? "احجز اجتماع" : "Book a Meeting"}>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "احجز اجتماع" : "Book a Meeting"}</span>
                </span>
              </a>
            </Button>
          )}
          {emailLink && (
            <Button
              asChild
              variant="outline"
              className="h-[32px] w-auto rounded-[99px] border-0 bg-black px-3 py-1 text-[13px] font-medium text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
            >
              <a href={emailLink.href} aria-label={lang === "ar" ? "إرسال بريد" : "Send Email"} className="text-white hover:text-white dark:text-black dark:hover:text-black">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "إرسال بريد" : "Send Email"}</span>
                </span>
              </a>
            </Button>
          )}
          {phoneLink && (
            <Button
              asChild
              variant="outline"
              className="h-8 rounded-full border-0 bg-[#25D366] px-3 text-[13px] text-black hover:bg-[#25D366]/90 hover:text-black"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === "ar" ? "واتساب" : "WhatsApp"}
              >
                <span className="inline-flex items-center gap-1.5">
                  <SiWhatsapp className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "واتساب" : "WhatsApp"}</span>
                </span>
              </a>
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

function Experience({
  experiences,
  dict,
  lang,
}: {
  experiences: Dictionary["experiences"]
  dict: Dictionary
  lang: Locale
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className={cn("text-sm text-muted-foreground", lang === "en" && "uppercase")}>{dict.sections.experience}</h2>
      <ul className="divide-y divide-border">
        {experiences.map((experience) => (
          <li key={experience.role + experience.company} className="py-2">
            <Collapsible>
              <div className="flex flex-wrap items-start justify-between gap-x-3">
                <div className="flex min-w-0 flex-wrap items-center gap-x-1">
                  <CollapsibleTrigger asChild>
                    <button type="button" className="group inline-flex min-h-8 items-center gap-1 rounded-sm text-start text-sm font-medium hover:bg-muted">
                      <span>{experience.role}</span>
                      <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground motion-safe:transition-transform group-data-[state=open]:rotate-180" />
                    </button>
                  </CollapsibleTrigger>
                  <span className="text-xs text-muted-foreground">{lang === "ar" ? "في" : "at"}</span>
                  <CompanyHoverLink experience={experience} lang={lang} />
                </div>
                <span className="text-xs leading-8 text-muted-foreground tabular-nums">{experience.period}</span>
              </div>
              <CollapsibleContent>
                <p className="pb-2 pt-1 text-pretty text-sm leading-relaxed text-muted-foreground">{experience.description}</p>
              </CollapsibleContent>
            </Collapsible>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Education({
  education,
  dict,
  lang,
}: {
  education: Dictionary["education"]
  dict: Dictionary
  lang: Locale
}) {
  return (
    <div
      className="flex flex-col gap-6"
    >
      <h2 className={`text-sm text-muted-foreground ${lang === "ar" ? "" : "uppercase"}`}>{dict.sections.education}</h2>
      <div className="flex flex-col gap-6">
        {education.map((edu) => (
          <div key={edu.institution} className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-foreground">{edu.institution}</span>
              <span className="text-sm text-muted-foreground">{edu.period}</span>
            </div>
            <p className="text-sm font-medium text-foreground/80">{edu.degree}</p>
            <p className="text-sm text-muted-foreground">{edu.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ------------------- Redesigned Tech Stack -------------------
   - Stack categories in one horizontal line
   - Minimal rows: logo (transparent SVG) + name only
   - No boxes/badges around items
   - Light stroke line between parts
   - On small screens, keeps one-line layout via horizontal scroll
-------------------------------------------------------------- */
/* ------------------- Redesigned Tech Stack (FIXED RTL dividers + min width) ------------------- */
/* ------------------- Redesigned Tech Stack (Hover black bg for text) ------------------- */
const techLogoIcons: Record<string, { Icon: SimpleIconComponent; color: "default" | "currentColor" }> = {
  Docker: { Icon: SiDocker, color: "default" },
  FastAPI: { Icon: SiFastapi, color: "default" },
  Figma: { Icon: SiFigma, color: "default" },
  Flask: { Icon: SiFlask, color: "currentColor" },
  GitHub: { Icon: SiGithub, color: "currentColor" },
  GitLab: { Icon: SiGitlab, color: "default" },
  "Hugging Face": { Icon: SiHuggingface, color: "default" },
  LangChain: { Icon: SiLangchain, color: "default" },
  "Next.js": { Icon: SiNextdotjs, color: "currentColor" },
  "Node.js": { Icon: SiNodedotjs, color: "default" },
  PostgreSQL: { Icon: SiPostgresql, color: "default" },
  PyTorch: { Icon: SiPytorch, color: "default" },
  Python: { Icon: SiPython, color: "default" },
  React: { Icon: SiReact, color: "default" },
  Supabase: { Icon: SiSupabase, color: "default" },
  Tailwind: { Icon: SiTailwindcss, color: "default" },
  TypeScript: { Icon: SiTypescript, color: "default" },
  Vercel: { Icon: SiVercel, color: "currentColor" },
}

function TechLogo({ item, size = 14, className }: { item: CoreStackCategory["items"][number]; size?: number; className?: string }) {
  const icon = techLogoIcons[item.name]

  if (icon) {
    const { Icon, color } = icon

    return (
      <span className={cn("inline-flex items-center justify-center", color === "currentColor" && "text-foreground", className)}>
        <Icon color={color === "default" ? "default" : "currentColor"} size={size} aria-hidden="true" />
      </span>
    )
  }

  return (
    <Image
      src={item.logo}
      alt=""
      width={size}
      height={size}
      className={cn("object-contain", className)}
      unoptimized
    />
  )
}

function CoreTechStack({
  coreStack,
  dict,
  lang,
  hideTitle = false,
  compactCard = false,
}: {
  coreStack: CoreStackCategory[]
  dict: Dictionary
  lang: Locale
  hideTitle?: boolean
  compactCard?: boolean
}) {
  if (compactCard) {
    const stackItems = coreStack.flatMap((category) => category.items)
    const midpoint = Math.ceil(stackItems.length / 2)
    const stackRows = [stackItems.slice(0, midpoint), stackItems.slice(midpoint)]

    return (
      <section
        className="-mt-5 sm:-mt-9"
      >
        <div className="relative flex min-h-[72px] flex-col justify-center gap-1.5 overflow-hidden rounded-lg bg-muted py-2" dir="ltr">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2 bg-gradient-to-r from-muted to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-2 bg-gradient-to-l from-muted to-transparent" />
          {stackRows.map((row, rowIndex) => {
            const isFirstRow = rowIndex === 0

            return (
              <div
                key={`tech-stack-row-${rowIndex}`}
                className={cn(
                  "overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                  isFirstRow ? "px-2" : "px-4",
                )}
              >
                <div className={cn("mx-auto flex w-max items-center", isFirstRow ? "min-w-full justify-between gap-1" : "gap-1.5")}>
                  {row.map((it) => (
                    <a
                      key={`${it.name}-${it.url}`}
                      href={it.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full bg-background/75 py-0.5 ps-0.5 pe-3 text-[11px] font-medium leading-none text-foreground transition duration-200 hover:bg-background hover:text-foreground"
                      title={it.name}
                      aria-label={it.name}
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border/50 bg-muted">
                        <TechLogo item={it} size={14} className="h-3.5 w-3.5" />
                      </span>
                      <span>{it.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    )
  }

  return (
    <section
      className="flex flex-col gap-4"
    >
      {!hideTitle && (
        <div className="flex items-center justify-between">
          <h2 className={`text-sm text-muted-foreground ${lang === "ar" ? "" : "uppercase"}`}>
            {dict.sections.tech_stack}
          </h2>
        </div>
      )}

      <div className="w-full">
        <div className="grid w-full grid-cols-2 items-start gap-4 sm:grid-cols-4">
          {coreStack.map((cat) => (
            <div
              key={cat.category}
              className="h-full min-w-0 px-2 py-1"
            >
              <div className="mb-2">
                <span className="text-[10px] tracking-wide text-muted-foreground uppercase sm:text-[11px]">
                  {cat.category}
                </span>
              </div>

              <ul className="space-y-1.5">
                {cat.items.map((it) => (
                  <li key={it.name} className="leading-none">
                    <a
                      href={it.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-6 items-center gap-1.5 text-xs text-foreground/90"
                      title={it.name}
                    >
                      <TechLogo item={it} size={16} className="size-4 shrink-0" />
                      <span
                        className="min-w-0 break-words group-hover:underline group-focus-visible:underline"
                      >
                        {it.name}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ImpactHighlights({
  cards,
  lang,
}: {
  cards: ImpactCard[]
  lang: Locale
}) {
  return (
    <section
      className="-mt-5 flex flex-col gap-3 sm:-mt-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3">
        {cards.map((card) => {
          const hasLongMetric = card.metric.length > 8

          return (
            <div
              key={card.title}
              className="flex h-full min-h-[130px] flex-col justify-center gap-2 rounded-lg bg-muted p-4 text-start"
            >
              <span
                className={cn(
                  "block font-semibold leading-none text-foreground tabular-nums",
                  hasLongMetric ? "text-xl sm:text-[24px]" : "text-2xl sm:text-[28px]",
                )}
              >
                {card.metric}
              </span>
              <h2 className={cn("text-sm font-semibold leading-snug text-foreground sm:text-[15px]", lang === "ar" && "font-thmanyah")}>
                {card.title}
              </h2>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function BuildShowcaseCard({
  card,
  lang,
}: {
  card: ShowcaseCard
  lang: Locale
}) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const readMoreLabel = lang === "ar" ? "اقرأ المزيد" : "Read more"
  const readLessLabel = lang === "ar" ? "عرض أقل" : "Read less"

  return (
    <section>
      <Collapsible open={detailsOpen} onOpenChange={setDetailsOpen} className="overflow-hidden rounded-lg bg-muted">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex min-w-0 flex-col gap-5 p-5 sm:gap-6 sm:p-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge
                  variant="secondary"
                  className="rounded-full border-0 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-none"
                >
                  {card.tag}
                </Badge>
                <Badge className="rounded-full border-0 bg-[#1063ff] px-2.5 py-1 text-[11px] font-medium text-white shadow-none hover:bg-[#1063ff]">
                  {card.highlightTag}
                </Badge>
              </div>
              <h2 className={cn("text-balance text-lg font-semibold tracking-tight text-foreground sm:text-2xl", lang === "ar" && "font-thmanyah")}>
                {card.title}
              </h2>
              <p className="text-pretty text-sm leading-relaxed text-foreground">{card.description}</p>
            </div>
            <div className="space-y-3 pt-3 sm:pt-4">
              <h3 className={cn("text-sm font-semibold leading-snug", lang === "ar" && "font-thmanyah")}>
                {card.benefitsTitle}
              </h3>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-3">
                {card.benefits.map((benefit) => {
                  const Icon = showcaseBenefitIcons[benefit.icon]
                  return (
                    <li key={benefit.icon} className="flex min-w-0 items-start gap-1.5 text-xs leading-snug text-foreground">
                      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <span>{benefit.title}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-2.5">
              <Button asChild className="h-8 gap-1.5 rounded-full px-3 py-1 text-[13px] [&_svg]:size-3.5">
                <a href={`mailto:${SITE_EMAIL}`}>
                  <Mail aria-hidden="true" />
                  {card.ctaLabel}
                </a>
              </Button>
              <CollapsibleTrigger asChild>
                <Button type="button" variant="outline" className="group h-8 gap-1.5 rounded-full px-3 py-1 text-[13px] [&_svg]:size-3.5">
                  {detailsOpen ? readLessLabel : readMoreLabel}
                  <ChevronDown className="motion-safe:transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
                </Button>
              </CollapsibleTrigger>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden border-t border-background/60 md:aspect-auto md:min-h-[320px] md:border-s md:border-t-0">
            <Image
              src={card.imageSrc}
              alt={card.imageAlt}
              fill
              className="object-cover object-center"
              sizes="(min-width: 888px) 323px, (min-width: 768px) 40vw, 100vw"
            />
          </div>
        </div>
        <CollapsibleContent className={programDetailsStyles.content}>
          <BuildProgramDetails lang={lang} />
        </CollapsibleContent>
      </Collapsible>
    </section>
  )
}

function TestimonialCtaSection({
  testimonialCta,
  lang,
  children,
}: {
  testimonialCta: TestimonialCtaCard
  lang: Locale
  children?: React.ReactNode
}) {
  return (
    <section>
      <div className="space-y-10 text-center sm:space-y-12">
        <div className="overflow-hidden rounded-lg bg-[#1063ff] text-center text-white">
          <div className="flex flex-col items-center gap-6 p-5 sm:p-7">
            <div>
              <Badge
                variant="secondary"
                className="mx-auto w-fit rounded-full border-0 bg-black/15 px-2.5 py-1 text-[11px] font-normal text-white shadow-none"
              >
                {testimonialCta.quoteTag}
              </Badge>
              <p className={cn("mt-4 max-w-2xl text-pretty text-xl font-normal leading-relaxed sm:text-2xl", lang === "ar" && "font-thmanyah")}>
                “{testimonialCta.quote}”
              </p>
              <div className="mt-8 flex items-center justify-center gap-3 sm:mt-10">
                <Image
                  src={testimonialCta.avatarSrc}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover ring-1 ring-white/25"
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">{testimonialCta.author}</p>
                  <p className="text-sm text-white">{testimonialCta.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {children}

        <div className="flex min-h-[220px] w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-muted p-7 text-center sm:min-h-[260px] sm:p-10">
          <div className="relative z-10 flex flex-col items-center gap-4">
            <h2 className={cn("text-balance text-xl font-normal leading-relaxed tracking-tight text-foreground sm:text-2xl", lang === "ar" && "font-thmanyah")}>
              {testimonialCta.ctaTitle}
            </h2>
            <div className="flex flex-row flex-wrap justify-center gap-3">
              <Button asChild className="h-[32px] rounded-[99px] px-3 py-1 text-[13px] font-medium">
                <a href={testimonialCta.primaryHref}>{testimonialCta.primaryLabel}</a>
              </Button>
              <Button asChild variant="outline" className="h-8 rounded-full px-3 text-[13px]">
                <a href={testimonialCta.secondaryHref}>
                  {testimonialCta.secondaryLabel}
                </a>
              </Button>
            </div>
            <BuildProfileLinks className="justify-center" />
          </div>
        </div>
      </div>
    </section>
  )
}



function Achievements({
  achievements,
  dict,
  lang,
}: {
  achievements: Dictionary["achievements"]
  dict: Dictionary
  lang: Locale
}) {
  return (
    <div
      className="flex flex-col gap-6"
    >
      <h2 className={`text-sm text-muted-foreground ${lang === "ar" ? "" : "uppercase"}`}>{dict.sections.achievements}</h2>
      <div className="flex flex-col gap-6">
        {achievements.map((achievement) => (
          <div key={achievement.title} className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-foreground">{achievement.title}</span>
              <span className="text-sm text-muted-foreground">{achievement.period}</span>
            </div>
            <p className="text-sm font-medium text-foreground/80">{achievement.issuer}</p>
            <p className="text-sm text-muted-foreground">{achievement.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Certifications({
  certifications,
  dict,
  lang,
}: {
  certifications: Dictionary["certifications"]
  dict: Dictionary
  lang: Locale
}) {
  return (
    <div
      className="flex flex-col gap-6"
    >
      <h2 className={`text-sm text-muted-foreground ${lang === "ar" ? "" : "uppercase"}`}>{dict.sections.certifications}</h2>
      <div className="flex flex-col gap-6">
        {certifications.map((cert) => (
          <div key={cert.title} className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-foreground">{cert.title}</span>
              <span className="text-sm text-muted-foreground">{cert.period}</span>
            </div>
            <p className="text-sm font-medium text-foreground/80">{cert.issuer}</p>
            <p className="text-sm text-muted-foreground">{cert.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Projects({
  projects,
  dict,
  lang,
}: {
  projects: Dictionary["projects"]
  dict: Dictionary
  lang: Locale
}) {
  return (
    <div
      className="flex flex-col gap-6"
    >
      <h2 className={`text-sm text-muted-foreground ${lang === "ar" ? "" : "uppercase"}`}>{dict.sections.projects}</h2>
      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <div key={project.title} className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-medium text-foreground">{project.title}</h3>
                <span className="text-xs text-muted-foreground">{project.period}</span>
              </div>
              <div className="flex gap-2">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{project.description}</p>
            {!!project.tech?.length && (
              <div className="flex flex-wrap gap-1">
                {project.tech.map((tech) => (
                  <span key={tech} className="cursor-default rounded-md border bg-secondary px-2 py-0.5 text-xs text-secondary-foreground transition-all duration-200 hover:scale-105 hover:bg-secondary/80">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function Articles({
  articles,
  lang,
  dict,
  primaryHeading = false,
}: {
  articles: Dictionary["articles"]
  lang: Locale
  dict: Dictionary
  primaryHeading?: boolean
}) {
  const enabledArticles = articles.filter((article) => article.enabled)
  const Heading = primaryHeading ? "h1" : "h2"
  const [navigatingArticleId, setNavigatingArticleId] = useState<number | null>(null)

  return (
    <section id="articles" tabIndex={-1} className="flex scroll-mt-24 flex-col gap-3 focus:outline-none">
      <Heading className={cn("text-lg font-semibold tracking-tight text-foreground sm:text-xl", lang === "ar" && "font-thmanyah")}>
        {dict.sections.articles}
      </Heading>
      <div className="flex flex-col divide-y divide-border">
        {enabledArticles.map((article) => {
          const isNavigating = navigatingArticleId === article.id

          return (
            <Link
              key={article.id}
              href={`/${lang}/articles/${article.id}`}
              onClick={(event) => {
                if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                  setNavigatingArticleId(article.id)
                }
              }}
              aria-busy={isNavigating}
              className="group flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-sm px-1.5 py-2.5 text-sm transition-colors hover:bg-muted"
            >
              <span className="min-w-0 flex-1 basis-48 text-pretty font-medium text-foreground">
                {article.topic}
              </span>
              <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground tabular-nums">
                {isNavigating ? <LoaderCircle className="size-3.5 motion-safe:animate-spin" aria-hidden="true" /> : null}
                {article.date}
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

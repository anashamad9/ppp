import { CircleCheck, GitBranch, Layers3, Timer, type LucideIcon } from "lucide-react"
import type { Locale } from "@/i18n-config"
import { cn } from "@/lib/utils"
import { BrainGlobe, PhaseIllustration } from "./program-illustrations"

type TextDetail = {
  title: string
  description: string
}

type DetailItem = TextDetail & {
  icon: LucideIcon
}

type Phase = TextDetail & {
  period: string
  visual: "learn" | "operate" | "enhance"
}

const details = {
  en: {
    brainTitle: "One AI Brain for your whole team",
    brainDescription: "We’ll bring together the knowledge your team already has and the tools you use every day. Your agents can work from that shared context, and the Brain can grow with every result your team reviews.",
    brainLabel: "Your AI Brain",
    inputsTitle: "What it knows",
    outputsTitle: "What it supports",
    inputs: [
      { title: "Company knowledge", description: "Documents, rules, decisions" },
      { title: "Business data", description: "Feedback, reports, metrics" },
      { title: "Connected tools", description: "Apps, access, permissions" },
    ],
    outputs: [
      { title: "Daily operations", description: "Tasks, follow-ups, reports" },
      { title: "Product work", description: "Research, prototypes, releases" },
      { title: "Shared learning", description: "Reviewed results and new context" },
    ],
    programTitle: "60 days, three steps",
    phases: [
      { period: "Days 1–20", title: "Learn", description: "We’ll use your team’s past work to teach agents how you make decisions.", visual: "learn" },
      { period: "Days 21–40", title: "Operate", description: "We’ll connect your tools and choose which tasks agents can run on their own.", visual: "operate" },
      { period: "Days 41–60", title: "Enhance", description: "Your team will review results and learn to fine-tune each workflow.", visual: "enhance" },
    ],
    outcomesTitle: "After 60 days, your team can",
    outcomes: [
      { title: "Prototype faster", description: "Go from a product idea to something you can test, with agents that already know your business.", icon: Timer },
      { title: "Explore more options", description: "Research several directions and try different approaches before deciding what to build or change.", icon: GitBranch },
      { title: "Build on shared knowledge", description: "Keep past decisions, reviewed work and customer feedback available for the next project.", icon: Layers3 },
      { title: "Keep the quality consistent", description: "Have your agents follow your own rules, standards and brand across the work they produce.", icon: CircleCheck },
    ],
  },
  ar: {
    brainTitle: "عقل ذكاء اصطناعي واحد لكل فريقك",
    brainDescription: "نجمع المعرفة اللي عند فريقك مع الأدوات اللي تستخدمونها كل يوم. الوكلاء يشتغلون من نفس السياق، ومع كل نتيجة يراجعها الفريق نقدر نضيف معرفة جديدة للعقل.",
    brainLabel: "عقلك الذكي",
    inputsTitle: "المعرفة اللي يعتمد عليها",
    outputsTitle: "الشغل اللي يدعمك فيه",
    inputs: [
      { title: "معرفة الشركة", description: "المستندات والقواعد والقرارات" },
      { title: "بيانات العمل", description: "الملاحظات والتقارير والمؤشرات" },
      { title: "أدواتك", description: "التطبيقات والصلاحيات" },
    ],
    outputs: [
      { title: "العمليات اليومية", description: "المهام والمتابعات والتقارير" },
      { title: "تطوير المنتج", description: "الأبحاث والنماذج والإصدارات" },
      { title: "التعلّم المشترك", description: "النتائج المراجعة والمعرفة الجديدة" },
    ],
    programTitle: "60 يوماً، ثلاث خطوات",
    phases: [
      { period: "من اليوم 1 إلى 20", title: "التعلّم", description: "نعلّم الوكلاء كيف يتخذ فريقك قراراته من خلال أمثلة من شغلكم السابق.", visual: "learn" },
      { period: "من اليوم 21 إلى 40", title: "التشغيل", description: "نربط أدواتك ونختار معاً المهام اللي يقدر الوكلاء ينفّذوها بأنفسهم.", visual: "operate" },
      { period: "من اليوم 41 إلى 60", title: "التحسين", description: "يراجع فريقك النتائج ويتعلّم كيف يطوّر كل خطوة في سير العمل.", visual: "enhance" },
    ],
    outcomesTitle: "ما يمكن لفريقك فعله بعد 60 يوماً",
    outcomes: [
      { title: "بناء نماذج أولية أسرع", description: "حوّل فكرة المنتج إلى شيء تقدر تختبره مع وكلاء يعرفون طبيعة شغلك من البداية.", icon: Timer },
      { title: "تجربة خيارات أكثر", description: "ابحث في عدة اتجاهات وجرّب حلولاً مختلفة قبل ما تقرر شو تبني أو تغيّر.", icon: GitBranch },
      { title: "البناء على اللي تعلّمته", description: "خلّي قراراتكم السابقة والنتائج وملاحظات العملاء متاحة لكل مشروع جديد.", icon: Layers3 },
      { title: "الحفاظ على جودة متّسقة", description: "خلّي الوكلاء يلتزموا بقواعد فريقك ومعايير الجودة وهوية شركتك في شغلهم.", icon: CircleCheck },
    ],
  },
} satisfies Record<Locale, {
  brainTitle: string
  brainDescription: string
  brainLabel: string
  inputsTitle: string
  outputsTitle: string
  inputs: TextDetail[]
  outputs: TextDetail[]
  programTitle: string
  phases: Phase[]
  outcomesTitle: string
  outcomes: DetailItem[]
}>

function BrainNodes({ title, items, side }: { title: string; items: TextDetail[]; side: "input" | "output" }) {
  return (
    <div className="min-w-0 sm:self-stretch">
      <h4 className="mb-3 text-xs font-medium text-muted-foreground sm:sr-only">{title}</h4>
      <ul className="grid gap-4 border-s border-foreground/15 ps-3 sm:h-full sm:grid-rows-3 sm:gap-0 sm:border-s-0 sm:ps-0">
        {items.map(({ title, description }) => (
          <li key={title} className={cn("flex flex-col justify-center", side === "input" && "sm:text-end")}>
            <p className="text-sm font-medium leading-snug text-foreground">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function BuildProgramDetails({ lang }: { lang: Locale }) {
  const copy = details[lang]
  const headingClass = cn("text-xl font-semibold leading-snug tracking-tight sm:text-2xl", lang === "ar" && "font-thmanyah")
  const itemHeadingClass = cn("text-base font-semibold leading-snug sm:text-[17px]", lang === "ar" && "font-thmanyah")

  return (
    <div className="space-y-10 border-t border-foreground/10 p-5 sm:space-y-12 sm:p-7">
      <section className="space-y-5">
        <h3 className={headingClass}>{copy.outcomesTitle}</h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {copy.outcomes.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex flex-col gap-3 rounded-lg border border-foreground/10 bg-background/80 p-5">
              <Icon className="size-6 text-foreground" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-1.5">
                <h4 className={itemHeadingClass}>{title}</h4>
                <p className="text-sm leading-relaxed text-foreground/70">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-5">
        <div className="space-y-3">
          <h3 className={headingClass}>{copy.brainTitle}</h3>
          <p className="max-w-2xl text-sm leading-relaxed text-foreground/75">{copy.brainDescription}</p>
        </div>
        <div className="grid items-center gap-4 rounded-lg border border-foreground/10 bg-background/70 p-5 sm:grid-cols-[1fr_42%_1fr] sm:gap-2 sm:pb-14 sm:pt-6">
          <BrainNodes title={copy.inputsTitle} items={copy.inputs} side="input" />
          <div className="relative flex flex-col items-center">
            <BrainGlobe />
            <span className="text-center text-sm font-semibold sm:absolute sm:top-full sm:mt-1">{copy.brainLabel}</span>
          </div>
          <BrainNodes title={copy.outputsTitle} items={copy.outputs} side="output" />
        </div>
      </section>

      <section className="space-y-5">
        <h3 className={headingClass}>{copy.programTitle}</h3>
        <ol className="grid rounded-lg bg-background md:grid-cols-3">
          {copy.phases.map(({ period, title, description, visual }) => (
            <li
              key={visual}
              className="grid grid-cols-[32%_1fr] content-start gap-4 border-t border-foreground/10 p-4 first:border-0 md:grid-cols-1 md:gap-3 md:border-s md:border-t-0 md:p-5"
            >
              <PhaseIllustration visual={visual} />
              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <h4 className={itemHeadingClass}>{title}</h4>
                  <span className="text-xs text-muted-foreground">{period}</span>
                </div>
                <p className="text-pretty text-[13px] leading-relaxed text-foreground/70">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

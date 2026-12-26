import type { Metadata } from "next"
import { notFound } from "next/navigation"
import gallery from "@/harness/gallery.json"
import projects from "@/harness/projects.json"
import { JsonLd } from "@/components/json-ld"
import { isLocale, type Locale } from "@/i18n-config"
import { getDictionary } from "@/lib/dictionaries"
import { pageMetadata, personId, personSchema, websiteSchema } from "@/lib/seo"
import { BUILD_PERSON_NAME_AR, BUILD_SITE_URL, BUILD_URLS, PERSON_NAME_AR, PERSON_NAME_EN, SITE_EMAIL } from "@/lib/site"
import NameIntro from "../name-intro"
import PortfolioClient, { type ShowcaseCard } from "../portfolio-client"

const buildCopy = {
  en: {
    title: "AI & Software Development in Jordan | Anas Hamad",
    description: "Anas Hamad builds AI assistants, web apps, and automation for startups and businesses. AI and software development services based in Amman, Jordan.",
    image: "/English%20Anas%20Hamad.png",
  },
  ar: {
    title: "تطوير برمجيات وحلول ذكاء اصطناعي في الأردن | أنس حمد",
    description: "يطوّر أنس حمد تطبيقات الويب ومساعدي الذكاء الاصطناعي وحلول الأتمتة للشركات وروّاد الأعمال من عمّان، الأردن.",
    image: "/Arabic%20Anas%20Hamad.png",
  },
} satisfies Record<Locale, { title: string; description: string; image: string }>

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const copy = buildCopy[lang]
  return {
    ...pageMetadata({
      lang,
      title: copy.title,
      description: copy.description,
      url: BUILD_URLS[lang],
      languages: { ...BUILD_URLS, "x-default": BUILD_URLS.ar },
      image: { url: BUILD_SITE_URL + copy.image, width: 783, height: 411, alt: lang === "ar" ? PERSON_NAME_AR : PERSON_NAME_EN },
    }),
    icons: { icon: "/images/build-favicon.png", apple: "/images/build-favicon.png" },
  }
}

export default async function BuildPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const displayName = lang === "ar" ? BUILD_PERSON_NAME_AR : dict.header.name
  const role = lang === "ar" ? "مهندس ذكاء اصطناعي ومنتجات تقنية" : "AI and Product Engineer"
  const topTags =
    lang === "ar"
      ? [
          "تطوير المواقع",
          "وكلاء ذكاء اصطناعي",
          "تصميم المنتجات",
          "الأتمتة",
          "نماذج تعلم آلي",
          "تطوير التطبيقات",
          "تطوير المنتجات",
          "أنظمة متكاملة",
          "شات بوتات ذكية",
          "صفحات هبوط",
        ]
      : [
          "Website Development",
          "AI Agents",
          "Product Design",
          "Automations",
          "ML Models",
          "App Development",
          "Product Development",
          "Full Systems",
          "AI Chatbots",
          "Landing Pages",
        ]
  const buildTechStack = [
    {
      category: "Build Stack",
      items: [
        { name: "Python", logo: "https://cdn.simpleicons.org/python", url: "https://www.python.org/" },
        { name: "Next.js", logo: "https://cdn.simpleicons.org/nextdotjs", url: "https://nextjs.org/" },
        { name: "Figma", logo: "https://cdn.simpleicons.org/figma", url: "https://www.figma.com/" },
        { name: "Supabase", logo: "https://cdn.simpleicons.org/supabase", url: "https://supabase.com/" },
        { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs", url: "https://nodejs.org/" },
        { name: "GitHub", logo: "https://cdn.simpleicons.org/github", url: "https://github.com/" },
        { name: "GitLab", logo: "https://cdn.simpleicons.org/gitlab", url: "https://gitlab.com/" },
        { name: "Flask", logo: "https://cdn.simpleicons.org/flask", url: "https://flask.palletsprojects.com/" },
        { name: "React", logo: "https://cdn.simpleicons.org/react", url: "https://react.dev/" },
        { name: "Vercel", logo: "https://cdn.simpleicons.org/vercel", url: "https://vercel.com/" },
        { name: "PyTorch", logo: "https://cdn.simpleicons.org/pytorch", url: "https://pytorch.org/" },
        { name: "Hugging Face", logo: "https://cdn.simpleicons.org/huggingface", url: "https://huggingface.co/" },
        { name: "Tailwind", logo: "https://cdn.simpleicons.org/tailwindcss", url: "https://tailwindcss.com/" },
        { name: "TypeScript", logo: "https://cdn.simpleicons.org/typescript", url: "https://www.typescriptlang.org/" },
        { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql", url: "https://www.postgresql.org/" },
        { name: "Docker", logo: "https://cdn.simpleicons.org/docker", url: "https://www.docker.com/" },
        { name: "OpenAI", logo: "/openai-mark.svg", url: "https://openai.com/" },
        { name: "FastAPI", logo: "https://cdn.simpleicons.org/fastapi", url: "https://fastapi.tiangolo.com/" },
        { name: "LangChain", logo: "https://cdn.simpleicons.org/langchain", url: "https://www.langchain.com/" },
      ],
    },
  ]
  const showcaseCard: ShowcaseCard =
    lang === "ar"
      ? {
          tag: "برنامج لمدة 60 يوماً",
          highlightTag: "جديد",
          title: "أدِر شركتك أو منتجك بعقل ذكاء اصطناعي خاص بك",
          description: "غالباً فريقك يستخدم الذكاء الاصطناعي كل يوم. برأيي، فهمه لطبيعة شغلك أهم من جودة النموذج نفسه. خلال 60 يوماً، نشتغل مع بعض على بناء عقل ذكاء اصطناعي خاص بك، يتعلّم طريقة عمل فريقك ويرتبط بالأدوات اللي تستخدمها كل يوم.",
          imageSrc: "/first-card/office-img-0156.webp",
          imageAlt: "مكتب أنس مع شاشة وحاسوب ماك ميني بجوار النافذة",
          ctaLabel: "راسلني",
          benefitsTitle: "مزايا امتلاك عقل ذكاء اصطناعي خاص بك",
          benefits: [
            { title: "ذكاء اصطناعي تملكه", icon: "ownership" },
            { title: "استهلاك أقل للتوكنز", icon: "tokens" },
            { title: "تشغيل محلي أو سحابي", icon: "deployment" },
            { title: "ذاكرة مستمرة لأعمالك", icon: "memory" },
            { title: "التحكّم ببياناتك", icon: "data" },
            { title: "اختيار نماذجك", icon: "models" },
            { title: "ربط أدواتك", icon: "tools" },
            { title: "سير عمل قابل لإعادة الاستخدام", icon: "workflows" },
            { title: "التحكّم بصلاحيات الوكلاء", icon: "permissions" },
          ],
        }
      : {
          tag: "60-day program",
          highlightTag: "New",
          title: "Run your business or product on your own AI Brain",
          description: "Your team probably uses AI every day. How well it understands your business and works with your tools matters more than how good the model is. Over 60 days, I’ll work with you to build your own AI Brain around the way your team works.",
          imageSrc: "/first-card/office-img-0156.webp",
          imageAlt: "Anas’s office desk with a monitor and Mac mini beside the window",
          ctaLabel: "Email me",
          benefitsTitle: "The power of owning your AI Brain",
          benefits: [
            { title: "Own your AI", icon: "ownership" },
            { title: "Fewer AI tokens", icon: "tokens" },
            { title: "Local or cloud AI", icon: "deployment" },
            { title: "Persistent memory", icon: "memory" },
            { title: "Control your data", icon: "data" },
            { title: "Choose your models", icon: "models" },
            { title: "Connect your tools", icon: "tools" },
            { title: "Reusable workflows", icon: "workflows" },
            { title: "Set agent permissions", icon: "permissions" },
          ],
        }
  const description =
    lang === "ar"
      ? [
          "أؤمن أن <u>صناعة البرمجيات</u> لا تتعلق فقط ببناء شيء يعمل، بل بصناعة تجربة واضحة، متوازنة، ومصممة بوعي. فالمنتج الجيد لا يُقاس بعدد المزايا التي يحتويها، ولا بمدى تعقيد التقنية المستخدمة فيه، بل بقدرته على حل المشكلة ببساطة، وتقديم <u>قيمة حقيقية</u> لمن يستخدمه.",
          "هذا المستوى من الجودة ليس شيئًا يسهل وصفه أو اختزاله في أرقام ومؤشرات. لكنه يظهر في التفاصيل الصغيرة؛ في وضوح الخطوات، وسهولة الاستخدام، وسرعة الوصول إلى ما يحتاجه المستخدم. ويجعلك تشعر بأن كل قرار اتُخذ بعناية، وأن من بنى هذا المنتج كان يحترم وقتك، وتركيزك، واحتياجاتك.",
          "لهذا لا أبدأ المشروع من الواجهة أو الكود، بل من فهم الفكرة، والمستخدم، والهدف الذي يجب أن يحققه المنتج. أعمل مع الشركات ورواد الأعمال وأصحاب الأفكار لتحويل احتياجاتهم إلى <u>مواقع</u>، <u>تطبيقات</u>، ومنتجات رقمية تجمع بين تجربة استخدام واضحة، وتصميم متوازن، وتطوير موثوق، وبنية قادرة على النمو مع تطور المشروع.",
          "<u>من الفكرة والاستراتيجية، إلى التصميم والتطوير والإطلاق.</u>",
        ]
      : [
          "I believe <u>software development</u> is not only about building something that works. It is about creating an experience that is clear, balanced, and designed with intention. A good product is not measured by the number of features it has, or by how complex the technology behind it is, but by its ability to solve a problem simply and deliver <u>real value</u> to the people who use it.",
          "This level of quality is not easy to describe or reduce to numbers and metrics. But it shows up in the small details: clear steps, ease of use, and how quickly users can reach what they need. It makes you feel that every decision was made carefully, and that the person who built the product respected your time, focus, and needs.",
          "That is why I do not start a project from the interface or the code. I start by understanding the idea, the user, and the goal the product needs to achieve. I work with companies, founders, and people with ideas to turn their needs into <u>websites</u>, <u>applications</u>, and digital products that combine clear user experience, balanced design, reliable development, and a structure that can grow as the project evolves.",
          "<u>From idea and strategy, to design, development, and launch.</u>",
        ]
  const impactCards =
    lang === "ar"
      ? [
          {
            metric: "+30",
            label: "عملاء",
            title: "عميل عملت معه",
            description: "عملت مع أكثر من 30 عميلاً.",
          },
          {
            metric: "35%",
            label: "زيادة المبيعات",
            title: "متوسط زيادة المبيعات لدى العملاء الذين يبيعون منتجات",
            description: "ارتفعت مبيعات العملاء الذين يبيعون منتجات بمتوسط 35%.",
          },
          {
            metric: "6 ساعات",
            label: "توفير الوقت",
            title: "متوسط التوفير اليومي لكل عميل بأتمتة الذكاء الاصطناعي",
            description: "توفر الأتمتة بالذكاء الاصطناعي 6 ساعات يومياً في المتوسط لكل عميل.",
          },
        ]
      : [
          {
            metric: "+30",
            label: "clients",
            title: "Clients I’ve worked with",
            description: "I’ve worked with more than 30 clients.",
          },
          {
            metric: "35%",
            label: "sales growth",
            title: "Average sales increase for clients who sell products",
            description: "Clients selling products saw an average 35% increase in sales.",
          },
          {
            metric: "6 hours",
            label: "time saved",
            title: "Average daily time saved per client with AI automation",
            description: "AI automation saves an average of six hours per client each day.",
          },
        ]
  const galleryImages = gallery.map((shot) => {
    const project = projects.find((item) => item.id === shot.project)
    if (!project) throw new Error(`Unknown project for gallery image ${shot.id}`)
    return {
      src: `/projects/${shot.id}.webp`,
      thumbnail: `/projects/${shot.id}-thumb.webp`,
      title: project.title[lang],
      alt: `${project.title[lang]} — ${shot.label[lang]}`,
    }
  })

  const projectsCard =
    lang === "ar"
      ? {
          galleryImages,
          projects: [
            {
              tag: "أتمت",
              title: "أتمت",
              description: "الكثير من فرق العمل تضيع وقتها بين أدوات متعددة ومهام متكررة تحتاج متابعة يومية. في أتمت، صممت وبنيت منصة وكيل ذكاء اصطناعي تجمع المحادثات، التطبيقات، المهارات، وسير العمل في تجربة واحدة. ركزت على تحويل الأتمتة من أوامر منفصلة إلى وكلاء قابلين لإعادة الاستخدام يمكنهم تنفيذ مهام حقيقية. النتيجة كانت منتجاً عملياً يساعد الفرق على تقليل العمل اليدوي وبناء أتمتة كاملة من مكان واحد.",
              badges: ["أتمتة الذكاء الاصطناعي", "تصميم الوكلاء", "أنظمة سير العمل", "تطوير المنتجات"],
              images: [
                { src: "/projects/Project%201/Atmet%201.png", alt: "لقطة من واجهة مشروع Atmet وتجربة المنتج." },
                { src: "/projects/Project%201/Atmet%202.png", alt: "تفاصيل إضافية من تجربة Atmet وشكل الصفحات الداخلية." },
                { src: "/projects/Project%201/Atmet%203.png", alt: "عرض لتدفق العمل داخل المشروع وطريقة تنظيم العناصر." },
                { src: "/projects/Project%201/Atmet%204.png", alt: "لقطة نهائية توضّح أسلوب العرض والتصميم في Atmet." },
              ],
            },
            {
              tag: "مكونات تفصيلية",
              title: "مكونات تفصيلية",
              description: "المشكلة لم تكن في بناء شاشة واحدة جميلة، بل في جعل الواجهة قابلة للتوسع بدون أن تفقد اتساقها. بنيت نظام مكونات يوضح كيف تتصرف العناصر في الحالات المختلفة، من الرسائل والأزرار إلى التدفقات الصغيرة داخل المنتج. ركزت على التباعد، التسلسل البصري، وحالات التفاعل حتى تكون المكونات جاهزة للاستخدام داخل أكثر من شاشة. النتيجة كانت مكتبة واجهات أكثر وضوحاً تقلل قرارات التصميم المتكررة وتسرّع بناء الصفحات الجديدة.",
              badges: ["مكونات الواجهة", "تصميم المنتجات", "أنظمة التصميم", "تفاصيل التفاعل"],
              images: [
                { src: "/projects/project%202/com1.png", alt: "مجموعة مكونات تفصيلية توضّح شكل العناصر داخل المنتج." },
                { src: "/projects/project%202/com2.png", alt: "لقطة لمكوّنات واجهة مستخدم مركّزة على التفاصيل الصغيرة." },
                { src: "/projects/project%202/com3.png", alt: "عرض إضافي للمكوّنات وكيفية ترتيبها داخل الشاشة." },
                { src: "/projects/project%202/Com4.png", alt: "لقطة نهائية للمكوّنات مع شكلها داخل النظام." },
              ],
            },
            {
              tag: "دنتال تريك",
              title: "دنتال تريك",
              description: "التواصل بين أطباء الأسنان والمختبرات غالباً يتشتت بين الرسائل، الصور، وتحديثات الطلبات. صممت تجربة منصة تنظّم الطلبات وتسهّل التنسيق بين الطرفين من أول إرسال الحالة حتى المتابعة. بنيت التدفق حول وضوح الحالة، تفاصيل الطلب، وسهولة الرجوع للمعلومات المهمة. الهدف كان تقليل سوء الفهم وتسريع دورة الطلب بين الطبيب والمختبر.",
              badges: ["تصميم المنصات", "سوق إلكتروني", "تجربة الرعاية الصحية", "تطوير المنتجات"],
              images: [
                { src: "/projects/Project%203/dental%201.png", alt: "لقطة من منصة Dental Trek وتجربة ربط الأطباء بالمختبرات." },
                { src: "/projects/Project%203/dental%202.png", alt: "واجهة إضافية توضّح تنظيم الطلبات والتواصل داخل المنصة." },
                { src: "/projects/Project%203/dental%203.png", alt: "عرض لشاشة أخرى من Dental Trek وتجربة الاستخدام." },
                { src: "/projects/Project%203/dental%204.png", alt: "لقطة نهائية توضّح شكل المنصة وتفاصيلها." },
              ],
            },
            {
              tag: "عنقود",
              title: "عنقود",
              description: "المطاعم والمقاهي تحتاج قرارات أسرع من تقارير يدوية متأخرة أو بيانات موزعة بين أنظمة مختلفة. عملت على منصة ذكاء أعمال تعرض الأداء من خلال لوحات لحظية وبيانات واضحة تساعد الفرق على فهم المبيعات، السلوك، والعمليات. شمل العمل أتمتة خطوط البيانات وبناء أكثر من 50 تقريراً ديناميكياً لدعم التحليل اليومي. ساعدت المنصة على تحسين مؤشرات الأداء بنسبة تصل إلى 30% وخفض التكاليف التشغيلية بنسبة 25%.",
              badges: ["تطوير المواقع", "تطوير المنتجات", "لوحات تحكم لحظية", "صفحة هبوط"],
              images: [
                { src: "/projects/project%204/onqoud%201.png", alt: "لقطة من مشروع Onqoud وتجربة منصة ذكاء الأعمال." },
                { src: "/projects/project%204/onqoud%202.png", alt: "واجهة إضافية توضّح طريقة عرض البيانات داخل Onqoud." },
                { src: "/projects/project%204/onqoud%203.png", alt: "تفاصيل من لوحة أو صفحة داخل مشروع Onqoud." },
                { src: "/projects/project%204/onqoud%204.png", alt: "لقطة نهائية توضّح شكل المشروع وتجربة الاستخدام." },
              ],
            },
            {
              tag: "صفحات الهبوط",
              title: "صفحات الهبوط",
              description: "صفحات الهبوط تحتاج أن تشرح المنتج بسرعة وتدفع الزائر لاتخاذ خطوة واضحة بدون ازدحام بصري. بنيت مجموعة من 4 اتجاهات لصفحات هبوط تركّز على وضوح الرسالة، ترتيب الأقسام، وسرعة الوصول إلى الدعوة الأساسية. تعاملت مع كل صفحة كمسار تحويل صغير يبدأ من المشكلة وينتهي بالفعل المطلوب. النتيجة كانت صفحات أسهل في القراءة وأقوى في عرض قيمة المنتج خلال الثواني الأولى.",
              badges: ["تصميم المنصات", "سوق إلكتروني", "تجربة الرعاية الصحية", "تطوير المنتجات"],
              images: [
                { src: "/projects/project%205/Landing%201.png", alt: "لقطة من صفحة هبوط تعرض بداية التجربة البصرية." },
                { src: "/projects/project%205/Landing%202.png", alt: "قسم آخر من صفحة هبوط يوضّح أسلوب العرض والتنظيم." },
                { src: "/projects/project%205/Landing%203.png", alt: "تفاصيل إضافية من صفحة هبوط وتصميم المحتوى." },
                { src: "/projects/project%205/Landing%204.png", alt: "لقطة نهائية من صفحات الهبوط وشكلها العام." },
              ],
            },
            {
              tag: "أخرى",
              title: "أخرى",
              description: "هذه مجموعة من تجارب ومنتجات صغيرة بنيتها لاختبار أفكار مختلفة بسرعة. ركزت فيها على تحويل الفكرة إلى واجهة قابلة للاستخدام، ثم تحسين التدفق بناءً على ما يحتاجه المستخدم فعلاً. شملت الأعمال نماذج لواجهات منتجات، لوحات تحكم، وتجارب تفاعلية يمكن تطويرها لاحقاً إلى منتجات كاملة. القيمة هنا كانت في سرعة الاستكشاف وبناء نماذج واضحة بدلاً من ترك الأفكار في مرحلة التصور.",
              badges: ["تطوير المواقع", "تطوير المنتجات", "لوحات تحكم لحظية", "صفحة هبوط"],
              images: [
                { src: "/projects/project%206/other%201.png", alt: "لقطة من مشروع إضافي ضمن الأعمال المتنوعة." },
                { src: "/projects/project%206/other%202.png", alt: "واجهة ثانية من مجموعة المشاريع الأخرى." },
                { src: "/projects/project%206/other.%203.png", alt: "لقطة إضافية من مشروع آخر وتفاصيله البصرية." },
              ],
            },
          ],
        }
      : {
          galleryImages,
          projects: [
            {
              tag: "Atmet",
              title: "Atmet",
              description: "Teams lose time when repetitive work is spread across chats, apps, and disconnected tools. For Atmet, I designed and built an AI agent platform that brings chats, apps, skills, and workflows into one product experience. The approach was to move automation from one-off prompts into reusable agents that can perform real business tasks. The result is a practical platform for building full workflow automation from one place with far less manual follow-up.",
              badges: ["AI Automation", "Agent Design", "Workflow Systems", "Product Development"],
              images: [
                { src: "/projects/Project%201/Atmet%201.png", alt: "A screenshot from the Atmet interface and product experience." },
                { src: "/projects/Project%201/Atmet%202.png", alt: "More detail from the Atmet experience and internal pages." },
                { src: "/projects/Project%201/Atmet%203.png", alt: "A view of the workflow and layout structure inside the project." },
                { src: "/projects/Project%201/Atmet%204.png", alt: "A final view showing the visual direction and product layout in Atmet." },
              ],
            },
            {
              tag: "Detailed components",
              title: "Detailed components",
              description: "The challenge was not making one screen look good, but making the interface scalable and consistent across many product states. I built a detailed component system covering structure, spacing, visual hierarchy, and interaction behavior for reusable product elements. The work turned small UI decisions into repeatable patterns that can be used across multiple screens. The outcome is a clearer component library that speeds up future page building and reduces repeated design decisions.",
              badges: ["UI Components", "Product Design", "Design Systems", "Interaction Details"],
              images: [
                { src: "/projects/project%202/com1.png", alt: "Detailed components showing how interface elements are built inside the product." },
                { src: "/projects/project%202/com2.png", alt: "A closer look at UI components focused on small interaction details." },
                { src: "/projects/project%202/com3.png", alt: "Another component view showing structure and spacing inside the screen." },
                { src: "/projects/project%202/Com4.png", alt: "A final component screenshot showing how the system pieces fit together." },
              ],
            },
            {
              tag: "Dental Trek",
              title: "Dental Trek",
              description: "Dental lab requests often get messy when doctors, labs, files, and status updates are handled across separate channels. I designed a platform flow that organizes requests, case details, and communication between doctors and dental labs. The approach focused on status clarity, easier handoff, and keeping important information attached to each request. The result is a cleaner coordination experience that reduces confusion and helps both sides move cases forward faster.",
              badges: ["Platform Design", "Marketplace", "Healthcare UX", "Product Development"],
              images: [
                { src: "/projects/Project%203/dental%201.png", alt: "A screenshot from Dental Trek and the doctor-to-lab platform experience." },
                { src: "/projects/Project%203/dental%202.png", alt: "Another Dental Trek screen showing request organization and communication." },
                { src: "/projects/Project%203/dental%203.png", alt: "A supporting view from Dental Trek and its user experience." },
                { src: "/projects/Project%203/dental%204.png", alt: "A final Dental Trek screenshot showing the platform details." },
              ],
            },
            {
              tag: "Onqoud",
              title: "Onqoud",
              description: "Restaurants and cafes need faster decisions than manual reports or scattered operational data can provide. I worked on a business intelligence platform that turns restaurant performance data into clear dashboards and daily insights. The build included automated data pipelines and 50+ dynamic Python reports for recurring analysis. The platform helped improve performance metrics by up to 30% and reduce operational costs by 25%.",
              badges: ["Website Development", "Product Development", "Real-time Dashboards", "Landing Page"],
              images: [
                { src: "/projects/project%204/onqoud%201.png", alt: "A screenshot from Onqoud and the business intelligence platform experience." },
                { src: "/projects/project%204/onqoud%202.png", alt: "Another Onqoud screen showing how data is presented in the product." },
                { src: "/projects/project%204/onqoud%203.png", alt: "Details from an internal page or dashboard inside Onqoud." },
                { src: "/projects/project%204/onqoud%204.png", alt: "A final Onqoud screenshot showing the project and user experience." },
              ],
            },
            {
              tag: "Landing Pages",
              title: "Landing Pages",
              description: "A landing page has a few seconds to explain the product, build trust, and move the visitor toward one clear action. I built a set of 4 landing page directions focused on stronger messaging, cleaner section hierarchy, and sharper calls to action. Each page was treated as a conversion path: problem, value, proof, then action. The result is a more readable and persuasive presentation of the product from the first viewport.",
              badges: ["Platform Design", "Marketplace", "Healthcare UX", "Product Development"],
              images: [
                { src: "/projects/project%205/Landing%201.png", alt: "A landing page screenshot showing the first visual direction." },
                { src: "/projects/project%205/Landing%202.png", alt: "Another landing page section showing layout and presentation." },
                { src: "/projects/project%205/Landing%203.png", alt: "More detail from a landing page and its content design." },
                { src: "/projects/project%205/Landing%204.png", alt: "A final landing page screenshot showing the overall page style." },
              ],
            },
            {
              tag: "Other",
              title: "Other",
              description: "This collection includes smaller product experiments and interface explorations built to test ideas quickly. I focused on turning rough concepts into usable flows, then refining the structure around what a real user would need next. The work includes dashboard concepts, product interfaces, and interaction patterns that can grow into full products. The value was speed: making ideas concrete enough to evaluate, improve, and continue building.",
              badges: ["Website Development", "Product Development", "Real-time Dashboards", "Landing Page"],
              images: [
                { src: "/projects/project%206/other%201.png", alt: "A screenshot from another project in the broader portfolio." },
                { src: "/projects/project%206/other%202.png", alt: "A second screen from the other project collection." },
                { src: "/projects/project%206/other.%203.png", alt: "An additional screenshot showing another visual direction." },
              ],
            },
          ],
        }
  const testimonialCta =
    lang === "ar"
      ? {
          quoteTag: "رأي عميل",
          quote: "الحق يقال، أكتر اشي لفت نظري بالعمل معهم هو انهم سمعوا بالزبط شو بحتاج، وأعطوني نصائح لمصلحتي وتسليم المشروع كان بالموعد المحدد. شكراً كتيييير لأنس والأجمل من ذلك الرد السريع وحل المشكلات والمتابعة مع العميل بعد تسليم المشروع.",
          author: "رندا متولي",
          role: "أكاديمية رندا",
          avatarSrc: "/484632640_978221624285463_7620032291749332988_n.jpg",
          avatarAlt: "رندا متولي",
          ctaTitle: "إذا عندك فكرة أو مشروع، خلّينا نبنيه مع بعض",
          primaryLabel: "تواصل معي",
          primaryHref: `mailto:${SITE_EMAIL}`,
          secondaryLabel: "واتساب",
          secondaryHref: "https://wa.me/962795874662",
        }
      : {
          quoteTag: "Client Feedback",
          quote: "To be fair, what stood out most about working with them was that they listened exactly to what I needed, gave me advice that was truly in my best interest, and delivered the project on time. Thank you so much to Anas for his patience and understanding with me. Even better was the fast response service, problem solving, and follow-up with the client after project delivery.",
          author: "Randa Mitwalli",
          role: "Randa Academy",
          avatarSrc: "/484632640_978221624285463_7620032291749332988_n.jpg",
          avatarAlt: "Randa Mitwalli",
          ctaTitle: "If you have an idea or product in mind, let's build it properly",
          primaryLabel: "Contact Me",
          primaryHref: `mailto:${SITE_EMAIL}`,
          secondaryLabel: "WhatsApp",
          secondaryHref: "https://wa.me/962795874662",
        }

  const copy = buildCopy[lang]
  const url = BUILD_URLS[lang]

  return (
    <>
      <NameIntro name={displayName} lang={lang} />
      <JsonLd data={{ "@graph": [
        websiteSchema(BUILD_SITE_URL),
        personSchema(lang),
        {
          "@type": "WebPage",
          "@id": `${url}#page`,
          url,
          name: copy.title,
          description: copy.description,
          inLanguage: lang,
          isPartOf: { "@id": `${BUILD_SITE_URL}/#website` },
          mainEntity: {
            "@type": "Service",
            name: lang === "ar" ? "تطوير برمجيات وحلول ذكاء اصطناعي" : "AI and software development",
            description: copy.description,
            url,
            provider: { "@id": personId },
            areaServed: { "@type": "Country", name: "Jordan" },
          },
        },
      ] }} />
      <PortfolioClient
        dict={{ ...dict, articles: [] }}
        lang={lang}
        headerName={lang === "ar" ? displayName : undefined}
        headerRole={role}
        avatarSrc="/images/build-profile.webp"
        hideExperience
        hideArticles
        topTags={topTags}
        description={description}
        secondaryActionLabel={lang === "ar" ? "الأعمال" : "Portfolio"}
        secondaryActionTargetId="#projects"
        secondaryActionIcon="eye"
        showcaseCard={showcaseCard}
        impactCards={impactCards}
        techStack={buildTechStack}
        compactTechStackCard
        projectsCard={projectsCard}
        testimonialCta={testimonialCta}
        splitBuildLayout
      />
    </>
  )
}

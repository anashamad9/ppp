import type { Locale } from "@/i18n-config"

type CvContent = {
  summary: string
  skills: string[]
  experience: { company: string; role: string; dates?: string; bullets: string[] }[]
  projects: { name: string; description: string; url?: string }[]
  education: { degree: string; institution: string; dates: string }
  certifications: { title: string; issuer: string; dates: string }[]
  awards: string[]
  languages: string[]
}

const elmUrl = "https://github.com/anashamad9/ElmLLM"

export const cvContent: Record<Locale, CvContent> = {
  en: {
    summary:
      "AI and machine learning engineer with experience leading AI product development and engineering teams. Builds LLM-powered agents, knowledge bases, and predictive models, and integrates them into operational workflows using Python and APIs.",
    skills: [
      "Python, SQL, Pandas, NumPy, PyTorch, TensorFlow, Hugging Face Transformers, Next.js, AWS Lambda",
      "AI agents, Model Context Protocol (MCP), large language models (LLMs), fine-tuning, natural language processing (NLP), retrieval-augmented generation (RAG), predictive modeling, data pipelines, API integration",
    ],
    experience: [
      {
        company: "Digizag",
        role: "AI and Product Manager",
        dates: "2025 – Present",
        bullets: [
          "Manage the internal operations product and lead its Next.js development, turning recurring data operations needs into platform features.",
          "Built a company knowledge base that gives LLM-powered agents access to operational rules and context when they run internal workflows.",
          "Automated recurring data processing with Python and built integrations that move data between internal systems, reducing manual work.",
          "Developed a locally hosted LLM agent for routine workstation tasks.",
        ],
      },
      {
        company: "Atmet",
        role: "Agentic AI Engineer & Team Lead",
        bullets: [
          "Lead the engineering team building an AI coworker that connects workplace apps and runs local agents.",
          "Develop integrations that expose actions from connected apps as tools agents can call during a workflow.",
          "Package repeatable procedures into reusable agent skills that define the steps and tools for multi-step tasks.",
        ],
      },
      {
        company: "Onqoud",
        role: "AI Product Development",
        dates: "2024",
        bullets: [
          "Built a business intelligence product for restaurants and cafés that brings operational and customer data into one platform.",
          "Managed system integrations and automated Python data pipelines that generate more than 50 dynamic reports.",
          "Developed TensorFlow models to predict customer behavior and surface trends for restaurant operators.",
        ],
      },
      {
        company: "ShAI",
        role: "AI & Data Science Intern",
        dates: "2024",
        bullets: [
          "Trained a Random Forest classifier on 500,000+ customer records and reached 89% accuracy using SMOTE and class weighting.",
          "Used Pandas and NumPy to impute missing values with KNN and detect outliers with IQR. Fine-tuned local LLMs.",
        ],
      },
      {
        company: "Ahli Bank",
        role: "Python Developer Intern",
        dates: "2023",
        bullets: [
          "Wrote SQL queries and Python scripts to retrieve and process financial transaction data.",
          "Built in-memory data structures in Python, reducing transaction batch processing from 50 to 30 minutes.",
        ],
      },
    ],
    projects: [
      {
        name: "Deer",
        description: "Built an Arabic-first workspace for managing projects, tasks, and team conversations. Developed a shared React interface for web and Tauri desktop, backed by a Fastify API and PostgreSQL, with access controls for workspace actions.",
      },
      {
        name: "ElmLLM",
        description: "Developed an open-source language model for Arabic text understanding and generation using Python, PyTorch, and Hugging Face Transformers.",
        url: elmUrl,
      },
    ],
    education: {
      degree: "Bachelor’s degree in Computer Engineering",
      institution: "Al-Balqa Applied University",
      dates: "2020 – 2025",
    },
    certifications: [
      { title: "Data Science and AI Track", issuer: "Coursera", dates: "2023 – 2024" },
      { title: "Full AI Engineer Track", issuer: "DataCamp", dates: "2022 – 2023" },
    ],
    awards: [
      "First place, NASA AI competition (2024)",
      "First place, IEEE AI competition (Amman, Jordan)",
      "Startup funding award for Onqoud, Princess Sumaya University for Technology (2023)",
    ],
    languages: ["Arabic (fluent)", "English (fluent)"],
  },
  ar: {
    summary:
      "مهندس ذكاء اصطناعي وتعلّم آلة بخبرة في قيادة تطوير منتجات الذكاء الاصطناعي والفرق الهندسية. أطوّر وكلاء يعتمدون على النماذج اللغوية الكبيرة، وقواعد معرفة، ونماذج تنبؤية، وأدمجها في العمليات اليومية باستخدام Python وواجهات البرمجة.",
    skills: [
      "Python، SQL، Pandas، NumPy، PyTorch، TensorFlow، Hugging Face Transformers، Next.js، AWS Lambda",
      "وكلاء الذكاء الاصطناعي، بروتوكول سياق النموذج (MCP)، نماذج اللغة الكبيرة (LLMs)، الضبط الدقيق للنماذج، معالجة اللغات الطبيعية (NLP)، التوليد المعزز بالاسترجاع (RAG)، النمذجة التنبؤية، خطوط معالجة البيانات، تكامل واجهات البرمجة",
    ],
    experience: [
      {
        company: "ديجيزاج (Digizag)",
        role: "مدير الذكاء الاصطناعي والمنتج",
        dates: "2025 – الآن",
        bullets: [
          "أدير منتج العمليات الداخلية وأقود تطويره باستخدام Next.js، وأحوّل احتياجات عمليات البيانات المتكررة إلى ميزات في المنصة.",
          "بنيت قاعدة معرفة للشركة تتيح للوكلاء المدعومين بنماذج لغوية كبيرة الرجوع إلى قواعد العمل والسياق التشغيلي أثناء تنفيذ المهام الداخلية.",
          "أتمتُّ معالجة البيانات المتكررة باستخدام Python وبنيت تكاملات تنقل البيانات بين الأنظمة الداخلية لتقليل العمل اليدوي.",
          "طوّرت وكيلًا يعمل بنموذج لغوي محلي لتنفيذ المهام الروتينية على جهاز العمل.",
        ],
      },
      {
        company: "Atmet",
        role: "مهندس وكلاء ذكاء اصطناعي وقائد فريق",
        bullets: [
          "أقود فريقًا هندسيًا يطوّر مساعدًا ذكيًا يربط تطبيقات العمل ويشغّل وكلاء محليين.",
          "أطوّر تكاملات تتيح للوكلاء استدعاء إجراءات التطبيقات المتصلة كأدوات أثناء تنفيذ المهام.",
          "أحوّل الإجراءات المتكررة إلى مهارات قابلة لإعادة الاستخدام تحدد خطوات المهام والأدوات المطلوبة لتنفيذها.",
        ],
      },
      {
        company: "عنقود (Onqoud)",
        role: "تطوير منتجات الذكاء الاصطناعي",
        dates: "2024",
        bullets: [
          "بنيت منتج ذكاء أعمال للمطاعم والمقاهي يجمع بيانات العمليات والعملاء في منصة واحدة.",
          "أدرت تكامل الأنظمة وأتمتُّ خطوط معالجة البيانات باستخدام Python لتوليد أكثر من 50 تقريرًا ديناميكيًا.",
          "طوّرت نماذج باستخدام TensorFlow للتنبؤ بسلوك العملاء وتحديد الأنماط التي تهم مشغّلي المطاعم.",
        ],
      },
      {
        company: "ShAI",
        role: "متدرب في الذكاء الاصطناعي وعلوم البيانات",
        dates: "2024",
        bullets: [
          "درّبت مصنّف Random Forest على أكثر من 500 ألف سجل للعملاء وحققت دقة 89% باستخدام SMOTE وأوزان الفئات.",
          "استخدمت Pandas وNumPy لتعويض القيم المفقودة باستخدام KNN ورصد القيم الشاذة باستخدام IQR، وأجريت ضبطًا دقيقًا لنماذج لغوية محلية.",
        ],
      },
      {
        company: "البنك الأهلي (Ahli Bank)",
        role: "متدرب تطوير بايثون",
        dates: "2023",
        bullets: [
          "كتبت استعلامات SQL وبرامج Python لاسترجاع بيانات المعاملات المالية ومعالجتها.",
          "بنيت في Python هياكل بيانات تعمل في الذاكرة، فخفّضت وقت معالجة دفعات المعاملات من 50 إلى 30 دقيقة.",
        ],
      },
    ],
    projects: [
      {
        name: "Deer",
        description: "بنيت مساحة عمل تدعم العربية أساسًا لإدارة المشاريع والمهام ومحادثات الفريق. طوّرت واجهة React مشتركة للويب وتطبيق سطح المكتب المبني باستخدام Tauri، مع واجهة برمجة مبنية باستخدام Fastify وقاعدة بيانات PostgreSQL وضوابط وصول لإجراءات مساحة العمل.",
      },
      {
        name: "علم (ElmLLM)",
        description: "طوّرت نموذجًا لغويًا مفتوح المصدر لفهم النصوص العربية وتوليدها باستخدام Python وPyTorch وHugging Face Transformers.",
        url: elmUrl,
      },
    ],
    education: {
      degree: "بكالوريوس هندسة الحاسوب",
      institution: "جامعة البلقاء التطبيقية",
      dates: "2020 – 2025",
    },
    certifications: [
      { title: "مسار علوم البيانات والذكاء الاصطناعي", issuer: "Coursera", dates: "2023 – 2024" },
      { title: "المسار الكامل لمهندس الذكاء الاصطناعي", issuer: "DataCamp", dates: "2022 – 2023" },
    ],
    awards: [
      "المركز الأول في مسابقة ناسا للذكاء الاصطناعي (2024)",
      "المركز الأول في مسابقة IEEE للذكاء الاصطناعي (عمّان، الأردن)",
      "جائزة تمويل لمشروع عنقود، جامعة الأميرة سمية للتكنولوجيا (2023)",
    ],
    languages: ["العربية (بطلاقة)", "الإنجليزية (بطلاقة)"],
  },
}

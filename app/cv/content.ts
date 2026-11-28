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
          "Lead technology and AI development for internal operations at a performance marketing network. Manage the Next.js operations platform and turn recurring needs from data operations into platform features and automation priorities.",
          "Built a company knowledge base for agentic workflows. It gives LLM-powered agents access to company procedures and operating rules while they carry out internal tasks.",
          "Automated daily data processing with Python and built integrations between internal systems, reducing the manual work needed to move and prepare data for operations.",
          "Developed a workstation agent powered by a locally hosted large language model, enabling routine tasks to run directly on the work machine.",
        ],
      },
      {
        company: "Atmet",
        role: "Agentic AI Engineer & Team Lead",
        bullets: [
          "Lead the engineering team building an agentic AI platform that brings workplace chat, connected apps, and reusable workflows together. The platform runs agents locally to carry out business tasks.",
          "Apply machine learning and large language models (LLMs) to agent workflows. Combine model reasoning with company knowledge and memory so agents can interpret requests and carry forward relevant context across steps.",
          "Build integrations that expose actions in workplace apps as tools agents can call. Turn recurring procedures into reusable agent skills that specify the steps and tools needed to complete multi-step tasks across apps.",
        ],
      },
      {
        company: "Onqoud",
        role: "AI Product Development",
        dates: "2024",
        bullets: [
          "Led product development for a business intelligence platform for restaurants and cafés. Brought operational and customer data into one product so operators could track performance and spot trends in their dashboards.",
          "Managed system integrations and built automated Python data pipelines that generate more than 50 dynamic reports, giving restaurant teams recurring analysis without compiling reports manually.",
          "Developed TensorFlow machine learning models to predict customer behavior, giving restaurant operators a view of likely customer trends alongside their historical performance data.",
        ],
      },
      {
        company: "ShAI",
        role: "AI & Data Science Intern",
        dates: "2024",
        bullets: [
          "Trained a Random Forest classifier on more than 500,000 customer records, using SMOTE oversampling and class weighting to handle imbalanced classes and reach 89% accuracy.",
          "Prepared training data with Pandas and NumPy, using K-nearest neighbors to impute missing values and the interquartile range to detect outliers. Also fine-tuned locally hosted LLMs.",
        ],
      },
      {
        company: "Ahli Bank",
        role: "Python Developer Intern",
        dates: "2023",
        bullets: [
          "Wrote SQL queries to retrieve financial transaction records and Python scripts to prepare them for batch processing.",
          "Built in-memory Python data structures for transaction processing, cutting batch runtime from 50 minutes to 30 minutes, a 40% reduction.",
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
          "أقود تطوير التقنية والذكاء الاصطناعي للعمليات الداخلية في شبكة متخصصة في التسويق القائم على الأداء. أدير منصة العمليات المبنية باستخدام Next.js، وأحوّل احتياجات معالجة البيانات المتكررة إلى ميزات في المنصة وأولويات للأتمتة.",
          "بنيت قاعدة معرفة للشركة تدعم سير العمل القائم على وكلاء الذكاء الاصطناعي. تتيح القاعدة للوكلاء المدعومين بنماذج لغوية كبيرة الرجوع إلى إجراءات الشركة وقواعدها أثناء تنفيذ المهام الداخلية.",
          "أتمتُّ معالجة البيانات اليومية باستخدام Python وبنيت تكاملات تنقل البيانات بين الأنظمة الداخلية، مما قلّل العمل اليدوي اللازم لنقل البيانات وتجهيزها للعمليات.",
          "طوّرت وكيلًا يعمل بنموذج لغوي كبير مستضاف محليًا لتنفيذ المهام الروتينية مباشرة على جهاز العمل.",
        ],
      },
      {
        company: "Atmet",
        role: "مهندس وكلاء ذكاء اصطناعي وقائد فريق",
        bullets: [
          "أقود الفريق الهندسي الذي يطوّر منصة لوكلاء الذكاء الاصطناعي تجمع محادثات العمل والتطبيقات المتصلة وسير العمل القابل لإعادة الاستخدام. تشغّل المنصة الوكلاء محليًا لتنفيذ مهام العمل.",
          "أطبّق تقنيات تعلّم الآلة ونماذج اللغة الكبيرة (LLMs) في سير عمل الوكلاء. أربط قدرات الاستدلال في النماذج بمعرفة الشركة وذاكرة الوكيل لفهم الطلبات والاحتفاظ بالسياق اللازم عبر خطوات التنفيذ.",
          "أبني تكاملات تتيح للوكلاء استدعاء وظائف تطبيقات العمل كأدوات. وأحوّل الإجراءات المتكررة إلى مهارات قابلة لإعادة الاستخدام تحدد الخطوات والأدوات اللازمة لإنجاز المهام متعددة الخطوات عبر التطبيقات.",
        ],
      },
      {
        company: "عنقود (Onqoud)",
        role: "تطوير منتجات الذكاء الاصطناعي",
        dates: "2024",
        bullets: [
          "قدت تطوير منتج ذكاء أعمال للمطاعم والمقاهي. جمعت بيانات العمليات والعملاء في منصة واحدة ليتمكن المشغّلون من متابعة الأداء ورصد الاتجاهات عبر لوحات المعلومات.",
          "أدرت تكامل الأنظمة وبنيت خطوط معالجة بيانات مؤتمتة باستخدام Python لتوليد أكثر من 50 تقريرًا ديناميكيًا، مما أتاح لفرق المطاعم الحصول على تحليلات دورية دون إعداد التقارير يدويًا.",
          "طوّرت نماذج تعلّم آلة باستخدام TensorFlow للتنبؤ بسلوك العملاء، ليتمكن مشغّلو المطاعم من الاطّلاع على الاتجاهات المتوقعة إلى جانب بيانات الأداء السابقة.",
        ],
      },
      {
        company: "ShAI",
        role: "متدرب في الذكاء الاصطناعي وعلوم البيانات",
        dates: "2024",
        bullets: [
          "درّبت مصنّف Random Forest على أكثر من 500 ألف سجل للعملاء. عالجت اختلال توازن الفئات باستخدام SMOTE وأوزان الفئات، وحققت دقة بلغت 89%.",
          "جهّزت بيانات التدريب باستخدام Pandas وNumPy، وعوّضت القيم المفقودة بخوارزمية أقرب الجيران (KNN)، ورصدت القيم الشاذة بالمدى الربيعي (IQR). كما أجريت ضبطًا دقيقًا لنماذج لغوية مستضافة محليًا.",
        ],
      },
      {
        company: "البنك الأهلي (Ahli Bank)",
        role: "متدرب تطوير بايثون",
        dates: "2023",
        bullets: [
          "كتبت استعلامات SQL لاسترجاع سجلات المعاملات المالية، وطوّرت برامج Python لتجهيزها للمعالجة على دفعات.",
          "بنيت هياكل بيانات تعمل في الذاكرة باستخدام Python لمعالجة المعاملات، فخفّضت وقت معالجة الدفعة من 50 إلى 30 دقيقة، أي بنسبة 40%.",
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

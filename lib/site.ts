import type { Locale } from "@/i18n-config"

export const SITE_URL = "https://www.anashamad.com"
export const BUILD_HOST = "build.anashamad.com"
export const BUILD_SITE_URL = `https://${BUILD_HOST}`
export const BUILD_URLS = { en: `${BUILD_SITE_URL}/en`, ar: `${BUILD_SITE_URL}/` }
export const CV_PATHS = { en: "/cv", ar: "/ar/cv" }
export const SITE_EMAIL = "hi@anashamad.com"

export const SITE_NAME = "Anas Hamad"
export const SITE_TITLE_EN = "Anas Hamad | AI & Machine Learning Engineer in Jordan"
export const SITE_TITLE_AR = "أنس حمد | مهندس ذكاء اصطناعي وتعلّم آلي في الأردن"
export const SITE_DESCRIPTION_EN =
  "Anas Hamad is an AI and machine learning engineer in Amman, Jordan. Explore his work on Arabic language models, AI agents, automation, and software products."
export const SITE_DESCRIPTION_AR =
  "أنس حمد مهندس ذكاء اصطناعي وتعلّم آلي في عمّان، الأردن. اطّلع على أعماله في نماذج اللغة العربية، ووكلاء الذكاء الاصطناعي، والأتمتة وتطوير البرمجيات."

export const PERSON_NAME_EN = "Anas Hamad"
export const PERSON_NAME_AR = "أنس حمد"
export const PERSON_NAME_AR_STYLED = "انــــــس حمد"
// The kashidas select Thmanyah Sans's elongated medial meem.
export const BUILD_PERSON_NAME_AR = "أنس حمــــد"

export const profileUrls = {
  linkedin: "https://www.linkedin.com/in/anas-hamad1909",
  github: "https://github.com/anashamad9",
  huggingFace: "https://huggingface.co/anashamad",
  x: "https://x.com/buildanas",
}

export const personalUrl = (lang: Locale, path = "") => `${SITE_URL}/${lang}${path}`
export const personalUrls = (path = "") => ({ en: personalUrl("en", path), ar: personalUrl("ar", path) })

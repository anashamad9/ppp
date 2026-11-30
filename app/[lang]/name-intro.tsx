import type { Locale } from "@/i18n-config"
import styles from "./name-intro.module.css"

export default function NameIntro({ name, lang }: { name: string; lang: Locale }) {
  const isArabic = lang === "ar"

  return (
    <div className={styles.intro} dir={isArabic ? "rtl" : "ltr"} aria-hidden="true">
      <span className={isArabic ? "font-thmanyah" : undefined}>{name}</span>
    </div>
  )
}

import { notFound } from "next/navigation"
import { CvDocument, cvMetadata } from "@/app/cv/cv-document"

export const metadata = cvMetadata("ar")

export default async function ArabicCvPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (lang !== "ar") notFound()

  return <CvDocument lang="ar" />
}

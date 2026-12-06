import { CvDocument, cvMetadata } from "./cv-document"
import { SkipToContent } from "@/components/skip-to-content"

export const metadata = cvMetadata("en")

export default function CvPage() {
  return <><SkipToContent lang="en" /><CvDocument lang="en" /></>
}

import { CvDocument, cvMetadata } from "./cv-document"
import { SkipToContent } from "@/components/skip-to-content"
import { TopControls } from "@/components/top-controls"

export const metadata = cvMetadata("en")

export default function CvPage() {
  return (
    <>
      <SkipToContent lang="en" />
      <CvDocument lang="en" />
      <TopControls lang="en" />
    </>
  )
}

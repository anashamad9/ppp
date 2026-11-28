import { CvDocument, cvMetadata } from "./cv-document"

export const metadata = cvMetadata("en")

export default function CvPage() {
  return <CvDocument lang="en" />
}

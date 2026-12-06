export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const content = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c")

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: content }} />
}

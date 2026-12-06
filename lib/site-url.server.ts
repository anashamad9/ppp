import { headers } from "next/headers"
import { BUILD_HOST } from "@/lib/site"

export async function isBuildSiteRequest() {
  const requestHeaders = await headers()
  return requestHeaders.get("host")?.split(":")[0]?.toLowerCase() === BUILD_HOST
}

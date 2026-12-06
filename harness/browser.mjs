import { chromium } from "playwright-core"
import { fileURLToPath } from "node:url"

export const here = fileURLToPath(new URL(".", import.meta.url))

export function openBrowser() {
  return chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
  )
}

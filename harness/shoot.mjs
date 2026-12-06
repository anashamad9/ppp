// Takes one sharp raw screenshot of a running app or site and saves it to sources/<key>.webp.
//   node shoot.mjs http://localhost:3000/settings deer-settings
// Options: --w 1600 --h 1000 --scale 3 --dark --full --selector "css" --wait "visible text"
//          --local '{"key":"value"}' --session '{"key":"value"}'   (storage set before the page loads, e.g. a demo sign-in)
//          --mobile   (430 x 900 viewport, for phone shots)
import path from "node:path"
import sharp from "sharp"
import { here, openBrowser } from "./browser.mjs"

const args = process.argv.slice(2)
const has = (name) => { const i = args.indexOf("--" + name); if (i < 0) return false; args.splice(i, 1); return true }
const opt = (name) => { const i = args.indexOf("--" + name); return i < 0 ? undefined : args.splice(i, 2)[1] }
const dark = has("dark"), full = has("full"), mobile = has("mobile")
const width = Number(opt("w")) || (mobile ? 430 : 1600), height = Number(opt("h")) || (mobile ? 900 : 1000)
const scale = Number(opt("scale")) || 3, selector = opt("selector"), wait = opt("wait")
const local = JSON.parse(opt("local") ?? "{}"), session = JSON.parse(opt("session") ?? "{}")
const [address, key] = args
if (!address || !/^[a-z0-9-]+$/.test(key ?? "")) throw new Error("Usage: node shoot.mjs <url> <lowercase-key> [options]")

const browser = await openBrowser()
try {
  const page = await browser.newPage({
    viewport: { width, height }, deviceScaleFactor: scale, colorScheme: dark ? "dark" : "light", reducedMotion: "reduce",
  })
  await page.addInitScript(({ local, session }) => {
    for (const [k, v] of Object.entries(local)) localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v))
    for (const [k, v] of Object.entries(session)) sessionStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v))
  }, { local, session })
  await page.goto(address, { waitUntil: "domcontentloaded", timeout: 90000 })
  if (wait) await page.getByText(wait).first().waitFor({ timeout: 30000 })
  await page.addStyleTag({ content: "nextjs-portal{display:none!important}" })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(2000)
  const pixels = selector ? await page.locator(selector).first().screenshot() : await page.screenshot({ fullPage: full })
  const destination = path.join(here, "sources", key + ".webp")
  await sharp(pixels).webp({ lossless: true }).toFile(destination)
  const { width: w, height: h } = await sharp(pixels).metadata()
  console.log(`${destination} (${w} x ${h})`)
} finally {
  await browser.close()
}

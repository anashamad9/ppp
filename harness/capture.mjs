import { readFile, rename, rm } from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"
import sharp from "sharp"
import { here, openBrowser } from "./browser.mjs"

const args = process.argv.slice(2)
const dark = args.includes("--dark")
const [id, origin, input] = args.filter((arg) => arg !== "--dark")
const projects = JSON.parse(await readFile(path.join(here, "projects.json"), "utf8"))
const project = projects.find((project) => project.id === id)
if (!project) throw new Error("Choose a project ID from projects.json")
const source = input ?? project.sources[0].key
const recipe = project.sources.find((item) => item.key === source)
if (!recipe || !/^[a-z0-9-]+$/.test(source)) throw new Error("Unknown source")
if (dark && !recipe.dark && !recipe.darkFile) throw new Error("This source has no dark variant")
const dest = path.join(here, "sources", source + (dark ? "-dark" : "") + ".webp")
let browser
const tmp = dest + "." + process.pid + ".tmp"
try {
  let pixels
  if (recipe.file) {
    if (!origin) throw new Error("Supply a checkout folder or the screenshot file")
    const candidate = path.resolve(origin)
    const { stat } = await import("node:fs/promises")
    pixels = (await stat(candidate)).isDirectory() ? path.join(candidate, (dark && recipe.darkFile) || recipe.file) : candidate
  } else {
    const url = new URL(recipe.route, origin || recipe.origin)
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
    if (recipe.fixture && !local) throw new Error("Demo fixtures require a loopback preview")
    browser = await openBrowser()
    const page = await browser.newPage({
      viewport: { width: recipe.width ?? 1280, height: recipe.height ?? 866 },
      deviceScaleFactor: recipe.density ?? 2.5,
      colorScheme: dark ? "dark" : (recipe.scheme ?? "light"),
      serviceWorkers: "block",
    })
    if (recipe.fixedDate) await page.clock.setFixedTime(new Date(recipe.fixedDate))
    const fixture = recipe.fixture ? await import(pathToFileURL(path.join(here, "fixtures", recipe.fixture))) : null
    await fixture?.prepare(page)
    const response = await page.goto(url.href, { waitUntil: "domcontentloaded", timeout: 95000 })
    if (!response?.ok()) throw new Error(`Preview returned ${response?.status()}`)
    if (recipe.ready)
      await page.getByText(recipe.ready, { exact: false }).first().waitFor({ timeout: 25000 })
    await fixture?.compose?.(page)
    await page.addStyleTag({ content: "nextjs-portal { display:none!important }" })
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }))
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(recipe.settle ?? 1400)
    const options = { animations: "disabled", omitBackground: Boolean(recipe.transparent) }
    if (recipe.selector) {
      const element = page.locator(recipe.selector).first()
      if (recipe.transparent) {
        await element.evaluate((target) => {
          for (let ancestor = target.parentElement; ancestor; ancestor = ancestor.parentElement) {
            ancestor.style.setProperty("background", "transparent", "important")
          }
          for (const other of document.querySelectorAll("body *")) {
            if (!other.contains(target) && !target.contains(other)) other.style.visibility = "hidden"
          }
        })
      }
      pixels = await element.screenshot(options)
    } else if (recipe.through) {
      const bottom = await page.locator(recipe.through).first().evaluate((el) =>
        Math.ceil(el.getBoundingClientRect().bottom + window.scrollY))
      pixels = await page.screenshot({ ...options, fullPage: true,
        clip: { x: 0, y: 0, width: page.viewportSize().width, height: bottom } })
    } else {
      pixels = await page.screenshot({ ...options, fullPage: (recipe.fullPage ?? ["window", "angle"].includes(project.layout)) })
    }
  }
  await sharp(pixels)
    .rotate()
    .resize({ width: 3840, withoutEnlargement: true })
    .webp({ lossless: true })
    .toFile(tmp)
  await rename(tmp, dest)
  console.log(dest)
} finally {
  await browser?.close()
  await rm(tmp, { force: true })
}

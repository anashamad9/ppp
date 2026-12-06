// Composes portfolio shots from real screenshots. Recipes live in scenes.json.
//   node render.mjs                     render every scene
//   node render.mjs deer onqoud-revenue render scenes by id or by project
//   node render.mjs --out /tmp/drafts   write somewhere other than public/projects
//   node render.mjs --raw shot.png --id deer-billing --project deer --preset component [--bg L2] [--crop x,y,w,h] [--w 900]
//                                       turn one raw screenshot into a new scene, save it and render it
import { mkdir, mkdtemp, readFile, writeFile, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"
import sharp from "sharp"
import { here, openBrowser } from "./browser.mjs"

const W = 1200, H = 960 // exported at 2x: 2400 x 1920
// The only backgrounds: neutral gray gradients. No color, pattern, grain or borders.
const BG = {
  L1: "linear-gradient(180deg,#f8f8f9,#eeeef0)", L2: "linear-gradient(180deg,#e7e7e9,#d8d8db)",
  D1: "linear-gradient(180deg,#1d1d1f,#101011)", D2: "linear-gradient(180deg,#3c3c3f,#2a2a2c)",
}
const SHADOW = {
  L: "0 40px 80px -30px rgba(0,0,0,.22), 0 12px 28px -12px rgba(0,0,0,.10)",
  D: "0 50px 100px -30px rgba(0,0,0,.75), 0 16px 36px -14px rgba(0,0,0,.5)",
  none: "none",
}
const DEVICE_SHADOW = "drop-shadow(0 30px 34px rgba(0,0,0,.28)) drop-shadow(0 8px 12px rgba(0,0,0,.18))"
// Presets for --raw. Each returns the layers of a scene for one screenshot.
const PRESETS = {
  bleed: (src, o) => [{ src, w: o.w ?? 1500, crop: o.crop, left: 110, top: 110, radius: "14px 0 0 0" }],
  "bleed-rtl": (src, o) => [{ src, w: o.w ?? 1500, crop: o.crop, left: W - 110 - (o.w ?? 1500), top: 110, radius: "0 14px 0 0" }],
  full: (src, o) => [{ src, w: o.w ?? 1040, crop: o.crop, radius: "16px" }],
  component: (src, o) => [{ src, w: o.w ?? 600, crop: o.crop, radius: "16px" }],
  band: (src, o) => [{ src, w: o.w ?? 1300, crop: o.crop, left: 120, radius: "18px 0 0 18px" }],
  rise: (src, o) => [{ src, w: o.w ?? 900, crop: o.crop, top: 150, radius: "16px 16px 0 0" }],
  phone: (src) => [{ src, w: 430, device: "iphone", left: 385, top: 130 }],
  "phone-bottom": (src) => [{ src, w: 540, device: "iphone", left: 330, top: -470 }],
  "phone-angle": (src) => [{ src, w: 880, device: "iphone", left: 260, top: 130, transform: "perspective(2400px) rotateX(38deg) rotateZ(-20deg)", origin: "0 0" }],
  ipad: (src) => [{ src, w: 980, device: "ipad", left: 250, top: 170 }],
}

const file = (...p) => path.join(here, ...p)
const url = (p) => pathToFileURL(p).href
const work = await mkdtemp(path.join(tmpdir(), "portfolio-"))
let counter = 0
const sizes = new Map()
async function size(p) {
  if (!sizes.has(p)) { const m = await sharp(p).metadata(); sizes.set(p, [m.width, m.height]) }
  return sizes.get(p)
}

async function layerHtml(layer, dark) {
  const src = file("sources", layer.src)
  const z = layer.z ?? 1
  const transform = [layer.lift != null ? `translateZ(${layer.lift}px)` : "", layer.transform ?? ""].join(" ").trim()
  if (layer.device) {
    const bezel = file("bezels", layer.device + ".webp"), aperture = file("bezels", layer.device + "-aperture.png")
    const [bw, bh] = await size(bezel), [aw, ah] = await size(aperture)
    const s = layer.w / bw
    // Cut the screenshot to the display shape here: CSS masks cannot read local files.
    const screen = path.join(work, `screen-${counter++}.png`)
    await sharp(await sharp(src).resize(aw, ah, { fit: "cover", position: "top" }).ensureAlpha().png().toBuffer())
      .composite([{ input: await sharp(aperture).ensureAlpha().png().toBuffer(), blend: "dest-in" }]).png().toFile(screen)
    return `<div style="position:absolute;left:${layer.left ?? (W - layer.w) / 2}px;top:${layer.top ?? 130}px;width:${layer.w}px;height:${bh * s}px;z-index:${z};filter:${DEVICE_SHADOW};${transform ? `transform:${transform};transform-origin:${layer.origin ?? "50% 50%"};` : ""}">
      <img src="${url(screen)}" style="position:absolute;left:${(bw - aw) / 2 * s}px;top:${(bh - ah) / 2 * s}px;width:${aw * s}px;height:${ah * s}px">
      <img src="${url(bezel)}" style="position:absolute;inset:0;width:100%;height:100%"></div>`
  }
  const [iw, ih] = await size(src)
  const [x, y, cw, ch] = layer.crop ?? [0, 0, 1, 1]
  const s = layer.w / (cw * iw), h = ch * ih * s
  const left = layer.left ?? (W - layer.w) / 2, top = layer.top ?? (H - h) / 2
  const shadow = SHADOW[layer.shadow ?? (dark ? "D" : "L")]
  return `<div style="position:absolute;overflow:hidden;left:${left}px;top:${top}px;width:${layer.w}px;height:${h}px;border-radius:${layer.radius ?? 0};box-shadow:${shadow};z-index:${z};${layer.filter ? `filter:${layer.filter};` : ""}${transform ? `transform:${transform};transform-origin:${layer.origin ?? "50% 50%"};` : ""}">
    <img src="${url(src)}" style="position:absolute;max-width:none;width:${iw * s}px;height:${ih * s}px;left:${-x * iw * s}px;top:${-y * ih * s}px"></div>`
}

async function sceneHtml(scene) {
  if (!BG[scene.bg]) throw new Error(`${scene.id}: bg must be one of ${Object.keys(BG).join(", ")}`)
  const dark = scene.bg.startsWith("D")
  let body = (await Promise.all(scene.layers.map((layer) => layerHtml(layer, dark)))).join("")
  // stageTransform tilts all layers as one plane (the layered isometric shot); "lift" raises a layer off it.
  if (scene.stageTransform) body = `<div style="position:absolute;inset:0;transform:${scene.stageTransform};transform-style:preserve-3d">${body}</div>`
  return `<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W}px;height:${H}px;overflow:hidden}</style>
    <div style="position:absolute;inset:0;overflow:hidden;background:${BG[scene.bg]}">${body}</div>`
}

function flag(args, name) {
  const i = args.indexOf("--" + name)
  return i < 0 ? undefined : args.splice(i, 2)[1]
}

const args = process.argv.slice(2)
const scenesFile = file("scenes.json")
const scenes = JSON.parse(await readFile(scenesFile, "utf8"))
const out = flag(args, "out") ?? file("../public/projects")
const raw = flag(args, "raw")
let wanted = args

if (raw) {
  const id = flag(args, "id"), project = flag(args, "project"), preset = flag(args, "preset") ?? "bleed"
  const bg = flag(args, "bg") ?? "L1", crop = flag(args, "crop")?.split(",").map(Number), w = Number(flag(args, "w")) || undefined
  if (!id || !/^[a-z0-9-]+$/.test(id)) throw new Error("--id needs a lowercase, hyphenated name")
  if (!project) throw new Error("--project needs a project id from projects.json")
  if (!PRESETS[preset]) throw new Error(`--preset must be one of ${Object.keys(PRESETS).join(", ")}`)
  const src = id + ".webp"
  await sharp(raw).webp({ lossless: true }).toFile(file("sources", src))
  const scene = { id, project, bg, layers: PRESETS[preset](src, { crop, w }) }
  const at = scenes.findIndex((item) => item.id === id)
  if (at < 0) scenes.push(scene); else scenes[at] = scene
  await writeFile(scenesFile, "[\n" + scenes.map((item) => "  " + JSON.stringify(item)).join(",\n") + "\n]\n")
  wanted = [id]
}

const todo = scenes.filter((scene) => !wanted.length || wanted.includes(scene.id) || wanted.includes(scene.project))
if (!todo.length) throw new Error("No scene matches " + wanted.join(", "))
await mkdir(out, { recursive: true })
const browser = await openBrowser()
try {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 })
  for (const scene of todo) {
    const html = path.join(work, scene.id + ".html")
    await writeFile(html, await sceneHtml(scene))
    await page.goto(url(html))
    await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode().catch(() => {}))))
    const shot = await page.screenshot()
    await sharp(shot).webp({ quality: 92, effort: 6 }).toFile(path.join(out, scene.id + ".webp"))
    await sharp(shot).resize({ width: 800 }).webp({ quality: 88, effort: 6 }).toFile(path.join(out, scene.id + "-thumb.webp"))
    console.log(scene.id)
  }
} finally {
  await browser.close()
  await rm(work, { recursive: true, force: true })
}

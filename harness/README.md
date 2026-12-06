# Portfolio image harness

Makes the product shots in the build page gallery from real screenshots.

| File | What it is |
| --- | --- |
| `gallery.json` | The shots the site shows, in display order. Each has an `id`, a `project` and a bilingual `label`. |
| `projects.json` | One entry per project: repo and bilingual `title`. The title is the name shown under each image. |
| `scenes.json` | The recipe for every shot: background and layers. |
| `sources/` | Raw screenshots, lossless WebP. |
| `shoot.mjs` | Takes a raw screenshot of a running app or site. |
| `render.mjs` | Composes scenes into `public/projects/<id>.webp` (2400 x 1920) and `<id>-thumb.webp` (800 x 640). |
| `capture.mjs`, `fixtures/` | The older recipe-based capture with demo-data fixtures. Still works for the projects that list `sources` in `projects.json`. |

Setup, once: `npm ci --prefix harness`. It uses desktop Chrome; set `CHROME_PATH` for another Chromium.

## House style

These rules came from the owner. Follow them for every shot.

- Background is a neutral gray gradient only: `L1` near-white, `L2` light gray, `D1` near-black, `D2` graphite. No color, pattern, grid or grain.
- No borders, outlines, glass frames or browser chrome. The UI sits on the canvas with a soft shadow at most.
- Real UI only, captured from the running product with believable demo data. Never redraw or invent a screen.
- One idea per image, sharp at full size. Capture at 3x so crops stay crisp, and never enlarge a small screenshot: show it smaller instead.
- Put light UI on `L2` or a dark background, and dark UI on `L1`, so the edge reads without a border.
- Pick the shot type that suits the subject:

| Preset | Shot | Use it for |
| --- | --- | --- |
| `bleed` / `bleed-rtl` | App window zoomed in, running off the right (or left) and bottom edges | A whole screen: dashboard, list, settings page |
| `full` | Whole page centered with space around it | Login, onboarding, landing hero |
| `component` | One block or component centered with lots of empty space | A dialog, card, chart, form, command palette |
| `band` | A wide strip running off the right edge | A table, a row of cards |
| `rise` | A tall block rising from the bottom edge | Long pages, pricing tables, lists |
| `phone`, `phone-bottom`, `phone-angle`, `ipad` | Device, whole, cropped to its bottom, or as an angled close-up | Mobile screens and mobile web |

Three more looks need hand-written layers in `scenes.json`: several components side by side (see `arabic-ui`), a floating card over a zoomed table (see `deer-table`), and the dark layered isometric shot (see `deer-layers`, which uses `stageTransform` and per-layer `lift`).

## Workflow 1: "check this repo and update the shots"

1. Get the project running locally in a temporary checkout, in its demo mode or with sample data. Never use real customer data or real credentials. Notes for projects already done:
   - Deer (`Moeen-System/App`): `VITE_API_MODE=demo npx vite apps/web`. Set `moeen.prefs` and `moeen.session` in local storage to choose language, theme and signed-in state.
   - Dental Trek: run the Flask backend with its seeded database and the Next.js frontend, then sign in with the seeded demo admin.
   - Onqoud (`anashamad9/oq`): `npm run build && npm start`; set session storage `onqoud-session` to `active`, local storage `onqoud-theme` to `"dark"` or `"light"`.
   - Mehna: the landing, pricing and sign-in pages render without Supabase keys; the signed-in app needs them.
2. Look through the product first and list the pages worth showing: main screens, then login, onboarding, settings, empty and detail states, dialogs, mobile.
3. Shoot each one at 3x:

   ```sh
   npm --prefix harness run shoot -- http://localhost:3000/app/sales onqoud-sales --session '{"onqoud-session":"active"}'
   npm --prefix harness run shoot -- http://localhost:3000/ onqoud-landing --full --scale 2
   npm --prefix harness run shoot -- http://localhost:3000/ onqoud-mobile --mobile
   ```

   Options: `--dark`, `--full`, `--mobile`, `--w`, `--h`, `--scale`, `--selector "css"`, `--wait "text"`, `--local '{...}'`, `--session '{...}'`.
4. Open each screenshot and decide the shot type and the crop. A crop is `[x, y, width, height]` as fractions of the screenshot.
5. Add the scene (see below), render it, and look at the result at full size and at thumbnail size before keeping it.
6. Make more than you need, show the owner, and add only the approved ones to `gallery.json`.

## Workflow 2: the owner shares raw screenshots

One command turns a screenshot into a scene, saves it in `scenes.json` and renders it:

```sh
npm --prefix harness run render -- --raw ~/Desktop/shot.png --id deer-billing --project deer --preset component --bg L2 --crop 0.26,0.27,0.63,0.49 --w 900
```

`--preset` is one of the presets above (default `bleed`), `--bg` one of `L1 L2 D1 D2` (default `L1`), `--crop` and `--w` are optional. If the screenshot is small (under about 1500 px wide), prefer `component` or `full` with a modest `--w` so it is not enlarged. Then add the shot to `gallery.json`.

## Scenes

```json
{"id": "deer-task", "project": "deer", "bg": "D1", "layers": [
  {"src": "d3-sheet-en-dark.webp", "w": 460, "crop": [0.766, 0, 0.234, 0.53], "radius": "16px", "shadow": "D"}
]}
```

The canvas is 1200 x 960 CSS pixels, exported at 2x. Layer fields: `src` (file in `sources/`), `w` (width on the canvas), `crop`, `left` and `top` (omit either to center on that axis), `radius` (CSS, per corner if needed), `shadow` (`L`, `D` or `none`; defaults to match the background), `z`, `transform` and `origin`, `filter`, `device` (`iphone` or `ipad`, fits the screenshot into the bezel in `bezels/`). Scene fields: `stageTransform` tilts all layers as one plane and each layer's `lift` raises it off that plane.

```sh
npm --prefix harness run render                 # everything
npm --prefix harness run render -- deer         # one project, or list shot ids
npm --prefix harness run render -- --out /tmp/drafts
```

## Gallery and project names

Add a line to `gallery.json` for each approved shot, in the order the site should show them: `{"id": "deer-task", "project": "deer", "label": {"en": "Task details", "ar": "تفاصيل المهمة"}}`. The site shows the project's `title` from `projects.json` as the name of each image, in the carousel and in the See all grid, and uses the label in the alt text. A new project needs an entry in `projects.json` with `id`, `repo` and a bilingual `title`. Keep the same project from sitting next to itself when the order is meant to look random.

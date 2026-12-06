export async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("moeen.prefs", JSON.stringify({ state: { locale: "en", theme: "dark", layout: "edge-to-edge" } }))
    localStorage.setItem("moeen.session", JSON.stringify({ state: { status: "signed-in", onboarding: false } }))
  })
}

export async function compose(page) {
  await page.getByRole("radio", { name: "Board", exact: true }).click()
  await page.locator("[data-page-content] article").filter({ hasText: "APP-144" }).click()
  const record = page.locator("[data-sheet-record]:visible").first()
  await record.waitFor()
  await record.evaluate((node) => {
    const panel = document.createElement("section")
    panel.id = "portfolio-task"
    panel.style.cssText = "position:fixed;inset:0 auto auto 0;width:480px;z-index:2147483647;background:var(--background);color:var(--foreground);overflow:hidden"
    panel.append(document.querySelector("[data-sheet-header]").cloneNode(true), node.cloneNode(true))
    document.body.append(panel)
  })
}

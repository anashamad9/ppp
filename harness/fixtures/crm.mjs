export async function prepare(page) {
  await page.route("**/api/**", (route) => {
    const pathname = new URL(route.request().url()).pathname
    const brands = ["Olive Studio", "Cedar Press", "North Market", "Palm Works", "Atlas Paper"]
    const leads = brands.map((name, i) => ({
      id: String(i + 1),
      name,
      status: i % 2 ? "Negotiation" : "Closed/Won",
    }))
    const rows = brands.map((name, i) => ({
      name,
      revenue: [1250, 840, 730, 620, 450][i],
      orders: 34 - 4 * i,
    }))
    const data = pathname.endsWith("/leads")
      ? leads
      : pathname.endsWith("/analytics")
        ? { rows }
        : { id: "demo" }
    return route.fulfill({ json: { data } })
  })
}

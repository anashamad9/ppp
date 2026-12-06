export async function prepare(page) {
  await page.route("**/api/**", (route) => {
    const url = new URL(route.request().url())
    const payouts = [55, 72, 62, 98, 84, 125, 107, 142, 124, 156, 139, 178]
    const rows = payouts.map((payout, i) => ({
      date: "2026-04-" + String(i + 1).padStart(2, "0"),
      payout,
      orders: 10 + i,
      sales: payout * 5,
    }))
    const payloads = {
      "/api/session": {
        actor: {
          id: "demo",
          kind: "partner",
          first_name: "Lina",
          last_name: "Noor",
          email: "lina@example.test",
        },
      },
      "/api/payments": { available: 1140, pending: 240, reserved: 60, paid: 910 },
      "/api/announcements": {
        rows: [
          {
            id: "demo",
            title: "April campaign is ready",
            description: "New offers for the spring collection.",
            category: "Marketplace",
            created_at: "2026-04-12",
          },
        ],
      },
    }
    const analytics = {
      stats: {
        current: { orders: 145, payout: 920, sales: 5670, approved: 108, pending: 32, rejected: 5 },
      },
      timeline: { rows },
      breakdown: {
        rows: ["Cedar Studio", "Olive Market", "North Supply"].map((label, i) => ({
          label,
          payout: 420 - i * 95,
          orders: 35 - i * 9,
        })),
      },
    }
    return route.fulfill({
      json: payloads[url.pathname] ?? analytics[url.searchParams.get("mode")] ?? {},
    })
  })
}

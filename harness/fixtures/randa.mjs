export async function prepare(page) {
  const forms = ["Discovery Session", "Workshop Enrollment"].map((name, i) => ({
    id: "form-" + (i + 1),
    name,
    isPublished: true,
    fields: [],
    workflow: {},
  }))
  await page.route("**/api/platform/state", (route) =>
    route.fulfill({
      json: {
        state: { forms, pageLinks: [], submissions: [], adminUsers: [], metaIntegration: {} },
        isAdmin: false,
      },
    }),
  )
}

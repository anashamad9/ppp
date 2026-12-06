const names = ["Lina Noor", "Zaid Rami", "Dana Sami", "Tala Faris", "Omar Zaki", "Sara Naji"]
export async function prepare(page) {
  await page.addInitScript(() => localStorage.setItem("dental_trek_token", "portfolio-local-demo"))
  await page.route("**/api/**", async (route) => {
    const path = new URL(route.request().url()).pathname.slice(4)
    const doctor = {
      id: 8,
      firstName: "Noor",
      lastName: "Sami",
      userRole: "doctor",
      organizationType: "clinic",
      email: "noor@example.test",
      clinicId: 1,
      status: "active",
    }
    const records = names.map((name, i) => ({
      patientId: 1041 + i,
      name,
      assignedDoctor: 8,
      assignedDoctorName: "Dr. Noor Sami",
      numberOfActiveCases: [2, 1, 3, 1, 2, 1][i],
      sex: i % 2 ? "Male" : "Female",
      email: `patient${i + 1}@example.test`,
      dob: `199${i}-04-12`,
    }))
    const responses = {
      "/auth/me": { user: doctor, organization: { type: "clinic", name: "Olive Demo Clinic" } },
      "/workspace/reset-status": {
        generation: 1,
        versions: { cases: 1, workflows: 1, services: 1, packages: 1 },
      },
      "/chat/notifications": {
        entries: [],
        totalUnread: 0,
        unreadCaseCount: 0,
        unreadByCase: {},
        lastReadByCase: {},
      },
      "/patients": { patients: records },
      "/users": { users: [doctor] },
    }
    await route.fulfill({ json: responses[path] ?? { notifications: [], cases: [], count: 0 } })
  })
}

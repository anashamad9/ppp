export async function prepare(page) {
  await page.addInitScript(() => {
    const summary = {
      ar: "بيانات تجريبية لحملة التوعية بالقراءة الرقمية.",
      en: "Demo data for a digital reading campaign.",
    }
    const segments = ["الطلبة", "المعلّمون", "الأسر"].map((nameAr, i) => ({
      id: "s" + i,
      nameAr,
      name: ["Students", "Teachers", "Families"][i],
      share: [42, 23, 35][i],
      sharingTendency: "MEDIUM",
      verificationTendency: "HIGH",
      sourceSensitivity: "MEDIUM",
      officialTrust: "HIGH",
      messageFatigue: "LOW",
    }))
    const messages = ["اقرأ اليوم", "دقيقة للقراءة", "شارك كتاباً"].map((label, i) => ({
      id: "m" + i,
      label,
      text: label,
      clarity: 70 + i * 5,
      audienceFit: 65 + i * 6,
      trust: 82,
      expectedInteraction: 68,
      risk: 12,
      verificationIntent: 75,
    }))
    const scenarios = ["المدرسة", "المكتبة", "المنزل"].map((nameAr, i) => ({
      id: "c" + i,
      nameAr,
      name: ["School", "Library", "Home"][i],
      amplification: 0.8 + i * 0.1,
      formality: 0.8,
      riskModifier: i,
    }))
    const trends = [1, 2, 3, 4, 5, 6].map((i) => ({
      week: "أسبوع " + i,
      misinformation: 20 - i,
      fakeNews: 12 - i,
      sourceVerification: 38 + i * 4,
      officialSources: 55 + i * 2,
      trust: 62 + i * 3,
    }))
    const data = {
      sourceName: "demo.csv",
      generatedAt: "2026-04-12",
      recordCount: 240,
      summary,
      concerns: [],
      emergingTopics: [],
      signals: [],
      segments,
      messages,
      scenarios,
      trends,
      recommendation: summary,
      confidence: 82,
    }
    localStorage.setItem("sgc-live-intelligence-data-v1", JSON.stringify({ data }))
  })
}

export async function prepare(page) {
  await page.addInitScript(() => {
    const lines = [
      "TransactionID,AccountID,TransactionAmount,TransactionDate,TransactionType,Location,Channel,TransactionDuration,LoginAttempts",
    ]
    for (let i = 0; i < 24; i++) {
      lines.push(
        `DEMO-${1010 + i},AC-${81 + i},${[145, 690, 340, 90, 210][i % 5]},2026-04-${10 + ((i * i + i) % 7)}T09:30:00,Transfer,Amman,Web,${30 + i * 5},${1 + (i % 3)}`,
      )
    }
    localStorage.setItem("noise_reducer_csv", lines.join("\n"))
  })
}

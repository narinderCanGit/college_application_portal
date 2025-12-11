// Fake AI service to simulate async markdown responses
export async function askAI(prompt: string) {
  // simple simulated markdown answer with a small delay
  await new Promise((res) => setTimeout(res, 900 + Math.random() * 800))
  return `**Answer**\n\nYou asked: \`${prompt}\`.\n\n- Tip 1: Start early.\n- Tip 2: Double-check transcripts (PDF required).\n\nIf you want, type \`preview application\` to see a sample.`
}

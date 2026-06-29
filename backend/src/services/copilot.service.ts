export async function askCopilot(transcript: string, question: string) {
  const prompt = `
You are an AI therapist copilot assisting a licensed therapist.

Current therapy transcript:
"""
${transcript || "No transcript yet."}
"""

Therapist question:
"""
${question}
"""

Answer briefly and practically.
Rules:
- Do not diagnose.
- Do not invent facts.
- Give therapist-facing guidance.
- If asked "what should I ask next", give 3 follow-up questions.
- Keep answer under 150 words.
`;

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama3.2:3b",
      prompt,
      stream: false,
      options: {
        temperature: 0.3,
      },
    }),
  });

  const data = await response.json();

  return {
    answer: data.response,
  };
}
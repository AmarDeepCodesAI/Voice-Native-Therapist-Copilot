export async function analyzeWithOllama(transcript: string) {
const prompt = `
You are an AI clinical copilot assisting a licensed therapist.

Your task is NOT to repeat the transcript.
Analyze the transcript and generate helpful clinical insights.

Return ONLY valid JSON.
No markdown. No explanation.

Transcript:
"""
${transcript}
"""

Return JSON:
{
  "summary": "Clinical summary in 1-2 sentences. Do not copy the transcript.",
  "risk": {
    "level": "Low",
    "confidence": 90,
    "reason": "Explain risk based on transcript."
  },
  "suggestions": [
    {
      "title": "Specific therapist suggestion",
      "text": "Actionable follow-up question or observation.",
      "confidence": 90
    },
    {
      "title": "Specific therapist suggestion",
      "text": "Actionable follow-up question or observation.",
      "confidence": 85
    },
    {
      "title": "Specific therapist suggestion",
      "text": "Actionable follow-up question or observation.",
      "confidence": 80
    }
  ],
  "observations": {
    "mood": "Anxious / Calm / Low / Unknown",
    "sleep": "Poor / Normal / Unknown",
    "stressors": ["Work pressure"],
    "riskSignals": ["No self-harm mentioned"],
    "clinicalFocus": ["Sleep hygiene", "Stress management"]
  }
}

Rules:
- Do not repeat the transcript as summary.
- Summary should infer symptoms, concerns, or themes.
- Suggestions must be therapist-facing.
- If transcript mentions suicide, self-harm, abuse, violence, or crisis, risk level must be High.
- Risk level must be Low, Medium, or High.
- observations must always be included.
- If information is not available, use "Unknown" or empty arrays.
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

  try {
    return JSON.parse(data.response);
  } catch {
    console.log("Invalid Ollama JSON:", data.response);

    return {
      summary: "Could not parse AI response.",
      risk: {
        level: "Low",
        confidence: 50,
        reason: "Fallback response because AI returned invalid JSON.",
      },
      suggestions: [
        {
          title: "Continue assessment",
          text: "Ask the patient to share more details.",
          confidence: 50,
        },
      ],
    };
  }
}
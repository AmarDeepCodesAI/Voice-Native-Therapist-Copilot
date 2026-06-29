const API_URL = "http://localhost:5000";

export async function analyzeTranscript(transcript: string) {
  const response = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ transcript }),
  });

  if (!response.ok) {
    throw new Error("Analysis failed");
  }

  return await response.json();
}
export async function askTherapistCopilot(
  transcript: string,
  question: string
) {
  const response = await fetch("http://localhost:5000/api/copilot", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      transcript,
      question,
    }),
  });

  if (!response.ok) {
    throw new Error("Copilot request failed");
  }

  return response.json();
}

export async function saveSession(data: any) {
  const response = await fetch("http://localhost:5000/api/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}
export async function getSessions() {
  const response = await fetch("http://localhost:5000/api/sessions");

  if (!response.ok) {
    throw new Error("Failed to fetch sessions");
  }

  return response.json();
}

export async function updateSessionNotes(
  sessionId: string,
  therapistNotes: string
) {
  const response = await fetch(
    `http://localhost:5000/api/sessions/${sessionId}/notes`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ therapistNotes }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update notes");
  }

  return response.json();
}
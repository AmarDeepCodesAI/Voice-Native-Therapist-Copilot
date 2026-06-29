import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { analyzeWithOllama } from "./services/ollama.service";
import { askCopilot } from "./services/copilot.service";
import {
  saveSession,
  getSessions,
  getSessionById,
} from "./services/session.service";
import { updateSessionNotes } from "./services/session.service";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "Theris Therapist Copilot API",
  });
});

app.post("/api/analyze", (req: Request, res: Response) => {
  const { transcript } = req.body;

  if (!transcript) {
    return res.status(400).json({ message: "Transcript is required" });
  }

  const text = transcript.toLowerCase();

  const sleepConcern =
    text.includes("sleep") || text.includes("not sleeping") || text.includes("insomnia");

  const anxietyConcern =
    text.includes("stress") ||
    text.includes("anxiety") ||
    text.includes("pressure") ||
    text.includes("panic");

  const highRisk =
    text.includes("suicide") ||
    text.includes("kill myself") ||
    text.includes("self harm") ||
    text.includes("don't want to live");

  const riskLevel = highRisk ? "High" : anxietyConcern ? "Medium" : "Low";

  return res.json({
    summary: anxietyConcern
      ? "Patient reports stress or anxiety-related concerns. Therapist should explore triggers, sleep pattern and coping strategies."
      : "Session transcript captured. Continue monitoring patient concerns.",

    risk: {
      level: riskLevel,
      confidence: highRisk ? 96 : anxietyConcern ? 86 : 91,
      reason: highRisk
        ? "Transcript contains possible self-harm related language."
        : anxietyConcern
        ? "Transcript contains stress, pressure or anxiety-related language."
        : "No immediate safety concern detected.",
    },

    clinicalObservations: {
  mood: anxietyConcern ? "Anxious" : "Calm",
  sleep: sleepConcern ? "Poor" : "Normal",
  stressors: anxietyConcern ? ["Work Pressure"] : [],
  riskSignals: highRisk ? ["Self-harm language"] : [],
  clinicalFocus: sleepConcern
    ? ["Sleep Hygiene", "Stress Management"]
    : ["General Follow-up"],

  emotion: anxietyConcern ? "Anxious" : "Neutral",
  sentiment: anxietyConcern ? "Negative" : "Stable",
  stressScore: anxietyConcern ? 78 : 22,
  sleepConcern: sleepConcern ? "Detected" : "Not detected",
  depressionIndicators: highRisk ? "Severe" : anxietyConcern ? "Mild" : "None",
},
soapNotes: {
  subjective: anxietyConcern
    ? "Patient reports stress, work pressure, anxiety symptoms and sleep difficulty."
    : "Patient shared general concerns during the session.",

  objective: sleepConcern
    ? "Sleep disturbance reported. Patient appears to describe ongoing stress-related symptoms."
    : "Speech content is coherent. No major clinical warning signs detected.",

  assessment: highRisk
    ? "High-risk language detected. Immediate clinical safety assessment is recommended."
    : anxietyConcern
    ? "Presentation suggests anxiety-related distress with mild depressive indicators."
    : "Current presentation appears stable with low immediate risk.",

  plan: highRisk
    ? [
        "Conduct immediate safety assessment.",
        "Ask direct self-harm and suicide risk questions.",
        "Escalate according to clinical protocol.",
      ]
    : [
        "Explore anxiety triggers.",
        "Discuss sleep hygiene.",
        "Introduce CBT-based coping strategy.",
        "Follow up on mood, appetite and energy.",
      ],
},

    keywords: [
      sleepConcern && "sleep",
      sleepConcern && "not sleeping",
      anxietyConcern && "stress",
      anxietyConcern && "pressure",
      anxietyConcern && "anxiety",
      highRisk && "don't want to live",
      highRisk && "self harm",
    ].filter(Boolean),

    suggestions: [
      sleepConcern && { title: "Explore sleep pattern", confidence: 92 },
      anxietyConcern && { title: "Assess anxiety triggers", confidence: 88 },
      { title: "Check appetite and energy", confidence: 81 },
    ].filter(Boolean),
  });
});


app.post("/api/copilot", async (req, res) => {
  try {
    const { transcript, question } = req.body;

    if (!question) {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    const result = await askCopilot(transcript, question);

    return res.json(result);
  } catch (error) {
    console.error("Copilot error:", error);

    return res.status(500).json({
      message: "Failed to get copilot response",
    });
  }
});

app.post("/api/sessions", (req, res) => {
  const { transcript, summary, risk, suggestions, observations, duration } =
    req.body;

  if (!transcript) {
    return res.status(400).json({
      message: "Transcript is required",
    });
  }

  const session = saveSession({
    transcript,
    summary,
    risk,
    suggestions,
    observations,
    duration,
  });

  return res.json(session);
});

app.get("/api/sessions", (_req, res) => {
  return res.json(getSessions());
});

app.get("/api/sessions/:id", (req, res) => {
  const session = getSessionById(req.params.id);

  if (!session) {
    return res.status(404).json({
      message: "Session not found",
    });
  }

  return res.json(session);
});

app.patch("/api/sessions/:id/notes", (req, res) => {
  const { therapistNotes } = req.body;

  const updatedSession = updateSessionNotes(
    req.params.id,
    therapistNotes || ""
  );

  if (!updatedSession) {
    return res.status(404).json({
      message: "Session not found",
    });
  }

  return res.json(updatedSession);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
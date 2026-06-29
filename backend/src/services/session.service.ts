import fs from "fs";
import path from "path";

const filePath = path.join(__dirname, "../../data/sessions.json");

export type TherapySession = {
  id: string;
  createdAt: string;
  duration: number;
  transcript: string;
  summary?: string;
  risk?: any;
  suggestions?: any[];
  observations?: any;
  therapistNotes?: string;
};

function readSessions(): TherapySession[] {
  if (!fs.existsSync(filePath)) return [];

  const data = fs.readFileSync(filePath, "utf-8");

  return data ? JSON.parse(data) : [];
}

function writeSessions(sessions: TherapySession[]) {
  fs.writeFileSync(filePath, JSON.stringify(sessions, null, 2));
}

export function saveSession(session: Omit<TherapySession, "id" | "createdAt">) {
  const sessions = readSessions();

  const newSession: TherapySession = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...session,
  };

  sessions.unshift(newSession);
  writeSessions(sessions);

  return newSession;
}

export function getSessions() {
  return readSessions();
}

export function getSessionById(id: string) {
  return readSessions().find((session) => session.id === id);
}

export function updateSessionNotes(id: string, therapistNotes: string) {
  const sessions = readSessions();

  const sessionIndex = sessions.findIndex((session) => session.id === id);

  if (sessionIndex === -1) {
    return null;
  }

  sessions[sessionIndex].therapistNotes = therapistNotes;

  writeSessions(sessions);

  return sessions[sessionIndex];
}
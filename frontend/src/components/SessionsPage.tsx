import { useEffect, useState } from "react";
import { CalendarDays, Clock, FileText, ShieldCheck } from "lucide-react";
import { getSessions, updateSessionNotes } from "../services/api";

type Session = {
  id: string;
  createdAt: string;
  duration: number;
  transcript: string;
  summary?: string;
  risk?: {
    level: string;
    confidence: number;
    reason: string;
  };
  suggestions?: any[];
  observations?: any;
  therapistNotes?: string;
};

export default function SessionsPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [notes, setNotes] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    const data = await getSessions();
    setSessions(data);

    if (data.length > 0 && !selectedSession) {
      setSelectedSession(data[0]);
      setNotes(data[0].therapistNotes || "");
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  const formatDuration = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}m ${sec}s`;
  };

  const getRiskClass = (level?: string) => {
    if (level === "High") return "risk-chip high";
    if (level === "Medium") return "risk-chip medium";
    return "risk-chip low";
  };

  const handleSelectSession = (session: Session) => {
    setSelectedSession(session);
    setNotes(session.therapistNotes || "");
  };

  const handleSaveNotes = async () => {
    if (!selectedSession) return;

    setSavingNotes(true);

    try {
      const updated = await updateSessionNotes(selectedSession.id, notes);

      setSelectedSession(updated);

      setSessions((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );

      alert("Notes saved successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to save notes");
    } finally {
      setSavingNotes(false);
    }
  };

  return (
    <div className="sessions-page">
      <div className="sessions-header">
        <div>
          <h1>Therapy Sessions</h1>
          <p>Review saved therapy transcripts, summaries, risks and insights.</p>
        </div>

        <span>{sessions.length} Sessions</span>
      </div>

      <div className="sessions-layout">
        <div className="sessions-list">
          {sessions.length === 0 ? (
            <div className="card empty-session">No saved sessions yet.</div>
          ) : (
            sessions.map((session) => (
              <div
                className={`session-card ${
                  selectedSession?.id === session.id ? "active" : ""
                }`}
                key={session.id}
                onClick={() => handleSelectSession(session)}
              >
                <div className="session-card-top">
                  <span className={getRiskClass(session.risk?.level)}>
                    {session.risk?.level || "Low"} Risk
                  </span>

                  <span className="session-date">
                    <CalendarDays size={14} />
                    {formatDate(session.createdAt)}
                  </span>
                </div>

                <h3>{session.summary || "No summary available"}</h3>

                <p>
                  {session.transcript.slice(0, 120)}
                  {session.transcript.length > 120 ? "..." : ""}
                </p>

                {session.therapistNotes && (
                  <p className="session-note-preview">
                    Note: {session.therapistNotes.slice(0, 80)}
                    {session.therapistNotes.length > 80 ? "..." : ""}
                  </p>
                )}

                <div className="session-meta">
                  <span>
                    <Clock size={14} />
                    {formatDuration(session.duration || 0)}
                  </span>

                  <span>
                    <ShieldCheck size={14} />
                    {session.risk?.confidence || 0}%
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="session-detail">
          {selectedSession ? (
            <div className="card">
              <div className="detail-title">
                <FileText size={20} />
                <div>
                  <h2>Session Details</h2>
                  <p>{formatDate(selectedSession.createdAt)}</p>
                </div>
              </div>

              <div className="detail-block">
                <h3>Transcript</h3>
                <p>{selectedSession.transcript}</p>
              </div>

              <div className="detail-block">
                <h3>AI Summary</h3>
                <p>{selectedSession.summary || "No summary available."}</p>
              </div>

              <div className="detail-block">
                <h3>Therapist Notes</h3>

                <textarea
                  className="notes-textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add private therapist notes for this session..."
                  rows={5}
                />

                <button
                  className="notes-save-btn"
                  onClick={handleSaveNotes}
                  disabled={savingNotes}
                >
                  {savingNotes ? "Saving..." : "Save Notes"}
                </button>
              </div>

              <div className="detail-block">
                <h3>Risk Assessment</h3>
                <p>
                  <strong>{selectedSession.risk?.level || "Low"} Risk</strong>{" "}
                  — {selectedSession.risk?.reason || "No risk reason saved."}
                </p>
              </div>

              <div className="detail-block">
                <h3>Suggestions</h3>

                {selectedSession.suggestions?.length ? (
                  selectedSession.suggestions.map((item, index) => (
                    <p key={index}>
                      <strong>{item.title}</strong>: {item.text}
                    </p>
                  ))
                ) : (
                  <p>No suggestions saved.</p>
                )}
              </div>

              <div className="detail-block">
                <h3>Clinical Observations</h3>

                <p>
                  <strong>Mood:</strong>{" "}
                  {selectedSession.observations?.mood || "Unknown"}
                </p>

                <p>
                  <strong>Sleep:</strong>{" "}
                  {selectedSession.observations?.sleep || "Unknown"}
                </p>

                {selectedSession.observations?.stressors?.length > 0 && (
                  <p>
                    <strong>Stressors:</strong>{" "}
                    {selectedSession.observations.stressors.join(", ")}
                  </p>
                )}

                {selectedSession.observations?.clinicalFocus?.length > 0 && (
                  <p>
                    <strong>Clinical Focus:</strong>{" "}
                    {selectedSession.observations.clinicalFocus.join(", ")}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="card empty-session">
              Select a session to view details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
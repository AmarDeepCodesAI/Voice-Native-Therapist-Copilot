import { Brain, ShieldAlert, Moon, Activity } from "lucide-react";

type AITimelineProps = {
  transcript: string;
  risk?: {
    level: string;
  };
};

export default function AITimeline({ transcript, risk }: AITimelineProps) {
  const text = transcript.toLowerCase();

  const events = [
    text.includes("sleep") || text.includes("not sleeping")
      ? {
          icon: <Moon size={16} />,
          title: "Sleep concern detected",
          desc: "Patient mentioned difficulty with sleep.",
          time: "Live",
        }
      : null,

    text.includes("stress") || text.includes("anxiety") || text.includes("pressure")
      ? {
          icon: <Activity size={16} />,
          title: "Anxiety trigger detected",
          desc: "Stress or pressure-related language detected.",
          time: "Live",
        }
      : null,

    risk?.level === "High"
      ? {
          icon: <ShieldAlert size={16} />,
          title: "High risk alert",
          desc: "Potential safety concern detected in transcript.",
          time: "Live",
        }
      : null,

    transcript
      ? {
          icon: <Brain size={16} />,
          title: "AI analysis updated",
          desc: "Suggestions, risk and summary refreshed.",
          time: "Live",
        }
      : null,
  ].filter(Boolean);

  return (
    <div className="ai-timeline-card">
      <h3>Live AI Timeline</h3>

      {events.length === 0 ? (
        <p className="empty-text">AI events will appear during the session.</p>
      ) : (
        <div className="timeline-list">
          {events.map((event: any, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-icon">{event.icon}</div>
              <div>
                <div className="timeline-title-row">
                  <strong>{event.title}</strong>
                  <span>{event.time}</span>
                </div>
                <p>{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
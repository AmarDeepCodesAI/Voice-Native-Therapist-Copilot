import { Clock, Radio } from "lucide-react";

type Props = {
  isListening: boolean;
  seconds: number;
  onSessionToggle: () => void;
};

export default function Header({ isListening, seconds, onSessionToggle }: Props) {
  const formatTime = (totalSeconds: number) => {
    const min = Math.floor(totalSeconds / 60);
    const sec = totalSeconds % 60;

    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <header className="header">
      <div>
        <h1>Voice-Native Therapist Copilot</h1>
        <p>Real-time therapy session intelligence</p>
      </div>

      <div className="header-actions">
        <div className="session-pill">
          <Radio size={16} />
          <span>{isListening ? "LIVE" : "IDLE"}</span>
        </div>

        <div className="timer-pill">
          <Clock size={16} />
          <span>{formatTime(seconds)}</span>
        </div>

        <button className="primary-btn" onClick={onSessionToggle}>
          {isListening ? "Stop Session" : "Start Session"}
        </button>
      </div>
    </header>
  );
}
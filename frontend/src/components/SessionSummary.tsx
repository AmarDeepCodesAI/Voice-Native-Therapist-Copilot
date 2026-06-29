import { ClipboardList } from "lucide-react";

type Props = {
  transcript: string;
  summary?: string;
};

export default function SessionSummary({ transcript, summary }: Props) {
  return (
    <div className="card">
      <div className="section-title">
        <ClipboardList size={18} />
        <h2>Live Summary</h2>
      </div>

      <div className="summary-block">
        <h3>AI Summary</h3>
        <p>
          {summary ||
            (transcript
              ? "Analyzing transcript..."
              : "Summary will appear after the session starts.")}
        </p>
      </div>

      <div className="summary-block">
        <h3>Transcript Preview</h3>
        <p>
          {transcript
            ? transcript.slice(0, 160) + "..."
            : "No transcript yet."}
        </p>
      </div>
    </div>
  );
}
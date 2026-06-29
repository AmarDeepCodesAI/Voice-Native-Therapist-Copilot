import { ShieldCheck } from "lucide-react";

type Risk = {
  level: string;
  confidence: number;
  reason: string;
};

type Props = {
  risk?: Risk;
};

export default function RiskCard({ risk }: Props) {
  const data = risk || {
    level: "Low",
    confidence: 91,
    reason: "No immediate safety concern detected.",
  };

  return (
    <div className="card risk-card">
      <div className="section-title">
        <ShieldCheck size={18} />
        <h2>Risk Assessment</h2>
      </div>

      <div className="risk-badge">{data.level.toUpperCase()} RISK</div>

      <p>{data.reason}</p>

      <div className="confidence">
        <span>Confidence</span>
        <strong>{data.confidence}%</strong>
      </div>

      <div className="progress">
        <div style={{ width: `${data.confidence}%` }}></div>
      </div>
    </div>
  );
}
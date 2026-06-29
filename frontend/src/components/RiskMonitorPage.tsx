import { AlertTriangle, ShieldCheck, HeartPulse, Clock } from "lucide-react";

const alerts = [
  {
    patient: "Michael Scott",
    level: "High",
    reason: "Self-harm related language detected",
    time: "10:42 PM",
    status: "Needs Review",
  },
  {
    patient: "Emma Watson",
    level: "Medium",
    reason: "Increased anxiety and sleep disturbance",
    time: "09:18 PM",
    status: "Monitoring",
  },
  {
    patient: "John Doe",
    level: "Low",
    reason: "No immediate safety concern detected",
    time: "08:35 PM",
    status: "Stable",
  },
];

export default function RiskMonitorPage() {
  return (
    <div className="risk-page">
      <div className="page-header">
        <div>
          <h1>Risk Monitor</h1>
          <p>Track patient safety signals and clinical risk alerts.</p>
        </div>
      </div>

      <div className="risk-stats">
        <div className="risk-stat high">
          <AlertTriangle size={22} />
          <div>
            <p>High Risk</p>
            <h2>1</h2>
          </div>
        </div>

        <div className="risk-stat medium">
          <HeartPulse size={22} />
          <div>
            <p>Medium Risk</p>
            <h2>1</h2>
          </div>
        </div>

        <div className="risk-stat low">
          <ShieldCheck size={22} />
          <div>
            <p>Low Risk</p>
            <h2>1</h2>
          </div>
        </div>

        <div className="risk-stat">
          <Clock size={22} />
          <div>
            <p>Pending Review</p>
            <h2>2</h2>
          </div>
        </div>
      </div>

      <div className="risk-alert-list">
        {alerts.map((alert) => (
          <div className="risk-alert-card" key={alert.patient}>
            <div>
              <span className={`risk-badge ${alert.level.toLowerCase()}`}>
                {alert.level}
              </span>
              <h3>{alert.patient}</h3>
              <p>{alert.reason}</p>
            </div>

            <div className="risk-meta">
              <strong>{alert.time}</strong>
              <span>{alert.status}</span>
              <button>Review Case</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
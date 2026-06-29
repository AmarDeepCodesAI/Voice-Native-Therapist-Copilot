import { UserRound } from "lucide-react";

export default function PatientHistory() {
  return (
    <div className="card">
      <div className="section-title">
        <UserRound size={18} />
        <h2>Patient Profile</h2>
      </div>

      <div className="patient-profile">
        <div className="avatar">JD</div>
        <div>
          <h3>John Doe</h3>
          <p>29 years · Returning patient</p>
        </div>
      </div>

      <div className="info-row">
        <span>Diagnosis</span>
        <strong>Generalized Anxiety</strong>
      </div>

      <div className="info-row">
        <span>Medication</span>
        <strong>Escitalopram</strong>
      </div>

      <div className="info-row">
        <span>Last Visit</span>
        <strong>12 Jun 2026</strong>
      </div>
    </div>
  );
}
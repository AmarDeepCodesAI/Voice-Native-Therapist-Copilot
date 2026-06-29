import { FileText } from "lucide-react";

type SOAPNotesData = {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string[];
};

type Props = {
  soapNotes?: SOAPNotesData;
};

export default function SOAPNotes({ soapNotes }: Props) {
  if (!soapNotes) {
    return (
      <div className="card">
        <div className="section-title">
          <FileText size={18} />
          <h2>SOAP Notes</h2>
        </div>
        <p className="muted">SOAP notes will appear after AI analysis.</p>
      </div>
    );
  }

  return (
    <div className="card soap-card">
      <div className="section-title">
        <FileText size={18} />
        <h2>SOAP Notes</h2>
      </div>

      <div className="soap-grid">
        <div className="soap-item">
          <span>S - Subjective</span>
          <p>{soapNotes.subjective}</p>
        </div>

        <div className="soap-item">
          <span>O - Objective</span>
          <p>{soapNotes.objective}</p>
        </div>

        <div className="soap-item">
          <span>A - Assessment</span>
          <p>{soapNotes.assessment}</p>
        </div>

        <div className="soap-item">
          <span>P - Plan</span>
          <ul>
            {soapNotes.plan.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
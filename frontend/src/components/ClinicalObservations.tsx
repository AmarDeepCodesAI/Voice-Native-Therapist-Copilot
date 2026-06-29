import { Activity } from "lucide-react";

type Observations = {
  mood?: string;
  sleep?: string;
  stressors?: string[];
  riskSignals?: string[];
  clinicalFocus?: string[];

  // New AI observations
  emotion?: string;
  sentiment?: string;
  stressScore?: number;
  sleepConcern?: string;
  depressionIndicators?: string;
};

type Props = {
  observations?: Observations;
};

export default function ClinicalObservations({ observations }: Props) {
  const data = observations || {
    mood: "Waiting",
    sleep: "Waiting",
    stressors: [],
    riskSignals: [],
    clinicalFocus: [],
    emotion: "Waiting",
    sentiment: "Waiting",
    stressScore: 0,
    sleepConcern: "Waiting",
    depressionIndicators: "Waiting",
  };

  return (
    <div className="card">
      <div className="section-title">
        <Activity size={18} />
        <h2>Clinical Observations</h2>
      </div>

      {/* Existing observations */}
      <div className="observation-grid">
        <div className="observation-item">
          <span>Mood</span>
          <strong>{data.mood}</strong>
        </div>

        <div className="observation-item">
          <span>Sleep</span>
          <strong>{data.sleep}</strong>
        </div>
      </div>

      {/* New AI observations */}
      <div className="observation-grid">
        <div className="observation-item">
          <span>Emotion</span>
          <strong>{data.emotion}</strong>
        </div>

        <div className="observation-item">
          <span>Sentiment</span>
          <strong>{data.sentiment}</strong>
        </div>

        <div className="observation-item">
          <span>Stress Score</span>
          <strong>{data.stressScore}%</strong>
        </div>

        <div className="observation-item">
          <span>Sleep Concern</span>
          <strong>{data.sleepConcern}</strong>
        </div>

        <div className="observation-item">
          <span>Depression Indicators</span>
          <strong>{data.depressionIndicators}</strong>
        </div>
      </div>

      <div className="tag-section">
        <span>Stressors</span>

        <div className="tag-list">
          {data.stressors?.length ? (
            data.stressors.map((item) => <b key={item}>{item}</b>)
          ) : (
            <p>No stressors detected yet.</p>
          )}
        </div>
      </div>

      <div className="tag-section">
        <span>Clinical Focus</span>

        <div className="tag-list">
          {data.clinicalFocus?.length ? (
            data.clinicalFocus.map((item) => <b key={item}>{item}</b>)
          ) : (
            <p>No focus areas yet.</p>
          )}
        </div>
      </div>

      <div className="tag-section">
        <span>Risk Signals</span>

        <div className="tag-list">
          {data.riskSignals?.length ? (
            data.riskSignals.map((item) => <b key={item}>{item}</b>)
          ) : (
            <p>No risk signals detected.</p>
          )}
        </div>
      </div>
    </div>
  );
}
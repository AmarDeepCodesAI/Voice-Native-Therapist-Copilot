import { Brain, CheckCircle2, Loader2 } from "lucide-react";

type Suggestion = {
  title: string;
  text?: string;
  confidence: number;
};

type Props = {
  suggestions?: Suggestion[];
  isAnalyzing?: boolean;
};

const defaultSuggestions: Suggestion[] = [
  {
    title: "Waiting for transcript",
    text: "AI suggestions will appear during the session.",
    confidence: 0,
  },
];

export default function SuggestionPanel({ suggestions, isAnalyzing }: Props) {
  const items = suggestions?.length ? suggestions : defaultSuggestions;

  return (
    <div className="card">
      <div className="section-title ai-title">
        <div>
          <Brain size={18} />
          <h2>AI Copilot</h2>
        </div>

        {isAnalyzing && (
          <span className="analyzing-pill">
            <Loader2 size={13} />
            Analyzing
          </span>
        )}
      </div>

      <div className="suggestion-list">
        {items.map((item, index) => (
          <div className="suggestion-card" key={`${item.title}-${index}`}>
            <div>
              <h3>
                <CheckCircle2 size={16} />
                {item.title}
              </h3>
              <p>{item.text || "Clinical suggestion generated from transcript."}</p>
            </div>

            <span>{item.confidence}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
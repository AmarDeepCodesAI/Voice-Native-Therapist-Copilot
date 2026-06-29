import { useState } from "react";
import { Bot, Send, Loader2, FileDown } from "lucide-react";
import { askTherapistCopilot } from "../services/api";
import { exportSessionPdf } from "../utils/exportSessionPdf";

type Props = {
  transcript: string;
  analysis: any;
};

const quickQuestions = [
  "What should I ask next?",
  "Summarize the current session.",
  "Any risk concerns?",
  "Suggest a CBT-based follow-up.",
];

export default function TherapistAssistant({ transcript, analysis }: Props) {
  const [question, setQuestion] = useState("What should I ask next?");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async (customQuestion?: string) => {
    const finalQuestion = customQuestion || question;

    if (!finalQuestion.trim()) return;

    setQuestion(finalQuestion);
    setLoading(true);

    try {
      const result = await askTherapistCopilot(transcript, finalQuestion);
      setAnswer(result.answer);
    } catch (error) {
      console.error(error);
      setAnswer("Unable to get AI response right now.");
    } finally {
      setLoading(false);
    }
  };

  const handleExportPdf = () => {
    exportSessionPdf({
      transcript,
      summary: analysis?.summary,
      risk: analysis?.risk,
      suggestions: analysis?.suggestions,
    });
  };

  return (
    <div className="card">
      <div className="section-title">
        <Bot size={18} />
        <h2>Therapist Assistant</h2>
      </div>

      <div className="quick-actions">
        {quickQuestions.map((item) => (
          <button key={item} onClick={() => handleAsk(item)}>
            {item}
          </button>
        ))}
      </div>

      <div className="assistant-input">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask AI what to do next..."
          rows={3}
        />

        <div className="assistant-actions">
          <button className="export-btn" onClick={handleExportPdf}>
            <FileDown size={16} />
            Export PDF
          </button>

          <button onClick={() => handleAsk()} disabled={loading}>
            {loading ? (
              <Loader2 size={16} className="spin-icon" />
            ) : (
              <Send size={16} />
            )}
            Ask AI
          </button>
        </div>
      </div>

      {answer && (
        <div className="assistant-answer">
          <strong>AI Response</strong>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}
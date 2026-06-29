import { Mic } from "lucide-react";
import type { TranscriptMessage } from "../hooks/useSpeechRecognition";

type Props = {
  messages: TranscriptMessage[];
  interimTranscript: string;
  isListening: boolean;
  keywords?: string[];
};

const highlightText = (text: string, keywords: string[] = []) => {
  if (!keywords.length) return text;

  const escapedKeywords = keywords.map((keyword) =>
    keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );

  const regex = new RegExp(`(${escapedKeywords.join("|")})`, "gi");

  return text.split(regex).map((part, index) => {
    const isMatch = keywords.some(
      (keyword) => keyword.toLowerCase() === part.toLowerCase()
    );

    return isMatch ? (
      <mark key={index} className="keyword-highlight">
        {part}
      </mark>
    ) : (
      part
    );
  });
};

export default function TranscriptPanel({
  messages,
  interimTranscript,
  isListening,
  keywords = [],
}: Props) {
  const hasText = messages.length > 0 || interimTranscript;

  return (
    <div className="card transcript-card">
      <div className="card-header">
        <div>
          <h2>Live Conversation</h2>
          <p>Streaming transcript from current therapy session</p>
        </div>

        <span className="recording">
          <span className="recording-dot" />
          {isListening ? "Recording" : "Not Recording"}
        </span>
      </div>

      <div className="chat-area timeline">
        {hasText ? (
          <>
            {messages.map((message) => (
              <div className="timeline-message" key={message.id}>
                <div className="timeline-time">{message.timestamp}</div>

                <div className={`message ${message.role}`}>
                  <span>
                    {message.role === "patient" ? "Patient" : "Therapist"}
                  </span>
                  <p>{highlightText(message.text, keywords)}</p>
                </div>
              </div>
            ))}

            {interimTranscript && (
              <div className="timeline-message">
                <div className="timeline-time">Live</div>

                <div className="message patient">
                  <span>Patient speaking...</span>
                  <p className="interim-text">
                    {highlightText(interimTranscript, keywords)}
                  </p>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            Click Start Session and speak to generate live transcript.
          </div>
        )}
      </div>

      <div className="listening-box">
        <div className="mic-row">
          <Mic size={18} />
          <strong>
            {isListening ? "Listening for clinical cues" : "Session stopped"}
          </strong>
        </div>

        <div className={isListening ? "wave" : "wave paused"}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}
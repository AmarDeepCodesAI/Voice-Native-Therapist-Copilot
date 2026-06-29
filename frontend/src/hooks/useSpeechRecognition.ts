import { useRef, useState } from "react";

type SpeechRecognitionType = typeof window & {
  webkitSpeechRecognition?: any;
  SpeechRecognition?: any;
};

export type TranscriptMessage = {
  id: string;
  role: "patient" | "therapist";
  text: string;
  timestamp: string;
};

export function useSpeechRecognition() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);

  const recognitionRef = useRef<any>(null);

  const getTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const startListening = () => {
    const SpeechRecognition =
      (window as SpeechRecognitionType).SpeechRecognition ||
      (window as SpeechRecognitionType).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported. Use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => {
      let finalText = "";
      let interimText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalText += text + " ";
        } else {
          interimText += text;
        }
      }

      if (finalText.trim()) {
        const cleanText = finalText.trim();

        setTranscript((prev) => `${prev} ${cleanText}`.trim());

        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "patient",
            text: cleanText,
            timestamp: getTime(),
          },
        ]);
      }

      setInterimTranscript(interimText);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript("");
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
    setInterimTranscript("");
  };

  const clearTranscript = () => {
    setTranscript("");
    setInterimTranscript("");
    setMessages([]);
  };

  return {
    transcript,
    interimTranscript,
    messages,
    isListening,
    startListening,
    stopListening,
    clearTranscript,
  };
}
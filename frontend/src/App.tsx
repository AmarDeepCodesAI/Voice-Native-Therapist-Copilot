import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TranscriptPanel from "./components/TranscriptPanel";
import SuggestionPanel from "./components/SuggestionPanel";
import PatientHistory from "./components/PatientHistory";
import RiskCard from "./components/RiskCard";
import SessionSummary from "./components/SessionSummary";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";
import { analyzeTranscript, saveSession } from "./services/api";
import ClinicalObservations from "./components/ClinicalObservations";
import TherapistAssistant from "./components/TherapistAssistant";
import SessionsPage from "./components/SessionsPage";
import AnalyticsPage from "./components/AnalyticsPage";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import AITimeline from "./components/AITimeline";
import SOAPNotes from "./components/SOAPNotes";
import PatientsPage from "./components/PatientsPage";
import RiskMonitorPage from "./components/RiskMonitorPage";
import SettingsPage from "./components/SettingsPage";
import "./App.css";

type ActivePage =
  | "dashboard"
  | "patients"
  | "sessions"
  | "risk"
  | "analytics"
  | "settings";

function App() {
  const {
    transcript,
    interimTranscript,
    messages,
    isListening,
    startListening,
    stopListening,
    clearTranscript,
  } = useSpeechRecognition();

  const [seconds, setSeconds] = useState(0);
  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const lastAnalyzedTextRef = useRef("");

  const [activePage, setActivePage] = useState<ActivePage>("dashboard");

  useEffect(() => {
    let timer: number | undefined;

    if (isListening) {
      timer = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isListening]);

  const runAnalysis = async (text: string) => {
    const cleanText = text.trim();

    if (!cleanText) return;
    if (cleanText === lastAnalyzedTextRef.current) return;

    lastAnalyzedTextRef.current = cleanText;
    setIsAnalyzing(true);

    try {
      const result = await analyzeTranscript(cleanText);
      console.log("API Result:", result);
      setAnalysis(result);
    } catch (error) {
      console.error("Analyze failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    const fullText = `${transcript} ${interimTranscript}`.trim();

    if (!fullText) return;

    const silenceTimer = window.setTimeout(() => {
      runAnalysis(fullText);
    }, 2000);

    return () => clearTimeout(silenceTimer);
  }, [transcript, interimTranscript]);

  useEffect(() => {
    const fullText = `${transcript} ${interimTranscript}`.trim();

    if (!fullText) return;
    if (fullText.split(" ").length < 8) return;

    const liveTimer = window.setTimeout(() => {
      runAnalysis(fullText);
    }, 5000);

    return () => clearTimeout(liveTimer);
  }, [transcript, interimTranscript]);

  const handleSessionToggle = async () => {
    if (isListening) {
      const finalTranscript = `${transcript} ${interimTranscript}`.trim();

      stopListening();

      if (!finalTranscript) {
        console.log("No transcript to save");
        return;
      }

      await runAnalysis(finalTranscript);

      try {
        await saveSession({
          transcript: finalTranscript,
          summary: analysis?.summary,
          risk: analysis?.risk,
          suggestions: analysis?.suggestions,
          observations: analysis?.clinicalObservations,
          duration: seconds,
        });

        console.log("Session saved");
      } catch (err) {
        console.error(err);
      }
    } else {
      clearTranscript();
      setAnalysis(null);
      setSeconds(0);
      lastAnalyzedTextRef.current = "";
      startListening();
    }
  };

  const finalTranscript = `${transcript} ${interimTranscript}`.trim();

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="main-area">
        <Header
          isListening={isListening}
          seconds={seconds}
          onSessionToggle={handleSessionToggle}
        />

        {activePage === "dashboard" ? (
          <main className="dashboard">
            <AnalyticsDashboard />

            <section className="left">
              <TranscriptPanel
                messages={messages}
                interimTranscript={interimTranscript}
                isListening={isListening}
                keywords={analysis?.keywords || []}
              />
            </section>

            <section className="right">
              <SuggestionPanel
                suggestions={analysis?.suggestions}
                isAnalyzing={isAnalyzing}
              />

              <AITimeline transcript={finalTranscript} risk={analysis?.risk} />

              <TherapistAssistant
                transcript={finalTranscript}
                analysis={analysis}
              />

              <PatientHistory />

              <RiskCard risk={analysis?.risk} />

              <ClinicalObservations
                observations={analysis?.clinicalObservations}
              />

              <SOAPNotes soapNotes={analysis?.soapNotes} />

              <SessionSummary
                transcript={finalTranscript}
                summary={analysis?.summary}
              />
            </section>
          </main>
        ) : activePage === "patients" ? (
          <PatientsPage />
        ) : activePage === "sessions" ? (
          <SessionsPage />
        ) : activePage === "risk" ? (
          <RiskMonitorPage />
        ) : activePage === "analytics" ? (
          <AnalyticsPage />
        ) : (
          <SettingsPage />
        )}
      </div>
    </div>
  );
}

export default App;
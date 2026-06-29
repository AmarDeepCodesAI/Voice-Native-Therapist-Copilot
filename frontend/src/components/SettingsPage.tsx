import { Mic, Brain, FileDown, Shield } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Configure AI, microphone, exports and privacy preferences.</p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="settings-card">
          <div className="section-title">
            <Brain size={18} />
            <h2>AI Configuration</h2>
          </div>

          <label>
            AI Model
            <select defaultValue="ollama">
              <option value="ollama">Ollama Local Model</option>
              <option value="openai">OpenAI</option>
              <option value="gemini">Gemini</option>
            </select>
          </label>

          <label>
            Analysis Mode
            <select defaultValue="clinical">
              <option value="clinical">Clinical Copilot</option>
              <option value="summary">Summary Only</option>
              <option value="risk">Risk Detection</option>
            </select>
          </label>
        </div>

        <div className="settings-card">
          <div className="section-title">
            <Mic size={18} />
            <h2>Voice Settings</h2>
          </div>

          <label>
            Microphone Source
            <select defaultValue="default">
              <option value="default">Default Microphone</option>
              <option value="external">External Microphone</option>
            </select>
          </label>

          <label className="toggle-row">
            Enable interim transcript
            <input type="checkbox" defaultChecked />
          </label>

          <label className="toggle-row">
            Auto analyze after silence
            <input type="checkbox" defaultChecked />
          </label>
        </div>

        <div className="settings-card">
          <div className="section-title">
            <FileDown size={18} />
            <h2>Export Preferences</h2>
          </div>

          <label className="toggle-row">
            Include transcript in PDF
            <input type="checkbox" defaultChecked />
          </label>

          <label className="toggle-row">
            Include SOAP notes
            <input type="checkbox" defaultChecked />
          </label>

          <label className="toggle-row">
            Include risk assessment
            <input type="checkbox" defaultChecked />
          </label>
        </div>

        <div className="settings-card">
          <div className="section-title">
            <Shield size={18} />
            <h2>Privacy & Safety</h2>
          </div>

          <label className="toggle-row">
            Store sessions locally
            <input type="checkbox" defaultChecked />
          </label>

          <label className="toggle-row">
            Show high-risk alerts
            <input type="checkbox" defaultChecked />
          </label>

          <label className="toggle-row">
            Redact sensitive terms in exports
            <input type="checkbox" />
          </label>
        </div>
      </div>
    </div>
  );
}
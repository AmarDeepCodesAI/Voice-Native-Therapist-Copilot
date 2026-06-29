# 🧠 Voice-Native Therapist Copilot

An AI-powered therapist copilot built for the **Theris Senior Full Stack Engineer Assignment**.

The application assists therapists during live therapy sessions by providing real-time speech transcription, AI-generated clinical insights, risk assessment, SOAP notes, session summaries, and analytics.

---

# ✨ Features

## 🎙 Voice-Native Session

* Real-time speech recognition
* Live conversation timeline
* Interim transcript support
* Start/Stop therapy session

## 🤖 AI Clinical Copilot

* Live AI suggestions
* Follow-up question recommendations
* Clinical observations
* Session summary
* Therapist assistant chat

## 🚨 Risk Monitoring

* Low / Medium / High risk detection
* Clinical safety reasoning
* Live AI timeline
* Risk Monitor dashboard

## 🩺 Clinical Documentation

* SOAP Notes generation
* Clinical observations
* Session summary
* Export session report as PDF

## 👥 Patient Management

* Patient dashboard
* Session history
* Previous therapy sessions
* Patient profile cards

## 📊 Analytics Dashboard

* Session statistics
* Mood trends
* Risk distribution
* AI confidence trends
* Clinical insights

## ⚙ Settings

* AI Model configuration
* Voice settings
* Export preferences
* Privacy settings

---

# 🏗 Tech Stack

### Frontend

* React
* TypeScript
* Vite
* CSS
* Recharts
* Lucide React

### Backend

* Node.js
* Express
* TypeScript
* REST API

### AI

* Ollama (Ready)
* Prompt-based Clinical Analysis
* Rule-based Risk Detection
* Therapist Copilot

---

# 📁 Project Structure

```
voice-native-therapist-copilot/

├── frontend/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   └── App.tsx
│
├── backend/
│   ├── services/
│   ├── src/
│   └── server.ts
│
└── README.md
```

---

# 🚀 Getting Started

## Backend

```bash
cd backend
npm install
npm run dev
```

Runs at:

```
http://localhost:5000
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs at:

```
http://localhost:5173
```

---

# 🧪 Demo Flow

1. Open Dashboard
2. Click **Start Session**
3. Speak into the microphone
4. Watch:

   * Live Transcript
   * AI Suggestions
   * Risk Assessment
   * Clinical Observations
   * SOAP Notes
   * AI Timeline
5. Stop Session
6. View saved session
7. Export PDF report
8. Explore Analytics, Patients, Risk Monitor, and Settings

---

# 📸 Application Modules

* Dashboard
* Patients
* Sessions
* Risk Monitor
* Analytics
* Settings

---

# 📄 Generated Clinical Outputs

* Session Summary
* Clinical Observations
* Risk Assessment
* AI Suggestions
* SOAP Notes
* Therapist AI Response
* PDF Report

---

# 🔒 Current Implementation

The current version uses a lightweight clinical analysis engine with keyword-based reasoning to demonstrate the workflow.

The architecture is designed so that the analysis layer can be replaced by a production LLM (such as Ollama, OpenAI, or Gemini) without changing the frontend.

---

# 🔮 Future Improvements

* Real LLM-powered clinical reasoning
* RAG-based patient memory
* Electronic Health Record (EHR) integration
* Multi-language transcription
* Real-time sentiment analysis
* Secure authentication and role-based access
* Cloud deployment with CI/CD

---

# 👨‍💻 Author

**Amar Deep**

Full Stack Developer

Tech Stack:
React • TypeScript • Node.js • Express • PostgreSQL • AI/LLM • Ollama

---

# 📌 Assignment

Developed as part of the **Theris Senior Full Stack Engineer Technical Assignment**.

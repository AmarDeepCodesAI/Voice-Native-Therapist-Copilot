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
  <img width="1912" height="917" alt="image" src="https://github.com/user-attachments/assets/9aec0555-755b-42da-8144-b8f994f8c0f8" />
  <img width="1917" height="907" alt="image" src="https://github.com/user-attachments/assets/01335152-d571-478c-a202-266b26318d28" />
  <img width="1917" height="897" alt="image" src="https://github.com/user-attachments/assets/433fbe71-fc26-4230-901f-84d3e4bce8b7" />
  <img width="1907" height="907" alt="image" src="https://github.com/user-attachments/assets/29d6c1f9-ad8f-4d06-9d0d-49a4f34df6ab" />
* Patients
  <img width="1917" height="916" alt="image" src="https://github.com/user-attachments/assets/99c4a0a4-0553-4201-bcb7-1d471f53cbd8" />
* Sessions
  <img width="1917" height="897" alt="image" src="https://github.com/user-attachments/assets/5e106e34-0f8e-4ade-a5fa-2e67930b337e" />
* Risk Monitor
  <img width="1917" height="916" alt="image" src="https://github.com/user-attachments/assets/3f604ed7-e0d9-4a29-b2b3-8acfee553929" />
* Analytics
  <img width="1902" height="917" alt="image" src="https://github.com/user-attachments/assets/ba0ec6df-b986-4685-8aa5-ac47ab2afe98" />
* Settings
  <img width="1912" height="915" alt="image" src="https://github.com/user-attachments/assets/36c35433-5925-4576-86f8-7340fbc45e7d" />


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

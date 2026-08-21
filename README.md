# CarePath AI
> **Tagline:** *"Guiding Every Patient Through Healthcare, Intelligently."*

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![LangChain / LangGraph](https://img.shields.io/badge/AI-LangGraph%20Multi--Agent-emerald.svg)](https://langchain.com/)
[![FHIR R4](https://img.shields.io/badge/Healthcare-HL7%20FHIR%20R4-teal.svg)](https://hl7.org/fhir/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38bdf8.svg)](https://tailwindcss.com/)

---

## 🌟 Executive Overview

**CarePath AI** is an end-to-end, hackathon-ready AI-powered Healthcare Operations & Patient Navigation Platform. It assists patients in navigating complex healthcare facilities, understanding medical terminology, managing referrals, and tracking care pathways while dramatically reducing administrative burden for hospital staff.

---

## 🚀 Core Features & Modules

### 1. AI Patient Navigation Agent & SVG Map
- **Natural Language Wayfinding**: Patients can ask *"I need to see a heart specialist"* or *"Where do I get my blood tested?"*.
- **Department Routing**: Resolves target Department, Floor, Room, Walking Time, and Step-by-Step Directions.
- **Interactive SVG Floor Maps**: Visual floor plans for Floor 1, Floor 2, and Floor 3 with path highlighting and elevator/ramp guidance.

### 2. Multilingual Voice Assistant
- Native **Web Speech API** integration for Speech-to-Text (STT) and Text-to-Speech (TTS).
- Supports **English**, **Tamil (தமிழ்)**, **Hindi (हिंदी)**, and **Telugu (తెలుగు)** with live voice synthesis.

### 3. Medical Language Simplifier
- Preserves clinical intent while stripping complex medical jargon (e.g. *"Hypertension with elevated systolic blood pressure"* ➔ *"Your blood pressure is higher than normal and should be monitored"*).
- Enforces strict safety guardrails: **Never diagnoses or prescribes treatments**.

### 4. Care Journey Pathway Generator
- Auto-generates step-by-step visual care pathways from clinical notes (Registration ➔ Consultation ➔ Diagnostic Scan ➔ Phlebotomy ➔ Follow-up).

### 5. Smart Care Passport
- Dynamic digital patient card with QR code check-in, completed step progress, upcoming appointments, required document checklist, and FHIR CarePlan export.

### 6. Referral Intelligence Agent
- Drag-and-drop referral parser extracting target department, priority level (Urgent / Routine), required diagnostic pre-tests, and auto-scheduling slots.

### 7. Accessibility-Aware Navigation Modes
- **Wheelchair Mode**: Ramps and elevators only (avoids staircases).
- **Blind Mode**: Voice guidance with auditory turn-by-turn cues.
- **Deaf Mode**: High-contrast directional visual badges.
- **Elderly Mode**: Scaled fonts and high-contrast UI theme.

### 8. Hospital Operations & Analytics Dashboard
- Live queue metrics, department workload distribution, missed visit tracking, and **Follow-Up Risk Matrix** scoring.

---

## 🏗 System Architecture

```mermaid
graph TD
    Client[Next.js 15 App Router Frontend] --> Voice[Web Speech STT / TTS Engine]
    Client --> UI[Shadcn UI + Recharts + Tailwind CSS]
    Client --> API[Next.js API Route Handlers]
    
    API --> Agent[LangGraph Multi-Agent Workflow]
    API --> RAG[Vector RAG Knowledge Engine]
    API --> FHIR[FHIR R4 Resource Converter]
    API --> DB[Prisma ORM + SQLite / PostgreSQL]
    
    Agent --> Node1[Intent Classification Node]
    Node1 --> Node2[Route Decision Node]
    Node2 --> Node3[RAG Retrieval Node]
    Node3 --> Node4[Care Journey Generator]
    Node4 --> Node5[Medical Simplifier Node]
    Node5 --> Node6[Accessibility Tuning Node]
    Node6 --> Node7[Audit Logger Node]
```

---

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons, Recharts, Canvas Confetti.
- **Backend & API**: Integrated Next.js API Routes + Node Services.
- **AI & RAG Layer**: LangGraph workflow multi-agent orchestration, TF-IDF Cosine Similarity Vector RAG.
- **Healthcare Standards**: HL7 FHIR R4 JSON schemas (`Patient`, `CarePlan`, `ReferralRequest`, `Appointment`, `Encounter`, `Observation`, `Bundle`).
- **Database**: Prisma ORM with local SQLite (`dev.db`) out-of-the-box, compatible with PostgreSQL.
- **Voice**: Browser Web Speech API with multilingual locale fallbacks.

---

## 💻 Quickstart Setup & Local Execution

1. **Clone & Install Dependencies**:
   ```bash
   npm install
   ```

2. **Generate Database & Prisma Models**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Access Platform**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚖️ Safety & Compliance Disclaimer

> **IMPORTANT**: CarePath AI is an educational navigation and workflow automation prototype. It is explicitly designed **NEVER** to provide medical diagnoses or prescribe clinical treatments. All advice generated directs patients to licensed healthcare professionals.

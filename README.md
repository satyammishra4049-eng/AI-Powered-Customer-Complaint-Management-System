# AI-Powered Customer Complaint Management System

An automated, 100% pixel-perfect pharmaceutical & API Quality Assurance Customer Complaint Intake & Extraction System built with React, Vite, Tailwind CSS, Lucide Icons, and intelligent NLP AI parsing heuristics.

## 🚀 Key Features

- **Log Customer Complaint Form (`API & FDF QA Module`)**:
  - Full 4-section layout: Origin & Customer Details, Product & Batch Identification, Complaint Details, and Initial Assessment & Priority.
  - Interactive fields (`Customer Source`, `Product Strength/Grade`, `Batch/Lot Number`, `Quantity Affected kg`, `Severity`, `Priority`).
  - Pre-filled status badges (`Pending Triage`), form validation, form reset, and save notifications.

- **AI Complaint Intake Assistant**:
  - **Drag & Drop Upload**: Supports PDF, DOCX, TXT, and EML documents.
  - **Text Paste Interface**: Quick intake from customer emails or quality audit reports.
  - **1-Click Test Presets**: Pre-loaded realistic pharmaceutical complaint samples.
  - **Animated Extraction Progress Bar**: Live progress (`19%` -> `100%`) with extraction status feedback.
  - **Interactive AI Chatbot**: Contextual AI assistant to ask questions about complaints, summarize details, recommend CAPA actions, and draft customer replies.

- **Complaints Records Dashboard**:
  - Overview metrics (Total Complaints, Pending Triage, Critical Risk, Resolved).
  - Search, filter by severity or status.
  - Detail view modal for complete QA report inspection.
  - **CSV Export**: 1-click export of saved records to CSV.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React Icons, Canvas Confetti
- **Extraction Engine**: Custom Regex & NLP Heuristic Extractor (`aiExtractor.js`)
- **State & Persistence**: LocalStorage DB

---

## 💻 Local Setup Instructions

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build
```

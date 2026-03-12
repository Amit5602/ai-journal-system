# AI-Assisted Journal System (ArvyaX) 🚀

A professional, production-ready journaling system designed for nature-immersion sessions. This project features real-time AI emotion analysis using **Google Gemini**, secure data storage with **AES-256 encryption**, and a high-performance modular architecture.

---

## 🔗 Live Demo
- **Frontend UI**: [https://ai-journal-system.vercel.app](https://ai-journal-system.vercel.app)
- **Backend API**: [https://ai-journal-system-3xgv.onrender.com](https://ai-journal-system-3xgv.onrender.com)

---

## 📖 Project Overview
ArvyaX is a full-stack AI-powered journaling system that helps users record their nature session experiences and gain deep mental health insights. It goes beyond simple text storage by using Large Language Models (LLMs) to detect emotions, extract meaningful keywords, and generate personalized summaries.

---

## ✨ Features
- **Real LLM Emotion Analysis**: Deep analysis using Google Gemini API.
- **Secure Data Storage**: Industry-standard AES-256-CBC encryption for journal text.
- **High Performance**: SHA-256 hashing-based caching to minimize LLM costs and latency.
- **Production-Ready**: Rate limiting, CORS protection, and global error handling.
- **Mental Health Trends**: Aggregate insights (Top emotions, common ambience, recent keywords).
- **Clean UI**: Modern, responsive React interface.

---

## 🛠️ Tech Stack
- **Frontend**: React.js (Vite), Axios, CSS3
- **Backend**: Node.js, Express.js
- **Database**: SQLite (Production-optimized)
- **AI/LLM**: Google Gemini API (@google/generative-ai)
- **Security**: Crypto (AES), Express-Rate-Limit, Dotenv

---

## 📂 Project Folder Structure
```text
ai-journal-system
│
├── backend/
│   ├── src/
│   │   ├── config/       # Database configuration
│   │   ├── controllers/  # Business logic
│   │   ├── routes/       # API Route definitions
│   │   ├── services/     # External LLM/AI services
│   │   └── utils/        # Encryption & Sentiment helpers
│   ├── index.js          # Entry point
│   └── .env              # Backend secrets
│
├── frontend/
│   ├── src/
│   │   ├── assets/       # Static assets
│   │   └── App.jsx       # Main UI component
│   ├── .env              # Frontend API URL
│   └── vite.config.js    # Vite configuration
│
├── README.md             # Project documentation
└── ARCHITECTURE.md       # Scalability & Design decisions
```

---

## 🚀 Local Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- Google Gemini API Key ([Get it here](https://aistudio.google.com/))

### 2. Backend Setup
```bash
cd backend
npm install
# Create .env file
touch .env
```
**Add to backend/.env:**
```env
PORT=3001
ENCRYPTION_KEY=your_secret_32_char_key
DB_PATH=./journal.db
IV_LENGTH=16
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
```
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
# Create .env file
touch .env
```
**Add to frontend/.env:**
```env
VITE_API_BASE_URL=http://localhost:3001/api
```
```bash
npm run dev
```

---

## 🔌 API Endpoints

### 1. Create Journal Entry
- **Endpoint**: `POST /api/journal`
- **Request Body**:
```json
{
  "userId": "123",
  "ambience": "forest",
  "text": "I felt calm today after listening to the rain"
}
```
- **Response**:
```json
{
  "id": 1,
  "message": "Entry stored securely"
}
```

### 2. LLM Emotion Analysis
- **Endpoint**: `POST /api/journal/analyze`
- **Request Body**:
```json
{
  "text": "I felt calm today after listening to the rain"
}
```
- **Response**:
```json
{
  "emotion": "calm",
  "keywords": ["rain", "nature", "peace"],
  "summary": "User experienced relaxation during the forest session"
}
```

### 3. Get User Insights
- **Endpoint**: `GET /api/journal/insights/:userId`
- **Response**:
```json
{
  "totalEntries": 5,
  "topEmotion": "calm",
  "mostUsedAmbience": "forest",
  "recentKeywords": ["rain", "trees", "peace"]
}
```

---

## ☁️ Deployment Guide (FREE)

### Backend (Render)
1. Deploy `backend/` as a **Web Service**.
2. Add Environment Variables from your `.env`.
3. Set Build Command: `npm install`.
4. Set Start Command: `npm start`.

### Frontend (Vercel)
1. Import your repo and set `frontend/` as the root directory.
2. Add `VITE_API_BASE_URL` pointing to your Render URL.
3. Deploy!

---

## ✅ Assignment Requirements Checklist
- [x] **Journal Entry API**: Securely stores encrypted text.
- [x] **Real LLM Integration**: Uses Google Gemini for analysis.
- [x] **Caching**: SHA-256 hashing to avoid redundant API calls.
- [x] **Rate Limiting**: Protects analysis endpoints.
- [x] **Insights API**: Provides aggregate trends.
- [x] **Modular Structure**: Industry-standard folder organization.
- [x] **Documentation**: Comprehensive README & ARCHITECTURE files.

---

## 🤝 Contribution Guidelines
Contributions are welcome! Please follow these steps:
1. Fork the project.
2. Create a feature branch (`git checkout -b feature/NewFeature`).
3. Commit your changes (`git commit -m 'Add NewFeature'`).
4. Push to the branch (`git push origin feature/NewFeature`).
5. Open a Pull Request.

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

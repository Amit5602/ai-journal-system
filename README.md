# AI-Assisted Journal System (ArvyaX)

A professional, production-ready journaling system with real-time AI emotion analysis using Google Gemini.

## Features
- **Real LLM Integration**: Uses Google Gemini API for deep emotion analysis, keyword extraction, and dynamic summaries.
- **Secure Data Storage**: AES-256-CBC encryption for sensitive journal entries.
- **Performance Optimized**: SHA-256 hashing-based caching to avoid redundant LLM calls.
- **Production-Ready**: Rate limiting, CORS configuration, and modular architecture.
- **Scalable Design**: Separate backend and frontend directories, deployable on cloud platforms.

## Tech Stack
- **Backend**: Node.js + Express + SQLite
- **AI**: Google Gemini API (@google/generative-ai)
- **Frontend**: React + Vite + Axios
- **Deployment**: Render (Backend) & Vercel (Frontend)

---

## Local Setup

### 1. Prerequisites
- Node.js (v18+)
- A Google Gemini API Key (Get it from [Google AI Studio](https://aistudio.google.com/))

### 2. Backend Setup
```bash
cd backend
npm install
# Create a .env file based on the example provided in the code
# Add your GEMINI_API_KEY
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
# Ensure .env has the correct VITE_API_BASE_URL (default: http://localhost:3001/api)
npm run dev
```

---

## Deployment Instructions (FREE)

### Backend (Render)
1. Push your code to a GitHub repository.
2. Create a new **Web Service** on Render.
3. Connect your repository.
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `npm start`
6. **Important**: Add Environment Variables in Render dashboard:
   - `GEMINI_API_KEY`: Your real API key.
   - `ENCRYPTION_KEY`: A random strong string.
   - `FRONTEND_URL`: Your Vercel app URL (after deploying frontend).

### Frontend (Vercel)
1. Push your code to GitHub.
2. Import project into Vercel.
3. Set **Framework Preset**: `Vite`.
4. Set **Environment Variables**:
   - `VITE_API_BASE_URL`: Your Render backend URL (e.g., `https://your-app.onrender.com/api`).
5. Deploy!

---

## Assignment Requirements Check
- [x] Journal Entry API (`POST /api/journal`)
- [x] Get Entries API (`GET /api/journal/:userId`)
- [x] **Real LLM** Analysis API (`POST /api/journal/analyze`)
- [x] Insights API (`GET /api/journal/insights/:userId`)
- [x] Minimal Frontend for writing, viewing, and analysis.
- [x] Caching results.
- [x] Rate limiting.
- [x] Proper documentation (README & ARCHITECTURE).

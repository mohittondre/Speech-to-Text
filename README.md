# Speech-to-Text Transcription App (MERN + Supabase + OpenAI Whisper)

## Overview
Record or upload audio, transcribe using OpenAI Whisper API, store/fetch from Supabase. Built with React (Vite), Express, Tailwind CSS.

## Tech Stack
- Frontend: React 18 + Vite + Tailwind CSS
- Backend: Node.js + Express + Multer + OpenAI + Supabase
- Database: Supabase (Postgres)
- STT: OpenAI Whisper API

## Prerequisites
1. Node.js 18+
2. [Supabase Account](https://supabase.com) - Create project, get URL & anon_key. Create table:
   ```sql
   CREATE TABLE transcriptions (
     id BIGSERIAL PRIMARY KEY,
     user_id TEXT DEFAULT 'anonymous',
     audio_url TEXT,
     filename TEXT,
     transcription TEXT,
     duration_seconds INTEGER,
     confidence FLOAT DEFAULT 0,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```
3. [OpenAI API Key](https://platform.openai.com/api-keys)

## Local Setup
1. Copy `.env.example` to `.env` in **root** and **server/**, add your keys.

2. **Frontend:**
   ```
   cd client
   npm install
   npm run dev
   ```
   http://localhost:5173

3. **Backend:**
   ```
   cd server
   npm install
   node server.js
   ```
   http://localhost:5000/api/health

## Test Upload
Frontend upload sends to backend /api/transcribe (stubbed - see console).

## Next Steps
- Day 3: Supabase integration
- Day 4: OpenAI Whisper API
- Day 5: Frontend recording + API calls
- See TODO.md

## Deployment
- Frontend: Vercel/Netlify
- Backend: Render/Vercel
- DB: Supabase

## License
MIT


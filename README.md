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
2. [Supabase Account](https://supabase.com) - Create project, get URL & anon_key. Create table `transcriptions`:
   ```sql
   CREATE TABLE transcriptions (
     id SERIAL PRIMARY KEY,
     audio_url TEXT,
     transcription TEXT,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```
3. [OpenAI API Key](https://platform.openai.com/api-keys)

## Setup
Copy `.env.example` to `.env` in root, server/, client/ and fill values.

Root:
```
OPENAI_API_KEY=sk-...
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

### Backend
```bash
cd server
npm install
node server.js
```
Port: 5000

### Frontend
```bash
cd client
npm install
npm run dev
```
Port: 5173 (proxy backend via vite.config.js)

## Usage
- Upload audio file (.mp3, .wav, etc. <25MB)
- Or record directly in browser
- View transcription + history

## Development
- `git add . && git commit -m 'msg'`
- See TODO.md for plan

## Deployment
TBD (Vercel frontend, Render backend)


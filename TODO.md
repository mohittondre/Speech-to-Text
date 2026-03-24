# Speech-to-Text Project TODO

## Week 1: Project Setup & Core Functionality

### Day 1: Initial Setup
- [x] Create root files (README.md, .env.example, .gitignore, TODO.md)
- [x] Create project structure (client/, server/)
- [ ] Set up React app using Vite: `cd client && npm create vite@latest . -- --template react`
- [ ] Install React deps: `cd client && npm install`
- [ ] Init Tailwind: `cd client && npm install -D tailwindcss postcss autoprefixer && npx tailwindcss init -p`
- [ ] Configure Tailwind & test
- [x] Initialize Git: `git init`
- [ ] Initial commit

### Day 2: Backend Setup (Node.js & Express.js)
- [ ] `mkdir server && cd server && npm init -y`
- [ ] `npm i express multer @supabase/supabase-js openai cors dotenv`
- [ ] Create server.js with multer upload route

### Day 3: Database Setup (Supabase)
- [ ] Create Supabase project (provide URL, anon_key)
- [ ] Create table `transcriptions` (id serial, audio_url text, transcription text, created_at timestamp)

### Day 4: Speech-to-Text API Integration
- [ ] Backend: OpenAI Whisper API call on uploaded audio

### Day 5: Frontend UI
- [ ] React components: file upload, MediaRecorder, display transcriptions (Tailwind)

### Day 6: Connect Frontend to Backend
- [ ] Axios/fetch to localhost:5000/upload
- [ ] Loading states

### Day 7: Store in DB
- [ ] Backend save to Supabase
- [ ] Frontend fetch history

## Week 2: Optimization, Deployment & Testing
*(To be detailed after Week 1)*

Progress: Update [x] after each step. Commands run from root.


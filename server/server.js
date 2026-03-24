const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Multer storage - memory for small files, disk for larger
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files allowed'), false);
    }
  }
});

// Routes
app.post('/api/transcribe', upload.single('audio'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file uploaded' });
    }

    console.log('Audio received:', req.file.originalname, req.file.size, 'bytes');

    // TODO: OpenAI Whisper transcription
    // TODO: Save to Supabase

    // Stub response
    const mockTranscription = 'This is a mock transcription from the uploaded audio. Full STT integration coming...';

    res.json({ 
      success: true,
      transcription: mockTranscription,
      filename: req.file.originalname,
      duration: 'Unknown' 
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`STT Backend running on http://localhost:${port}`);
});


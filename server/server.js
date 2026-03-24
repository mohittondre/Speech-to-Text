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

const FormData = require('form-data');
const fetch = require('node-fetch');

try {
      // OpenAI Whisper API
      const openaiApiKey = process.env.OPENAI_API_KEY;
      if (!openaiApiKey) {
        throw new Error('OPENAI_API_KEY not set in server/.env');
      }

      const formData = new FormData();
      formData.append('file', req.file.buffer, {
        filename: req.file.originalname,
        contentType: req.file.mimetype,
      });
      formData.append('model', 'whisper-1');
      formData.append('response_format', 'json');

      const openaiResponse = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openaiApiKey}`,
        },
        body: formData,
      });

      if (!openaiResponse.ok) {
        const errorText = await openaiResponse.text();
        throw new Error(`OpenAI API error: ${openaiResponse.status} ${errorText}`);
      }

      const openaiData = await openaiResponse.json();
      const realTranscription = openaiData.text;

      // Save to Supabase (if configured)
      const supabase = require('./utils/supabase');
      const { data, error } = await supabase
        .from('transcriptions')
        .insert([{
          filename: req.file.originalname,
          audio_url: null, // TODO: upload to storage
          transcription: realTranscription,
          duration_seconds: null // TODO: extract
        }]);

      if (error) {
        console.warn('Supabase save error:', error.message);
      } else {
        console.log('Saved to DB:', data);
      }

      res.json({ 
        success: true,
        transcription: realTranscription,
        filename: req.file.originalname,
        duration: 'Detected by AI',
        db_id: data ? data[0].id : null
      });
    } catch (sttError) {
      console.error('STT processing error:', sttError);
      // Fallback to mock
      const mockTranscription = 'STT error (check keys/env). Mock: Audio processed but transcription failed.';
      res.json({ 
        success: false,
        transcription: mockTranscription,
        filename: req.file.originalname,
        error: sttError.message,
        duration: 'Unknown'
      });
    }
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


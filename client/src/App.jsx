import { useState, useCallback } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [transcription, setTranscription] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = useCallback(async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append('audio', file);

    setLoading(true);
    setTranscription('');

    try {
      const response = await axios.post('/api/transcribe', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 60000,
      });

      setTranscription(response.data.transcription);
      setHistory([response.data, ...history]);
    } catch (error) {
      console.error('Upload error:', error);
      setTranscription('Error: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  }, [file]);

  const startBackend = () => {
    window.open('http://localhost:5000/api/health', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 max-w-lg w-full text-center border border-white/50">
        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6 drop-shadow-lg">
          Speech-to-Text
        </h1>
        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
          Record your voice or upload audio files to get instant AI-powered transcriptions.
        </p>
        <div className="space-y-4 mb-8">
          <button 
            onClick={startBackend}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-sm mb-2"
          >
            🔧 Start Backend Server
          </button>
          <button 
            disabled={loading || !file}
            onClick={handleUpload}
            className={`w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 text-lg ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
          >
            {loading ? '⏳ Transcribing...' : '🚀 Transcribe Audio'}
          </button>
          <label className="w-full flex items-center justify-center cursor-pointer">
            <input 
              type="file" 
              accept="audio/*" 
              onChange={handleFileChange}
              disabled={loading}
              className="hidden"
            />
            <div className={`w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 text-lg border-2 border-dashed border-indigo-300/50 ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}>
              {file ? file.name : '📁 Choose Audio File'}
            </div>
          </label>
        </div>

        {transcription && (
          <div className="mb-6 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-200">
            <h3 className="font-bold text-lg text-emerald-900 mb-3">✅ Latest Transcription</h3>
            <p className="text-gray-800 whitespace-pre-wrap text-left text-sm leading-relaxed">{transcription}</p>
          </div>
        )}

        <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
          <h3 className="font-bold text-lg text-gray-900 mb-3">📄 Recent Transcriptions ({history.length})</h3>
          {history.length === 0 ? (
            <p className="text-gray-500 italic text-sm">Upload an audio file to get started!</p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {history.slice(0, 3).map((item, i) => (
                <div key={i} className="p-3 bg-white rounded-lg shadow-sm border">
                  <p className="text-xs text-gray-500 mb-1">{item.filename}</p>
                  <p className="text-sm text-gray-900 font-medium truncate">{item.transcription.slice(0, 100)}...</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-6">
          Powered by OpenAI Whisper & Supabase | Backend on port 5000
        </p>
      </div>
    </div>
  )
}

export default App


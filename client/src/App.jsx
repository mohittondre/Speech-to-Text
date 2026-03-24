function App() {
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
          <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 text-lg">
            🎤 Start Recording
          </button>
          <label className="w-full flex items-center justify-center cursor-pointer">
            <input 
              type="file" 
              accept="audio/*" 
              className="hidden"
              id="audio-upload"
            />
            <div className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 text-lg border-2 border-dashed border-indigo-300/50">
              📁 Upload Audio
            </div>
          </label>
        </div>
        <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
          <h3 className="font-bold text-lg text-gray-900 mb-3">📄 Recent Transcriptions</h3>
          <p className="text-gray-500 italic text-sm">No transcriptions yet. Try recording!</p>
        </div>
        <p className="text-xs text-gray-500 mt-6">
          Powered by OpenAI Whisper & Supabase
        </p>
      </div>
    </div>
  )
}

export default App


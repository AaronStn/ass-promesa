// src/components/panel/calls/CallComposer.jsx
import React, { useState } from 'react';
import { X, Phone, Play, Pause, Download, Tag, User, Calendar, Clock } from 'lucide-react';

const CallComposer = ({ onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    client: '',
    agent: 'Agente 1',
    duration: 120,
    result: 'atendida',
    transcript: 'Hola, le llamamos desde ASS Promesa para confirmar su cita.',
    voice: 'Voz Femenina Cálida',
    sentiment: 'positivo',
    tags: [],
    currentTag: ''
  });
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);

  const voices = [
    'Voz Femenina Cálida',
    'Voz Masculina Profesional',
    'Voz Neutra Formal',
    'Voz Juvenil Amigable'
  ];

  const results = [
    { value: 'atendida', label: 'Atendida' },
    { value: 'no_contesto', label: 'No contestó' },
    { value: 'mensaje', label: 'Mensaje' },
    { value: 'error', label: 'Error' }
  ];

  const sentiments = [
    { value: 'positivo', label: 'Positivo' },
    { value: 'neutral', label: 'Neutral' },
    { value: 'negativo', label: 'Negativo' }
  ];

  const handleAddTag = () => {
    if (formData.currentTag.trim() && !formData.tags.includes(formData.currentTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, prev.currentTag.trim()],
        currentTag: ''
      }));
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const simulateTTS = () => {
    setIsRecording(true);
    
    // Simular generación de audio
    setTimeout(() => {
      const audioBlob = new Blob([new ArrayBuffer(1000)], { type: 'audio/mp3' });
      const audioUrl = URL.createObjectURL(audioBlob);
      setRecordedAudio(audioUrl);
      setIsRecording(false);
    }, 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const callData = {
      ...formData,
      audio_base64: recordedAudio || 'data:audio/mp3;base64,SUQzBAAAAAABEVRYWFgAAAAtAAADY29tbWVudABCaWdTb3VuZEJhbmsuY29tIC8gTGFTb25vdGhlcXVlLm9yZwBURU5DAAAAHQAAA1N3aXRjaCBQbHVzIMKpIE5DSCBTb2Z0d2FyZQBUSVQyAAAABgAAAzIyMzUAVFNTRQAAAA8AAANMYXZmNTcuODMuMTAwAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV',
      timestamp: new Date().toISOString()
    };

    onCreate(callData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Phone className="w-6 h-6 text-blue-500" />
            <h2 className="text-xl font-semibold text-white">Crear Nueva Llamada</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Cliente</label>
              <input
                type="text"
                value={formData.client}
                onChange={(e) => setFormData(prev => ({ ...prev, client: e.target.value }))}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Agente</label>
              <input
                type="text"
                value={formData.agent}
                onChange={(e) => setFormData(prev => ({ ...prev, agent: e.target.value }))}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Duración (seg)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Resultado</label>
              <select
                value={formData.result}
                onChange={(e) => setFormData(prev => ({ ...prev, result: e.target.value }))}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {results.map(result => (
                  <option key={result.value} value={result.value}>{result.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Voz</label>
              <select
                value={formData.voice}
                onChange={(e) => setFormData(prev => ({ ...prev, voice: e.target.value }))}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {voices.map(voice => (
                  <option key={voice} value={voice}>{voice}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Sentimiento</label>
              <select
                value={formData.sentiment}
                onChange={(e) => setFormData(prev => ({ ...prev, sentiment: e.target.value }))}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sentiments.map(sentiment => (
                  <option key={sentiment.value} value={sentiment.value}>{sentiment.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Etiquetas</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.currentTag}
                  onChange={(e) => setFormData(prev => ({ ...prev, currentTag: e.target.value }))}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                  placeholder="Agregar etiqueta..."
                  className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all"
                >
                  +
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 bg-slate-600 text-slate-300 text-sm rounded-full flex items-center space-x-1">
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Transcripción</label>
            <textarea
              value={formData.transcript}
              onChange={(e) => setFormData(prev => ({ ...prev, transcript: e.target.value }))}
              rows={4}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              required
            />
          </div>

          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={simulateTTS}
              disabled={isRecording}
              className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                isRecording 
                  ? 'bg-orange-600 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {isRecording ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Grabando...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Simular Llamada</span>
                </>
              )}
            </button>
            
            {recordedAudio && (
              <div className="flex items-center space-x-2">
                <span className="text-green-400 text-sm">Audio generado</span>
                <Download className="w-4 h-4 text-green-400" />
              </div>
            )}
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all"
            >
              Crear Llamada
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-lg font-medium transition-all"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CallComposer;
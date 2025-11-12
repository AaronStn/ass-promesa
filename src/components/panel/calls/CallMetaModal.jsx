// src/components/panel/calls/CallMetaModal.jsx
import React, { useState } from 'react';
import { X, Download, Trash2, Tag, Clock, User, Edit3 } from 'lucide-react';
import CallPlayer from './CallPlayer';

const CallMetaModal = ({ call, onClose, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...call });
  const [currentTag, setCurrentTag] = useState('');

  const handleSaveEdit = () => {
    onUpdate(editData);
    setIsEditing(false);
  };

  const handleAddTag = () => {
    if (currentTag.trim() && !editData.tags.includes(currentTag.trim())) {
      setEditData(prev => ({
        ...prev,
        tags: [...prev.tags, currentTag.trim()]
      }));
      setCurrentTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setEditData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('es-ES');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl p-6 w-full max-w-4xl max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className={`w-4 h-4 rounded-full ${
              call.result === 'atendida' ? 'bg-green-500' :
              call.result === 'no_contesto' ? 'bg-red-500' :
              call.result === 'mensaje' ? 'bg-yellow-500' : 'bg-gray-500'
            }`}></div>
            <h2 className="text-xl font-semibold text-white">Detalles de la Llamada</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Información principal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 text-sm">Cliente</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={editData.client}
                  onChange={(e) => setEditData(prev => ({ ...prev, client: e.target.value }))}
                  className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white"
                />
              ) : (
                <p className="text-white font-medium">{call.client}</p>
              )}
            </div>
            
            <div className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 text-sm">Agente</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={editData.agent}
                  onChange={(e) => setEditData(prev => ({ ...prev, agent: e.target.value }))}
                  className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white"
                />
              ) : (
                <p className="text-white font-medium">{call.agent}</p>
              )}
            </div>

            <div className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 text-sm">Duración</span>
              </div>
              <p className="text-white font-medium">{formatDuration(call.duration)}</p>
            </div>
          </div>

          {/* Reproductor de audio */}
          {call.audio_base64 && (
            <div className="bg-slate-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-3">Audio de la Llamada</h3>
              <CallPlayer audioSrc={call.audio_base64} />
            </div>
          )}

          {/* Transcripción */}
          <div className="bg-slate-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-white">Transcripción</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="p-2 hover:bg-slate-600 rounded-lg transition-all"
              >
                <Edit3 className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            {isEditing ? (
              <textarea
                value={editData.transcript}
                onChange={(e) => setEditData(prev => ({ ...prev, transcript: e.target.value }))}
                rows={6}
                className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded text-white resize-none"
              />
            ) : (
              <p className="text-slate-300 whitespace-pre-line">{call.transcript}</p>
            )}
          </div>

          {/* Etiquetas */}
          <div className="bg-slate-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-white">Etiquetas</h3>
              {isEditing && (
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={currentTag}
                    onChange={(e) => setCurrentTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                    placeholder="Agregar etiqueta..."
                    className="px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white text-sm"
                  />
                  <button
                    onClick={handleAddTag}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {editData.tags.map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-slate-600 text-slate-300 rounded-full flex items-center space-x-1">
                  <Tag className="w-3 h-3" />
                  <span>{tag}</span>
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Información adicional */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-700 rounded-lg p-4">
              <h4 className="text-md font-semibold text-white mb-2">Voz Utilizada</h4>
              <p className="text-slate-300">{call.voice}</p>
            </div>
            <div className="bg-slate-700 rounded-lg p-4">
              <h4 className="text-md font-semibold text-white mb-2">Sentimiento</h4>
              <p className={`text-slate-300 capitalize ${
                call.sentiment === 'positivo' ? 'text-green-400' :
                call.sentiment === 'negativo' ? 'text-red-400' : 'text-yellow-400'
              }`}>
                {call.sentiment}
              </p>
            </div>
          </div>

          {/* Acciones */}
          <div className="flex space-x-4 pt-4">
            {isEditing ? (
              <>
                <button
                  onClick={handleSaveEdit}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-all"
                >
                  Guardar Cambios
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-lg font-medium transition-all"
                >
                  Cancelar
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    if (call.audio_base64) {
                      const link = document.createElement('a');
                      link.href = call.audio_base64;
                      link.download = `${call.client}_${call.timestamp}.mp3`;
                      link.click();
                    }
                  }}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar Audio</span>
                </button>
                <button
                  onClick={() => onDelete(call.id)}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all flex items-center space-x-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Eliminar</span>
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-lg font-medium transition-all"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallMetaModal;
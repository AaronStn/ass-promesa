// src/components/panel/calls/CallItem.jsx
import React, { useState } from 'react';
import { Play, Pause, Download, Trash2, Eye, Tag, Clock, User, Check, X } from 'lucide-react';
import CallPlayer from './CallPlayer';

const CallItem = ({ call, onDelete, onOpenDetails, onMarkAsRead }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);

  const getStatusColor = (result) => {
    switch (result) {
      case 'atendida': return 'bg-green-500';
      case 'no_contesto': return 'bg-red-500';
      case 'mensaje': return 'bg-yellow-500';
      case 'error': return 'bg-gray-500';
      default: return 'bg-blue-500';
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positivo': return 'text-green-400';
      case 'negativo': return 'text-red-400';
      default: return 'text-yellow-400';
    }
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
    <div className={`bg-slate-700 rounded-xl p-4 border-l-4 ${
      call.read ? 'border-slate-600' : 'border-blue-500'
    } transition-all hover:bg-slate-650`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div className={`w-3 h-3 rounded-full ${getStatusColor(call.result)}`}></div>
            <h3 className="font-semibold text-white">{call.client}</h3>
            <span className="text-slate-400 text-sm">{call.agent}</span>
            {!call.read && (
              <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded-full">NUEVO</span>
            )}
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-slate-300 mb-2">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDate(call.timestamp)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(call.duration)}</span>
            </div>
            <div className={`flex items-center space-x-1 ${getSentimentColor(call.sentiment)}`}>
              <span className="capitalize">{call.sentiment}</span>
            </div>
          </div>

          <p className="text-slate-400 text-sm line-clamp-2 mb-3">
            {call.transcript}
          </p>

          {call.tags && call.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {call.tags.map((tag, index) => (
                <span key={index} className="px-2 py-1 bg-slate-600 text-slate-300 text-xs rounded-full flex items-center space-x-1">
                  <Tag className="w-3 h-3" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowPlayer(!showPlayer)}
            className="p-2 bg-slate-600 hover:bg-slate-500 rounded-lg transition-all"
          >
            {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white" />}
          </button>
          
          <button
            onClick={() => onOpenDetails(call)}
            className="p-2 bg-slate-600 hover:bg-slate-500 rounded-lg transition-all"
          >
            <Eye className="w-4 h-4 text-white" />
          </button>

          <button
            onClick={() => {
              onMarkAsRead(call.id);
              if (call.audio_base64) {
                const link = document.createElement('a');
                link.href = call.audio_base64;
                link.download = `${call.client}_${call.timestamp}.mp3`;
                link.click();
              }
            }}
            className="p-2 bg-slate-600 hover:bg-slate-500 rounded-lg transition-all"
          >
            <Download className="w-4 h-4 text-white" />
          </button>

          <button
            onClick={() => onDelete(call.id)}
            className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-all"
          >
            <Trash2 className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {showPlayer && call.audio_base64 && (
        <div className="mt-4 pt-4 border-t border-slate-600">
          <CallPlayer audioSrc={call.audio_base64} onPlay={setIsPlaying} />
        </div>
      )}
    </div>
  );
};

export default CallItem;
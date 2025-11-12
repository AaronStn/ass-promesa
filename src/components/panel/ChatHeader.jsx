import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Video, Download, MoreVertical } from 'lucide-react';

const ChatHeader = ({ chat, onExportChat }) => {
  if (!chat) {
    return (
      <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
        <div className="text-white font-medium">Selecciona un chat</div>
      </div>
    );
  }

  return (
    <div className="p-4 border-b border-slate-700/50 bg-slate-800/30 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">{chat.avatar}</span>
          </div>
          {chat.connected && (
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-charcoal-900 rounded-full"></div>
          )}
        </div>
        <div>
          <h4 className="text-white font-medium">{chat.client}</h4>
          <p className="text-slate-400 text-sm">
            {chat.connected ? 'En línea' : 'Desconectado'}
            {chat.lastSeen !== 'online' && ` • Última vez ${chat.lastSeen}`}
          </p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onExportChat(chat.id)}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          title="Exportar chat"
        >
          <Download className="w-4 h-4" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          title="Llamada de voz"
        >
          <Phone className="w-4 h-4" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          title="Videollamada"
        >
          <Video className="w-4 h-4" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
        >
          <MoreVertical className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
};

export default ChatHeader;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MoreVertical, Archive, Trash2, Download } from 'lucide-react';
import { useLocale } from '../../contexts/LocaleContext';

const ChatList = ({ 
  chats, 
  selectedChatId, 
  onSelectChat, 
  searchTerm, 
  onSearchChange, 
  onArchiveChat, 
  onMarkAllAsRead,
  onExportChat 
}) => {
  const [showMenu, setShowMenu] = useState(null);
  const { t } = useLocale();

  const totalUnread = chats.reduce((sum, chat) => sum + chat.unread, 0);

  return (
    <div className="flex flex-col h-full">
      {/* Header del sidebar */}
      <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-semibold text-white">{t('chats.header')}</h3>
          {totalUnread > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onMarkAllAsRead}
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              {t('chats.mark_all_read')}
            </motion.button>
          )}
        </div>
        
        {/* Barra de búsqueda */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={t('search.chats')}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Lista de chats */}
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <motion.div
            key={chat.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onClick={() => onSelectChat(chat.id)}
            whileHover={{ backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
            className={`p-4 border-b border-slate-700/30 cursor-pointer transition-colors relative ${
              selectedChatId === chat.id 
                ? 'bg-blue-500/20 border-l-4 border-blue-500' 
                : 'hover:bg-slate-800/30'
            }`}
          >
            <div className="flex items-center space-x-3">
              {/* Avatar del cliente */}
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{chat.avatar}</span>
                </div>
                {chat.connected && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-charcoal-900 rounded-full"></div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-white font-medium truncate">{chat.client}</p>
                  <div className="flex items-center space-x-1">
                    <span className="text-slate-500 text-xs">{chat.time}</span>
                    {chat.unread > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center"
                      >
                        {chat.unread}
                      </motion.span>
                    )}
                  </div>
                </div>
                <p className="text-slate-400 text-sm truncate">{chat.lastMessage}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`text-xs ${
                    chat.connected ? 'text-green-400' : 'text-slate-500'
                  }`}>
                    {chat.connected ? 'En línea' : 'Desconectado'}
                  </span>
                  {chat.lastSeen !== 'online' && (
                    <span className="text-xs text-slate-500">({chat.lastSeen})</span>
                  )}
                </div>
              </div>
            </div>

            {/* Menú contextual */}
            <motion.div 
              className="absolute right-2 top-2"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(showMenu === chat.id ? null : chat.id);
                }}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {showMenu === chat.id && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 top-8 bg-slate-800 border border-slate-700 rounded-lg shadow-lg py-2 z-50 min-w-48"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onExportChat(chat.id);
                        setShowMenu(null);
                      }}
                      className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Exportar chat</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onArchiveChat(chat.id);
                        setShowMenu(null);
                      }}
                      className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                    >
                      <Archive className="w-4 h-4" />
                      <span>Archivar</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onArchiveChat(chat.id);
                        setShowMenu(null);
                      }}
                      className="w-full px-4 py-2 text-left text-red-400 hover:bg-slate-700 flex items-center space-x-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Eliminar</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
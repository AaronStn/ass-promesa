import React, { useState, useEffect, useRef } from 'react';
import { useLocale } from '../../contexts/LocaleContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Send, 
  User, 
  Clock, 
  CheckCircle, 
  Search, 
  Paperclip, 
  MoreVertical, 
  Archive, 
  Trash2, 
  Phone, 
  Video,
  Smile,
  X,
  Download,
  Copy,
  Pin,
  Ban
} from 'lucide-react';

const Chats = () => {
  const { t } = useLocale();
  // Datos iniciales
  const [chats, setChats] = useState([
    {
      id: 1,
      client: 'Clínica Santa Fe',
      lastMessage: '¿Cuándo se actualiza el sistema?',
      time: '10:30 AM',
      unread: 2,
      connected: true,
      avatar: 'CS',
      lastSeen: 'online',
      messages: [
        { id: 1, text: 'Hola, ¿cómo están?', sender: 'user', timestamp: '10:25 AM', read: true, type: 'text' },
        { id: 2, text: 'Muy bien, gracias. ¿Tienen alguna duda?', sender: 'client', timestamp: '10:26 AM', read: true, type: 'text' },
        { id: 3, text: '¿Cuándo se actualiza el sistema?', sender: 'user', timestamp: '10:30 AM', read: false, type: 'text' }
      ]
    },
    {
      id: 2,
      client: 'Pyme Innovatech',
      lastMessage: 'Necesito soporte urgente',
      time: '9:15 AM',
      unread: 0,
      connected: false,
      avatar: 'PI',
      lastSeen: '2 hours ago',
      messages: [
        { id: 1, text: 'Buenos días', sender: 'user', timestamp: '9:10 AM', read: true, type: 'text' },
        { id: 2, text: 'Necesito soporte urgente', sender: 'client', timestamp: '9:15 AM', read: true, type: 'text' }
      ]
    },
    {
      id: 3,
      client: 'Centro Médico Armonía',
      lastMessage: 'Gracias por la ayuda',
      time: '8:45 AM',
      unread: 1,
      connected: true,
      avatar: 'CM',
      lastSeen: 'online',
      messages: [
        { id: 1, text: '¿Cómo va la implementación?', sender: 'user', timestamp: '8:40 AM', read: true, type: 'text' },
        { id: 2, text: 'Excelente, todo funcionando perfecto', sender: 'client', timestamp: '8:42 AM', read: true, type: 'text' },
        { id: 3, text: 'Gracias por la ayuda', sender: 'client', timestamp: '8:45 AM', read: false, type: 'text' }
      ]
    }
  ]);

  const [selectedChatId, setSelectedChatId] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showChatMenu, setShowChatMenu] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll automático a los nuevos mensajes
  useEffect(() => {
    scrollToBottom();
  }, [chats, selectedChatId]);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectChat = (chatId) => {
    // Marcar como leído
    const updatedChats = chats.map(chat => 
      chat.id === chatId ? { ...chat, unread: 0 } : chat
    );
    setChats(updatedChats);
    setSelectedChatId(chatId);
    setShowChatMenu(false);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() && !selectedImage) return;

    const currentChat = chats.find(chat => chat.id === selectedChatId);
    if (!currentChat) return;

    const newMsg = {
      id: Date.now(),
      text: newMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type: selectedImage ? 'image' : 'text',
      ...(selectedImage && { image: selectedImage })
    };

    const updatedChats = chats.map(chat => {
      if (chat.id === selectedChatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMsg],
          lastMessage: selectedImage ? t('chats.image_sent') : newMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          unread: chat.unread + 1
        };
      }
      return chat;
    });

    setChats(updatedChats);
    setNewMessage('');
    setSelectedImage(null);

    // Simular respuesta automática del cliente
    setTimeout(() => {
      const clientResponse = {
        id: Date.now() + 1,
        text: getAutoResponse(newMessage),
        sender: 'client',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
        type: 'text'
      };

      const updatedChatsWithResponse = updatedChats.map(chat => {
        if (chat.id === selectedChatId) {
          return {
            ...chat,
            messages: [...chat.messages, clientResponse],
            lastMessage: clientResponse.text,
            time: clientResponse.timestamp,
            unread: chat.unread + 1
          };
        }
        return chat;
      });

      setChats(updatedChatsWithResponse);
    }, 1000 + Math.random() * 1000);
  };

  const getAutoResponse = (message) => {
    const responses = [
      'Gracias por su mensaje',
      'Enseguida lo revisamos',
      'Perfecto, muchas gracias',
      'Todo listo por este lado',
      'Excelente, seguiremos en contacto',
      'Recibido, muchas gracias',
      'Perfecto, lo tendremos en cuenta',
      'Gracias por la información',
      '¿Algo más en lo que pueda ayudarle?',
      'Estaremos atentos a cualquier duda'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleMarkAllAsRead = () => {
    const updatedChats = chats.map(chat => ({ ...chat, unread: 0 }));
    setChats(updatedChats);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExportChat = (chatId) => {
    const chat = chats.find(c => c.id === chatId);
    if (!chat) return;

    const transcript = selectedChat.messages.map((msg) =>
      `[${msg.timestamp}] ${msg.sender === 'user' ? t('chats.me') : chat.client}: ${msg.text || t('chats.image_label')}`
    ).join('\n');
    const blob = new Blob([transcript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${chat.client}_chat.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setShowChatMenu(false);
  };

  const handleArchiveChat = (chatId) => {
    const updatedChats = chats.filter(chat => chat.id !== chatId);
    setChats(updatedChats);
    if (selectedChatId === chatId) {
      const newSelectedChat = updatedChats[0];
      setSelectedChatId(newSelectedChat ? newSelectedChat.id : null);
    }
    setShowChatMenu(false);
  };

  const handlePinChat = (chatId) => {
    // Lógica para pin chat
    setShowChatMenu(false);
  };

  const filteredChats = chats.filter(chat =>
    chat.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedChat = chats.find(chat => chat.id === selectedChatId) || null;

  const emojis = ['😀', '😂', '😍', '🥰', '😎', '🤩', '🥳', '😭', '😡', '🤯', '🥶', '😱', '👻', '👍', '👎', '👏', '🙌', '👌', '🙏', '🤝'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex h-[80vh] bg-gradient-overlay rounded-2xl border border-slate-700/50 backdrop-blur-sm overflow-hidden"
    >
      {/* Sidebar de chats - tamaño normal pero más alto */}
      <div className="w-1/3 border-r border-slate-700/50 flex flex-col h-full bg-slate-900/30 backdrop-blur-sm">
        {/* Header del sidebar */}
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-semibold text-white">{t('chats.header')}</h3>
            {chats.some(chat => chat.unread > 0) && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleMarkAllAsRead}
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
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Lista de chats con scroll */}
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map((chat) => (
            <motion.div
              key={chat.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onClick={() => handleSelectChat(chat.id)}
              whileHover={{ backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
              className={`p-4 border-b border-slate-700/30 cursor-pointer transition-colors relative h-24 ${
                selectedChatId === chat.id 
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-l-4 border-blue-500' 
                  : 'hover:bg-slate-800/30'
              }`}
            >
              <div className="flex items-start space-x-3 h-full">
                {/* Avatar del cliente */}
                <div className="relative flex-shrink-0">
                  <div className={`w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center ${
                    selectedChatId === chat.id ? 'ring-2 ring-blue-400' : ''
                  }`}>
                    <span className="text-white font-bold text-sm">{chat.avatar}</span>
                  </div>
                  {chat.connected && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-charcoal-900 rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0 overflow-hidden">
                  {/* Nombre del cliente y hora */}
                  <div className="flex items-center justify-between mb-2">
                    <p className={`font-medium truncate ${
                      selectedChatId === chat.id ? 'text-white' : 'text-white'
                    }`}>{chat.client}</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-500 text-sm">{chat.time}</span>
                      {chat.unread > 0 && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-6 h-6 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0"
                        >
                          {chat.unread}
                        </motion.span>
                      )}
                    </div>
                  </div>
                  {/* Último mensaje */}
                  <p className={`text-sm truncate mb-2 ${
                    selectedChatId === chat.id ? 'text-blue-300' : 'text-slate-400'
                  }`}>{chat.lastMessage}</p>
                  {/* Estado de conexión */}
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${
                      chat.connected ? 'text-green-400' : 'text-slate-500'
                    }`}>
                      {chat.connected ? t('chats.online') : t('chats.offline')}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Panel principal de mensajes - más alto */}
      <div className="flex-1 flex flex-col h-full bg-slate-900/20">
        {selectedChat ? (
          <>
            {/* Header del chat con menú de 3 puntos */}
            <div className="p-4 border-b border-slate-700/50 bg-slate-800/30 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{selectedChat.avatar}</span>
                  </div>
                  {selectedChat.connected && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-charcoal-900 rounded-full"></div>
                  )}
                </div>
                <div>
                  <h4 className="text-white font-medium">{selectedChat.client}</h4>
                  <p className="text-slate-400 text-sm">
                    {selectedChat.connected ? t('chats.online') : t('chats.offline')}
                    {selectedChat.lastSeen !== 'online' && ` • ${t('chats.last_seen_prefix')} ${selectedChat.lastSeen}`}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                  title={t('chats.menu.export')}
                  onClick={() => handleExportChat(selectedChat.id)}
                >
                  <Download className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                  title={t('chats.voice_call')}
                >
                  <Phone className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                  title={t('chats.video_call')}
                >
                  <Video className="w-4 h-4" />
                </motion.button>
                
                {/* Menú de 3 puntos dentro del chat */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowChatMenu(!showChatMenu)}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </motion.button>
                  
                  <AnimatePresence>
                    {showChatMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute right-0 top-12 bg-slate-800 border border-slate-700 rounded-lg shadow-lg py-2 z-50 min-w-48"
                      >
                        <button
                          onClick={() => {
                            handleExportChat(selectedChat.id);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Download className="w-4 h-4" />
                          <span>{t('chats.menu.export')}</span>
                        </button>
                        <button
                          onClick={() => {
                            handlePinChat(selectedChat.id);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Pin className="w-4 h-4" />
                          <span>{t('chats.menu.pin')}</span>
                        </button>
                        <button
                          onClick={() => {
                            handleArchiveChat(selectedChat.id);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Archive className="w-4 h-4" />
                          <span>{t('chats.menu.archive')}</span>
                        </button>
                        <button
                          onClick={() => {
                            handleArchiveChat(selectedChat.id);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-red-400 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Ban className="w-4 h-4" />
                          <span>{t('chats.menu.block')}</span>
                        </button>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(selectedChat.lastMessage);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Copy className="w-4 h-4" />
                          <span>{t('chats.menu.copy')}</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Área de mensajes con scroll - ahora más alta */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/20">
              <AnimatePresence>
                {selectedChat.messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl relative ${
                      message.sender === 'user' 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                        : 'bg-slate-700 text-white'
                    }`}>
                      {message.type === 'image' && message.image ? (
                        <div className="space-y-2">
                          <img
                            src={message.image}
                            alt={t('chats.image_label')}
                            className="max-w-xs max-h-48 rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                            onClick={() => {
                              const newWindow = window.open();
                              newWindow.document.write(`<img src="${message.image}" style="width:100%;height:100%;" />`);
                            }}
                          />
                          {message.text && <p className="text-sm">{message.text}</p>}
                        </div>
                      ) : (
                        <p>{message.text}</p>
                      )}
                      <div className="flex items-center justify-end space-x-1 mt-1">
                        <span className="text-xs opacity-75">{message.timestamp}</span>
                        {message.sender === 'user' && (
                          <CheckCircle className={`w-3 h-3 ${message.read ? 'text-green-300' : 'text-slate-300'}`} />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Selector de emojis */}
            {showEmojiPicker && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="p-3 bg-slate-700 rounded-lg grid grid-cols-10 gap-1"
              >
                {emojis.map((emoji, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setNewMessage(prev => prev + emoji)}
                    className="text-lg hover:bg-slate-600 rounded p-1"
                  >
                    {emoji}
                  </motion.button>
                ))}
              </motion.div>
            )}

            {/* Input de imagen */}
            {selectedImage && (
              <div className="p-2 bg-slate-700 rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img src={selectedImage} alt="Vista previa" className="w-12 h-12 rounded object-cover" />
                  <span className="text-sm text-slate-300">{t('chats.image_selected')}</span>
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-red-400 hover:text-red-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Barra de escritura - SIEMPRE visible en la parte inferior */}
            <div className="p-4 border-t border-slate-700/50 bg-slate-800/30">
              <div className="flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                  onClick={() => document.getElementById('file-input').click()}
                >
                  <Paperclip className="w-5 h-5" />
                  <input
                    id="file-input"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <Smile className="w-5 h-5" />
                </motion.button>
                
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={t('chats.input_placeholder')}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <motion.button
                  onClick={handleSendMessage}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={!newMessage.trim() && !selectedImage}
                  className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 text-white p-3 rounded-lg transition-colors"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="w-16 h-16 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">{t('chats.select_prompt')}</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Chats;

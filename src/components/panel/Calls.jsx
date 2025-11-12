import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  PhoneIncoming, 
  PhoneOutgoing, 
  Plus, 
  Clock, 
  TrendingUp, 
  Download, 
  Archive, 
  Trash2, 
  MoreVertical, 
  X, 
  Play, 
  Pause, 
  Volume2,
  VolumeX,
  Search,
  Filter,
  Users,
  CheckCircle,
  XCircle,
  Circle,
  Video,
  Smile,
  Send,
  Eye,
  Edit,
  Save,
  Tag,
  Pin,
  Ban,
  Copy,
  Settings,
  Activity,
  AlertTriangle,
  BarChart3,
  User,
  LogOut,
  ArrowLeft,
  MessageCircle,
  Paperclip,
  ChevronLeft,
  ChevronRight,
  Star,
  Archive as ArchiveIcon,
  Trash2 as Trash2Icon,
  Download as DownloadIcon,
  Copy as CopyIcon,
  Pin as PinIcon,
  Ban as BanIcon,
  MoreVertical as MoreVerticalIcon,
  X as XIcon,
  CheckCircle as CheckCircleIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  Phone as PhoneIcon,
  PhoneIncoming as PhoneIncomingIcon,
  PhoneOutgoing as PhoneOutgoingIcon,
  Clock as ClockIcon,
  TrendingUp as TrendingUpIcon,
  Users as UsersIcon,
  Activity as ActivityIcon,
  AlertTriangle as AlertTriangleIcon,
  BarChart3 as BarChart3Icon,
  User as UserIcon,
  LogOut as LogOutIcon,
  ArrowLeft as ArrowLeftIcon,
  MessageCircle as MessageCircleIcon,
  Send as SendIcon,
  Paperclip as PaperclipIcon,
  Video as VideoIcon,
  Smile as SmileIcon,
  Eye as EyeIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Tag as TagIcon,
  Settings as SettingsIcon,
  Volume2 as Volume2Icon,
  VolumeX as VolumeXIcon,
  Play as PlayIcon,
  Pause as PauseIcon,
} from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const Calls = () => {
  // Datos iniciales
  const [chats, setChats] = useLocalStorage('ass-promesa-calls-v3', [
    {
      id: 1,
      client: 'Clínica Santa Fe',
      lastMessage: '¿Cuándo se actualiza el sistema?',
      time: '10:30 AM',
      unread: 2,
      connected: true,
      avatar: 'CS',
      lastSeen: 'online',
      duration: 180,
      result: 'atendida',
      agent: 'Agente 1',
      tags: ['seguimiento', 'facturación'],
      audio_base64: 'audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==',
      transcript: 'Buenos días, le llama ASS Promesa. ¿Cómo están sus sistemas automatizados?',
      voice: 'Voz A',
      sentiment: 'positivo',
      keywords: ['automatización', 'sistemas', 'clínica'],
      size: 150000,
      type: 'entrante',
      quality: 95,
      location: 'Buenos Aires',
      device: 'Desktop',
      network: 'WiFi',
      battery: 100,
      signal: 'Excelente',
      recording: true,
      pinned: false,
      starred: false,
      priority: 'normal',
      category: 'soporte',
      duration_formatted: '3m 0s',
      date: '2025-01-15',
      start_time: '10:25 AM',
      end_time: '10:30 AM',
      notes: 'Cliente interesado en actualización del sistema',
      rating: 5,
      feedback: 'Excelente atención y respuesta rápida',
      resolution_time: 180,
      satisfaction: 95,
      channel: 'teléfono',
      outcome: 'resuelto',
      follow_up_needed: false,
      created_by: 'Agente 1',
      updated_at: '2025-01-15T10:30:00Z',
      attachments: [],
      shared_with: ['Agente 2', 'Supervisor'],
      permissions: 'read_write',
      status: 'cerrado',
      resolution: 'Solucionado satisfactoriamente',
      next_action: 'Monitorear por 24hs',
      escalation_level: 0,
      response_time: 5,
      first_response_time: 2,
      resolution_sla_met: true,
      customer_satisfaction: 95,
      internal_notes: 'Cliente muy satisfecho con la solución',
      custom_fields: {
        priority: 'alta',
        department: 'soporte_tecnico',
        product: 'automatizacion_clinica',
        version: '2.1.0'
      }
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
      duration: 120,
      result: 'mensaje',
      agent: 'Agente 2',
      tags: ['soporte', 'urgente'],
      audio_base64: 'audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==',
      transcript: 'Buenos días, necesito soporte urgente. Tengo problemas con el módulo de facturación.',
      voice: 'Voz B',
      sentiment: 'neutral',
      keywords: ['soporte', 'facturación', 'problemas'],
      size: 120000,
      type: 'saliente',
      quality: 88,
      location: 'Córdoba',
      device: 'Mobile',
      network: '4G',
      battery: 75,
      signal: 'Buena',
      recording: true,
      pinned: false,
      starred: true,
      priority: 'alta',
      category: 'urgente',
      duration_formatted: '2m 0s',
      date: '2025-01-15',
      start_time: '9:10 AM',
      end_time: '9:15 AM',
      notes: 'Cliente necesita soporte urgente con facturación',
      rating: 4,
      feedback: 'Buena atención pero demoró en resolver',
      resolution_time: 120,
      satisfaction: 85,
      channel: 'teléfono',
      outcome: 'en_proceso',
      follow_up_needed: true,
      created_by: 'Agente 2',
      updated_at: '2025-01-15T09:15:00Z',
      attachments: [],
      shared_with: ['Supervisor'],
      permissions: 'read_only',
      status: 'abierto',
      resolution: '',
      next_action: 'Contactar en 1 hora',
      escalation_level: 1,
      response_time: 15,
      first_response_time: 10,
      resolution_sla_met: false,
      customer_satisfaction: 85,
      internal_notes: 'Cliente espera solución para hoy',
      custom_fields: {
        priority: 'media',
        department: 'ventas',
        product: 'erp_pyme',
        version: '1.8.5'
      }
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
      duration: 240,
      result: 'atendida',
      agent: 'Agente 3',
      tags: ['ayuda', 'implementación'],
      audio_base64: 'audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==',
      transcript: 'Excelente, todo funcionando perfecto. Muchas gracias por la ayuda en la implementación.',
      voice: 'Voz C',
      sentiment: 'positivo',
      keywords: ['implementación', 'funcionando', 'ayuda'],
      size: 200000,
      type: 'entrante',
      quality: 98,
      location: 'Rosario',
      device: 'Desktop',
      network: 'Fiber',
      battery: 100,
      signal: 'Excelente',
      recording: true,
      pinned: true,
      starred: true,
      priority: 'normal',
      category: 'ayuda',
      duration_formatted: '4m 0s',
      date: '2025-01-15',
      start_time: '8:40 AM',
      end_time: '8:45 AM',
      notes: 'Cliente muy satisfecho con la implementación',
      rating: 5,
      feedback: 'Excelente servicio y atención',
      resolution_time: 240,
      satisfaction: 100,
      channel: 'teléfono',
      outcome: 'cerrado',
      follow_up_needed: false,
      created_by: 'Agente 3',
      updated_at: '2025-01-15T08:45:00Z',
      attachments: [],
      shared_with: ['Equipo Soporte'],
      permissions: 'read_write',
      status: 'cerrado',
      resolution: 'Implementación completada exitosamente',
      next_action: 'Ninguna',
      escalation_level: 0,
      response_time: 2,
      first_response_time: 1,
      resolution_sla_met: true,
      customer_satisfaction: 100,
      internal_notes: 'Cliente extremadamente satisfecho',
      custom_fields: {
        priority: 'baja',
        department: 'soporte_tecnico',
        product: 'automatizacion_centro_medico',
        version: '3.0.1'
      }
    }
  ]);

  const [selectedChatId, setSelectedChatId] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showChatMenu, setShowChatMenu] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    agent: '',
    result: '',
    priority: '',
    category: '',
    date_from: '',
    date_to: ''
  });
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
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
          lastMessage: selectedImage ? 'Imagen enviada' : newMessage,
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

    const chatText = chat.messages.map(msg => 
      `[${msg.timestamp}] ${msg.sender === 'user' ? 'Yo' : chat.client}: ${msg.text || 'Imagen'}`
    ).join('\n');

    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${chat.client}_chat_${chat.date.replace(/-/g, '_')}.txt`;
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
    const updatedChats = chats.map(chat => 
      chat.id === chatId ? { ...chat, pinned: !chat.pinned } : chat
    );
    setChats(updatedChats);
    if (selectedChatId === chatId) {
      setSelectedChatId(updatedChats.find(c => c.id === chatId)?.id);
    }
    setShowChatMenu(false);
  };

  const handleStarChat = (chatId) => {
    const updatedChats = chats.map(chat => 
      chat.id === chatId ? { ...chat, starred: !chat.starred } : chat
    );
    setChats(updatedChats);
    if (selectedChatId === chatId) {
      setSelectedChatId(updatedChats.find(c => c.id === chatId)?.id);
    }
    setShowChatMenu(false);
  };

  const handleAddTag = (chatId) => {
    if (!newTag.trim()) return;

    const updatedChats = chats.map(chat => {
      if (chat.id === chatId) {
        const newTags = [...chat.tags, newTag.trim()];
        return { ...chat, tags: newTags };
      }
      return chat;
    });
    setChats(updatedChats);
    if (selectedChatId === chatId) {
      setSelectedChatId(updatedChats.find(c => c.id === chatId)?.id);
    }
    setNewTag('');
  };

  const handleRemoveTag = (chatId, tagToRemove) => {
    const updatedChats = chats.map(chat => {
      if (chat.id === chatId) {
        const newTags = chat.tags.filter(tag => tag !== tagToRemove);
        return { ...chat, tags: newTags };
      }
      return chat;
    });
    setChats(updatedChats);
    if (selectedChatId === chatId) {
      setSelectedChatId(updatedChats.find(c => c.id === chatId)?.id);
    }
  };

  const filteredChats = chats.filter(chat =>
    chat.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedChat = chats.find(chat => chat.id === selectedChatId) || null;

  const emojis = ['😀', '😂', '😍', '🥰', '😎', '🤩', '🥳', '😭', '😡', '🤯', '🥶', '😱', '👻', '👍', '👎', '👏', '🙌', '👌', '🙏', '🤝'];

  // Separar chats fijados de regulares
  const pinnedChats = filteredChats.filter(chat => chat.pinned);
  const regularChats = filteredChats.filter(chat => !chat.pinned);

  const totalMessages = chats.reduce((sum, chat) => sum + chat.messages.length, 0);
  const activeClients = chats.filter(chat => chat.connected).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex h-full bg-gradient-overlay rounded-2xl border border-slate-700/50 backdrop-blur-sm overflow-hidden"
    >
      {/* Sidebar de chats - tamaño controlado */}
      <div className={`${sidebarCollapsed ? 'w-20' : 'w-80'} border-r border-slate-700/50 flex flex-col h-full bg-slate-900/30 backdrop-blur-sm`}>
        {/* Header del sidebar */}
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">Chats</h3>
              </div>
            )}
            <motion.button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            >
              {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </motion.button>
          </div>
          
          {!sidebarCollapsed && (
            <>
              <div className="flex items-center justify-between mt-3 mb-3">
                <h4 className="text-lg font-medium text-white">Clientes</h4>
                {chats.some(chat => chat.unread > 0) && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleMarkAllAsRead}
                    className="text-blue-400 hover:text-blue-300 text-sm"
                  >
                    Marcar todos como leídos
                  </motion.button>
                )}
              </div>
              
              {/* Barra de búsqueda */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar chats..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          )}
        </div>

        {/* Estadísticas */}
        {!sidebarCollapsed && (
          <div className="p-4 border-b border-slate-700/50 bg-slate-800/20">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                <div className="text-xl font-bold text-white">{chats.length}</div>
                <div className="text-slate-400 text-xs">Chats</div>
              </div>
              <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                <div className="text-xl font-bold text-green-400">{activeClients}</div>
                <div className="text-slate-400 text-xs">Conectados</div>
              </div>
            </div>
          </div>
        )}

        {/* Lista de chats con scroll */}
        <div className="flex-1 overflow-y-auto">
          {!sidebarCollapsed && (
            <>
              {pinnedChats.length > 0 && (
                <div className="p-2 bg-slate-800/30 border-b border-slate-700/50">
                  <div className="flex items-center space-x-2 text-slate-400 text-sm">
                    <Pin className="w-4 h-4" />
                    <span>Fijados</span>
                  </div>
                </div>
              )}
              
              {pinnedChats.map((chat) => (
                <ChatItem
                  key={chat.id}
                  chat={chat}
                  isSelected={selectedChatId === chat.id}
                  onSelect={handleSelectChat}
                  onMenuToggle={() => setShowChatMenu(showChatMenu === chat.id ? null : chat.id)}
                  showMenu={showChatMenu === chat.id}
                  onPin={handlePinChat}
                  onStar={handleStarChat}
                  onDelete={() => handleArchiveChat(chat.id)}
                  onArchive={() => handleArchiveChat(chat.id)}
                  onExport={() => handleExportChat(chat.id)}
                />
              ))}

              {regularChats.length > 0 && pinnedChats.length > 0 && (
                <div className="p-2 bg-slate-800/30 border-b border-slate-700/50">
                  <div className="text-slate-400 text-sm">Otros chats</div>
                </div>
              )}

              {regularChats.map((chat) => (
                <ChatItem
                  key={chat.id}
                  chat={chat}
                  isSelected={selectedChatId === chat.id}
                  onSelect={handleSelectChat}
                  onMenuToggle={() => setShowChatMenu(showChatMenu === chat.id ? null : chat.id)}
                  showMenu={showChatMenu === chat.id}
                  onPin={handlePinChat}
                  onStar={handleStarChat}
                  onDelete={() => handleArchiveChat(chat.id)}
                  onArchive={() => handleArchiveChat(chat.id)}
                  onExport={() => handleExportChat(chat.id)}
                />
              ))}
            </>
          )}
        </div>
      </div>

      {/* Panel principal de mensajes */}
      <div className={`${sidebarCollapsed ? 'w-full' : 'w-2/3'} flex flex-col h-full bg-slate-900/20`}>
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
                    {selectedChat.connected ? 'En línea' : 'Desconectado'}
                    {selectedChat.lastSeen !== 'online' && ` • Última vez ${selectedChat.lastSeen}`}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <motion.button
                  onClick={() => handleExportChat(selectedChat.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                  title="Exportar chat"
                >
                  <Download className="w-4 h-4" />
                </motion.button>
                <motion.button
                  onClick={() => handlePinChat(selectedChat.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 transition-colors ${
                    selectedChat.pinned 
                      ? 'text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/20' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-700'
                  }`}
                  title={selectedChat.pinned ? 'Desfijar' : 'Fijar'}
                >
                  <Pin className="w-4 h-4" />
                </motion.button>
                <motion.button
                  onClick={() => handleStarChat(selectedChat.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 transition-colors ${
                    selectedChat.starred 
                      ? 'text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/20' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-700'
                  }`}
                  title={selectedChat.starred ? 'Desdestacar' : 'Destacar'}
                >
                  <Star className="w-4 h-4" />
                </motion.button>
                
                {/* Menú de 3 puntos */}
                <div className="relative">
                  <motion.button
                    onClick={() => setShowChatMenu(!showChatMenu)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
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
                          <span>Exportar chat</span>
                        </button>
                        <button
                          onClick={() => {
                            handlePinChat(selectedChat.id);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Pin className="w-4 h-4" />
                          <span>{selectedChat.pinned ? 'Desfijar' : 'Fijar'}</span>
                        </button>
                        <button
                          onClick={() => {
                            handleStarChat(selectedChat.id);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Star className="w-4 h-4" />
                          <span>{selectedChat.starred ? 'Desdestacar' : 'Destacar'}</span>
                        </button>
                        <button
                          onClick={() => {
                            handleArchiveChat(selectedChat.id);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Archive className="w-4 h-4" />
                          <span>Archivar</span>
                        </button>
                        <button
                          onClick={() => {
                            handleArchiveChat(selectedChat.id);
                            setShowChatMenu(false);
                          }}
                          className="w-full px-4 py-2 text-left text-red-400 hover:bg-slate-700 flex items-center space-x-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Eliminar</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Área de mensajes con scroll */}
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
                            alt="Mensaje adjunto"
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
                  <span className="text-sm text-slate-300">Imagen seleccionada</span>
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-red-400 hover:text-red-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            {/* Barra de escritura */}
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
                    placeholder="Escribe un mensaje..."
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
              <p className="text-slate-400 text-lg">Selecciona un chat para comenzar</p>
              <p className="text-slate-500 text-sm mt-2">Elige un cliente de la lista para iniciar la conversación</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// Componente para cada item de chat
const ChatItem = ({ 
  chat, 
  isSelected, 
  onSelect, 
  onMenuToggle, 
  showMenu, 
  onPin, 
  onStar, 
  onDelete, 
  onArchive, 
  onExport 
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      onClick={() => onSelect(chat.id)}
      whileHover={{ backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
      className={`p-4 border-b border-slate-700/30 cursor-pointer transition-colors relative h-20 ${
        isSelected 
          ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-l-4 border-blue-500 shadow-lg' 
          : 'hover:bg-slate-800/30'
      }`}
    >
      <div className="flex items-center space-x-3 h-full">
        {/* Avatar del cliente */}
        <div className="relative flex-shrink-0">
          <div className={`w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center ${
            isSelected ? 'ring-2 ring-blue-400' : ''
          }`}>
            <span className="text-white font-bold text-sm">{chat.avatar}</span>
          </div>
          {chat.connected && (
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-charcoal-900 rounded-full"></div>
          )}
          {chat.pinned && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
              <Pin className="w-2 h-2 text-white" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0 overflow-hidden">
          {/* Nombre del cliente y hora */}
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center space-x-2">
              <p className={`font-medium truncate ${
                isSelected ? 'text-white' : 'text-white'
              }`}>{chat.client}</p>
              {chat.pinned && (
                <Pin className="w-3 h-3 text-yellow-400" />
              )}
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-slate-500 text-sm">{chat.time}</span>
              {chat.unread > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0"
                >
                  {chat.unread}
                </motion.span>
              )}
            </div>
          </div>
          {/* Último mensaje */}
          <p className={`text-sm truncate mb-1 ${
            isSelected ? 'text-blue-300' : 'text-slate-400'
          }`}>{chat.lastMessage}</p>
          {/* Estado de conexión */}
          <div className="flex items-center space-x-2">
            <span className={`text-xs font-medium ${
              chat.connected ? 'text-green-400' : 'text-slate-500'
            }`}>
              {chat.connected ? 'En línea' : 'Desconectado'}
            </span>
          </div>
        </div>
      </div>

      {/* Menú de 3 puntos */}
      <div className="absolute right-2 top-2">
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onMenuToggle();
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
        >
          <MoreVertical className="w-4 h-4" />
        </motion.button>
        
        <AnimatePresence>
          {showMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-8 bg-slate-800 border border-slate-700 rounded-lg shadow-lg py-2 z-50 min-w-48"
            >
              <button
                onClick={() => {
                  onPin(chat.id);
                  e.stopPropagation();
                }}
                className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
              >
                <Pin className="w-4 h-4" />
                <span>{chat.pinned ? 'Desfijar' : 'Fijar'}</span>
              </button>
              <button
                onClick={() => {
                  onStar(chat.id);
                  e.stopPropagation();
                }}
                className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
              >
                <Star className="w-4 h-4" />
                <span>{chat.starred ? 'Desdestacar' : 'Destacar'}</span>
              </button>
              <button
                onClick={() => {
                  onExport(chat.id);
                  e.stopPropagation();
                }}
                className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Exportar</span>
              </button>
              <button
                onClick={() => {
                  onArchive(chat.id);
                  e.stopPropagation();
                }}
                className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
              >
                <Archive className="w-4 h-4" />
                <span>Archivar</span>
              </button>
              <button
                onClick={() => {
                  onDelete(chat.id);
                  e.stopPropagation();
                }}
                className="w-full px-4 py-2 text-left text-red-400 hover:bg-slate-700 flex items-center space-x-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>Eliminar</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Chats;
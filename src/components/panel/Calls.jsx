import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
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
  Tag,
  Volume1,
  Volume2 as Volume2Icon,
  VolumeX as VolumeXIcon,
  Mic,
  User as UserIcon,
  Calendar,
  Clock as ClockIcon,
  PhoneCall,
  MessageSquare,
  PhoneMissed,
  Circle,
  Zap,
  Activity,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  Signal,
  AlertTriangle,
  Star,
  Mail,
  FileText,
  List,
  Grid
} from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useLocale } from '../../contexts/LocaleContext';

const Calls = () => {
  const { t } = useLocale();
  const initialCalls = [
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
      size: 150000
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
      size: 120000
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
      size: 200000
    }
  ];

  const [calls, setCalls] = useLocalStorage('ass-promesa-calls', initialCalls);
  const [selectedCall, setSelectedCall] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCall, setNewCall] = useState({
    client: '',
    duration: 120,
    result: 'atendida',
    agent: 'Agente 1',
    tags: [],
    transcript: '',
    voice: 'Voz A',
    sentiment: 'neutral'
  });
  const [showCallMenu, setShowCallMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [newTag, setNewTag] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const audioRef = useRef(null);

  const voiceOptions = [
    { id: 'Voz A', name: 'Voz A - Masculina Clara', description: 'Voz clara y profesional' },
    { id: 'Voz B', name: 'Voz B - Femenina Cálida', description: 'Voz amable y empática' },
    { id: 'Voz C', name: 'Voz C - Neutra Profesional', description: 'Voz equilibrada y formal' },
    { id: 'Voz D', name: 'Voz D - Formal Autoritaria', description: 'Voz firme y confiable' },
  ];

  const totalCalls = calls.length;
  const totalDuration = calls.reduce((sum, call) => sum + call.duration, 0);
  const averageDuration = totalCalls > 0 ? Math.round(totalDuration / totalCalls) : 0;
  const successRate = totalCalls > 0 
    ? Math.round((calls.filter(c => c.result === 'atendida').length / totalCalls) * 100) 
    : 0;

  const filteredCalls = calls.filter(call => {
    const matchesSearch = call.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         call.transcript.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         call.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (filter === 'all') return matchesSearch;
    if (filter === 'atendida') return matchesSearch && call.result === 'atendida';
    if (filter === 'mensaje') return matchesSearch && call.result === 'mensaje';
    if (filter === 'no contestó') return matchesSearch && call.result === 'no contestó';
    if (filter === 'activo') return matchesSearch && call.connected;
    if (filter === 'inactivo') return matchesSearch && !call.connected;
    
    return matchesSearch;
  });

  const handleAddCall = () => {
    if (!newCall.client.trim()) return;

    const call = {
      id: Date.now(),
      ...newCall,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      lastMessage: newCall.transcript.substring(0, 30) + '...',
      connected: Math.random() > 0.5,
      avatar: newCall.client.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase(),
      keywords: newCall.transcript.split(/\s+/).slice(0, 3).map(w => w.toLowerCase()),
      size: Math.floor(Math.random() * 1000000) + 100000
    };

    setCalls([call, ...calls]);
    setNewCall({
      client: '',
      duration: 120,
      result: 'atendida',
      agent: 'Agente 1',
      tags: [],
      transcript: '',
      voice: 'Voz A',
      sentiment: 'neutral'
    });
    setShowAddForm(false);
  };

  const handleDeleteCall = (callId) => {
    setCalls(calls.filter(call => call.id !== callId));
    if (selectedCall?.id === callId) setSelectedCall(null);
    setShowCallMenu(false);
  };

  const handleArchiveCall = (callId) => {
    setCalls(calls.filter(call => call.id !== callId));
    if (selectedCall?.id === callId) setSelectedCall(null);
    setShowCallMenu(false);
  };

  const handleExportAudio = (callId) => {
    const call = calls.find(c => c.id === callId);
    if (!call || !call.audio_base64) return;

    const link = document.createElement('a');
    link.href = call.audio_base64;
    link.download = `${call.client.replace(/\s+/g, '_')}_llamada_${call.id}.wav`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowCallMenu(false);
  };

  const handleAddTag = (callId) => {
    if (!newTag.trim()) return;

    setCalls(calls.map(call => {
      if (call.id === callId) {
        const newTags = [...call.tags, newTag.trim()];
        return { ...call, tags: [...new Set(newTags)] };
      }
      return call;
    }));
    setNewTag('');
  };

  const handleRemoveTag = (callId, tagToRemove) => {
    setCalls(calls.map(call => {
      if (call.id === callId) {
        const newTags = call.tags.filter(tag => tag !== tagToRemove);
        return { ...call, tags: newTags };
      }
      return call;
    }));
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  useEffect(() => {
    setShowCallMenu(false);
  }, [selectedCall]);

  const getResultIcon = (result) => {
    if (result === 'atendida') return <PhoneCall className="w-4 h-4 text-green-500" />;
    if (result === 'mensaje') return <MessageSquare className="w-4 h-4 text-yellow-500" />;
    return <PhoneMissed className="w-4 h-4 text-red-500" />;
  };

  const getResultColor = (result) => {
    if (result === 'atendida') return 'bg-green-500/20 text-green-400';
    if (result === 'mensaje') return 'bg-yellow-500/20 text-yellow-400';
    return 'bg-red-500/20 text-red-400';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="h-full bg-gradient-overlay rounded-2xl border border-slate-700/50 backdrop-blur-sm overflow-hidden flex flex-col"
    >
      {/* Header Principal */}
      <div className="p-6 border-b border-slate-700/50 bg-slate-800/30">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">{t('calls.header_title')}</h1>
            <p className="text-slate-400">{t('calls.header_desc')}</p>
          </div>
          <motion.button
            onClick={() => setShowAddForm(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors flex items-center"
            title="Agregar nueva llamada"
          >
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-blue-600/30 to-blue-800/30 rounded-xl p-4 border border-blue-500/30">
            <div className="flex items-center space-x-2 mb-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              <span className="text-slate-300">{t('calls.stats.total')}</span>
            </div>
            <div className="text-2xl font-bold text-white">{totalCalls}</div>
          </div>
          
          <div className="bg-gradient-to-r from-green-600/30 to-green-800/30 rounded-xl p-4 border border-green-500/30">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-slate-300">{t('calls.stats.success')}</span>
            </div>
            <div className="text-2xl font-bold text-green-400">{successRate}%</div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-600/30 to-purple-800/30 rounded-xl p-4 border border-purple-500/30">
            <div className="flex items-center space-x-2 mb-2">
              <ClockIcon className="w-5 h-5 text-purple-400" />
              <span className="text-slate-300">{t('calls.stats.avg_duration')}</span>
            </div>
            <div className="text-2xl font-bold text-purple-400">{averageDuration}s</div>
          </div>
          
          <div className="bg-gradient-to-r from-cyan-600/30 to-cyan-800/30 rounded-xl p-4 border border-cyan-500/30">
            <div className="flex items-center space-x-2 mb-2">
              <Signal className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-300">{t('calls.stats.online')}</span>
            </div>
            <div className="text-2xl font-bold text-cyan-400">{calls.filter(c => c.connected).length}</div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="flex-1 overflow-hidden p-6">
        <div className="flex h-full gap-6">
          {/* Panel Izquierdo - Lista de Llamadas */}
          <div className="w-1/3 bg-slate-900/30 rounded-xl border border-slate-700/50 backdrop-blur-sm p-4 flex flex-col">
            {/* Filtros */}
            <div className="mb-4">
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={t('search.calls')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                >
                  <option value="all">{t('calls.filters.all')}</option>
                  <option value="atendida">{t('calls.filters.attended')}</option>
                  <option value="mensaje">{t('calls.filters.message')}</option>
                  <option value="no contestó">{t('calls.filters.missed')}</option>
                  <option value="activo">{t('calls.filters.active')}</option>
                  <option value="inactivo">{t('calls.filters.inactive')}</option>
                </select>
              </div>
            </div>

            {/* Lista de Llamadas */}
            <div className="flex-1 overflow-y-auto">
              {filteredCalls.length > 0 ? (
                filteredCalls.map((call) => (
                  <motion.div
                    key={call.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    onClick={() => setSelectedCall(call)}
                    whileHover={{ backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
                    className={`p-3 border-b border-slate-700/30 cursor-pointer transition-colors rounded-lg mb-2 ${
                      selectedCall?.id === call.id 
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-l-4 border-blue-500' 
                        : 'hover:bg-slate-800/30'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {/* Avatar del cliente */}
                      <div className="relative flex-shrink-0">
                        <div className={`w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center ${
                          selectedCall?.id === call.id ? 'ring-2 ring-blue-400' : ''
                        }`}>
                          <span className="text-white font-bold text-sm">{call.avatar}</span>
                        </div>
                        {call.connected && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-slate-900 rounded-full"></div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0 overflow-hidden">
                        {/* Nombre del cliente y hora */}
                        <div className="flex items-center justify-between mb-1">
                          <p className={`font-medium truncate ${
                            selectedCall?.id === call.id ? 'text-white' : 'text-white'
                          }`}>{call.client}</p>
                          <div className="flex items-center space-x-2">
                            <span className="text-slate-500 text-sm flex items-center">
                              <ClockIcon className="w-3 h-3 mr-1" />
                              {call.time}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${
                              getResultColor(call.result)
                            }`}>
                              {getResultIcon(call.result)}
                              {call.result}
                            </span>
                          </div>
                        </div>
                        
                        {/* Último mensaje */}
                        <p className="text-slate-400 text-sm truncate mb-2 flex items-start">
                          <MessageSquare className="w-3 h-3 mt-0.5 mr-1 text-slate-500 flex-shrink-0" />
                          {call.lastMessage}
                        </p>
                        
                        {/* Etiquetas */}
                        <div className="flex flex-wrap gap-1">
                          {call.tags.slice(0, 2).map((tag, index) => (
                            <span key={index} className="bg-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded-full flex items-center">
                              <Tag className="w-3 h-3 mr-1" />
                              {tag}
                            </span>
                          ))}
                          {call.tags.length > 2 && (
                            <span className="bg-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded-full">
                              +{call.tags.length - 2}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="p-8 text-center">
                  <Phone className="w-12 h-12 text-slate-500 mx-auto mb-2" />
                  <p className="text-slate-400">{t('calls.empty.title')}</p>
                </div>
              )}
            </div>
          </div>

          {/* Panel Derecho - Detalles */}
          <div className="flex-1 bg-slate-900/20 rounded-xl border border-slate-700/50 backdrop-blur-sm p-4">
            {selectedCall ? (
              <>
                {/* Header del detalle */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-700/50">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{selectedCall.avatar}</span>
                      </div>
                      {selectedCall.connected && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-slate-900 rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-white">{selectedCall.client}</h2>
                      <p className="text-slate-400 text-sm">
                        {selectedCall.connected ? t('calls.detail.online') : t('calls.detail.offline')}
                        {selectedCall.lastSeen !== 'online' && ` • ${t('calls.detail.last_seen_prefix')} ${selectedCall.lastSeen}`}
                      </p>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <motion.button
                      onClick={() => setShowCallMenu(!showCallMenu)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                      title={t('calls.menu.title')}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </motion.button>
                    
                    <AnimatePresence>
                      {showCallMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          className="absolute right-0 top-12 bg-slate-800 border border-slate-700 rounded-lg shadow-lg py-2 z-50 min-w-48"
                        >
                          <button
                            onClick={() => handleExportAudio(selectedCall.id)}
                            className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                          >
                            <Download className="w-4 h-4" />
                            <span>{t('calls.menu.download_audio')}</span>
                          </button>
                          <button
                            onClick={() => handleArchiveCall(selectedCall.id)}
                            className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
                          >
                            <Archive className="w-4 h-4" />
                            <span>{t('calls.menu.archive')}</span>
                          </button>
                          <button
                            onClick={() => handleDeleteCall(selectedCall.id)}
                            className="w-full px-4 py-2 text-left text-red-400 hover:bg-slate-700 flex items-center space-x-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>{t('calls.menu.delete')}</span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Detalles de la llamada */}
                <div className="space-y-6">
                  {/* Información básica */}
                  <div className="bg-gradient-overlay rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
                    <h3 className="text-lg font-medium text-white mb-4">{t('calls.info.title')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-slate-400 text-sm">{t('calls.info.duration')}</p>
                        <p className="text-white font-medium">{selectedCall.duration} {t('calls.info.seconds_suffix')}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">{t('calls.info.result')}</p>
                        <p className={`font-medium ${
                          selectedCall.result === 'atendida' ? 'text-green-400' :
                          selectedCall.result === 'mensaje' ? 'text-yellow-400' :
                          'text-red-400'
                        }`}>
                          {selectedCall.result}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">{t('calls.info.agent')}</p>
                        <p className="text-white font-medium">{selectedCall.agent}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">{t('calls.info.voice')}</p>
                        <p className="text-white font-medium">{selectedCall.voice}</p>
                      </div>
                    </div>
                  </div>

                  {/* Reproductor de audio */}
                  <div className="bg-gradient-overlay rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
                    <h3 className="text-lg font-medium text-white mb-4">{t('calls.audio.title')}</h3>
                    <div className="bg-slate-800/30 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <motion.button
                            onClick={togglePlay}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 bg-blue-500 rounded-full text-white"
                          >
                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          </motion.button>
                          
                          <div className="flex items-center space-x-2">
                            <Volume2Icon className="w-4 h-4 text-slate-400" />
                            <input
                              type="range"
                              min="0"
                              max="1"
                              step="0.01"
                              value={volume}
                              onChange={handleVolumeChange}
                              className="w-24 accent-blue-500"
                            />
                          </div>
                        </div>
                        
                        <motion.button
                          onClick={() => handleExportAudio(selectedCall.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors"
                          title={t('calls.menu.download_audio')}
                        >
                          <Download className="w-4 h-4" />
                        </motion.button>
                      </div>
                      
                      <audio
                        ref={audioRef}
                        src={selectedCall.audio_base64}
                        onEnded={() => setIsPlaying(false)}
                        className="w-full mt-2"
                      />
                    </div>
                    <p className="text-slate-400 text-sm mt-2">{t('calls.audio.size')}: {(selectedCall.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>

                  {/* Transcripción */}
                  <div className="bg-gradient-overlay rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
                    <h3 className="text-lg font-medium text-white mb-4">{t('calls.transcript.title')}</h3>
                    <div className="bg-slate-800/30 rounded-lg p-4">
                      <p className="text-slate-300 leading-relaxed whitespace-pre-line">{selectedCall.transcript}</p>
                    </div>
                  </div>

                  {/* Etiquetas */}
                  <div className="bg-gradient-overlay rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
                    <h3 className="text-lg font-medium text-white mb-4">{t('calls.tags.title')}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {selectedCall.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center space-x-1 bg-slate-700 text-slate-300 text-sm px-3 py-1.5 rounded-full"
                        >
                          <Tag className="w-3 h-3" />
                          <span>{tag}</span>
                          <button
                            onClick={() => handleRemoveTag(selectedCall.id, tag)}
                            className="text-slate-400 hover:text-white"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder={t('calls.tags.placeholder')}
                        className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onKeyPress={(e) => e.key === 'Enter' && handleAddTag(selectedCall.id)}
                      />
                      <motion.button
                        onClick={() => handleAddTag(selectedCall.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        {t('calls.tags.add')}
                      </motion.button>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="bg-gradient-overlay rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
                    <h3 className="text-lg font-medium text-white mb-4">{t('calls.metadata.title')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-slate-400 text-sm">{t('calls.metadata.sentiment')}</p>
                        <p className={`font-medium capitalize ${
                          selectedCall.sentiment === 'positivo' ? 'text-green-400' :
                          selectedCall.sentiment === 'negativo' ? 'text-red-400' :
                          'text-slate-400'
                        }`}>
                          {selectedCall.sentiment}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">{t('calls.metadata.keywords')}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedCall.keywords.map((keyword, index) => (
                            <span key={index} className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded">
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <Phone className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-400 text-lg">{t('calls.empty.select')}</p>
                  <p className="text-slate-500 text-sm mt-2">{t('calls.empty.create')}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Formulario de nueva llamada */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAddForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-overlay rounded-2xl border border-slate-700/50 backdrop-blur-sm p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">{t('calls.new.title')}</h3>
                <motion.button
                  onClick={() => setShowAddForm(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-slate-300 text-sm mb-2">{t('calls.new.client_label')}</label>
                  <input
                    type="text"
                    value={newCall.client}
                    onChange={(e) => setNewCall({...newCall, client: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={t('calls.new.client_placeholder')}
                  />
                </div>
                
                <div>
                  <label className="block text-slate-300 text-sm mb-2">{t('calls.new.duration_label')}</label>
                  <input
                    type="number"
                    value={newCall.duration}
                    onChange={(e) => setNewCall({...newCall, duration: parseInt(e.target.value) || 0})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="1"
                  />
                </div>
                
                <div>
                  <label className="block text-slate-300 text-sm mb-2">{t('calls.new.result_label')}</label>
                  <select
                    value={newCall.result}
                    onChange={(e) => setNewCall({...newCall, result: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="atendida">{t('calls.new.result.attended')}</option>
                    <option value="mensaje">{t('calls.new.result.message')}</option>
                    <option value="no contestó">{t('calls.new.result.missed')}</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-slate-300 text-sm mb-2">{t('calls.new.agent_label')}</label>
                  <select
                    value={newCall.agent}
                    onChange={(e) => setNewCall({...newCall, agent: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Agente 1">Agente 1</option>
                    <option value="Agente 2">Agente 2</option>
                    <option value="Agente 3">Agente 3</option>
                    <option value="Agente 4">Agente 4</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-slate-300 text-sm mb-2">{t('calls.new.transcript_label')}</label>
                  <textarea
                    value={newCall.transcript}
                    onChange={(e) => setNewCall({...newCall, transcript: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder={t('calls.new.transcript_placeholder')}
                  />
                </div>
                
                <div>
                  <label className="block text-slate-300 text-sm mb-2">{t('calls.new.voice_label')}</label>
                  <select
                    value={newCall.voice}
                    onChange={(e) => setNewCall({...newCall, voice: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {voiceOptions.map((voice) => (
                      <option key={voice.id} value={voice.id}>
                        {voice.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-slate-300 text-sm mb-2">{t('calls.new.sentiment_label')}</label>
                  <select
                    value={newCall.sentiment}
                    onChange={(e) => setNewCall({...newCall, sentiment: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="positivo">{t('calls.new.sentiment.positive')}</option>
                    <option value="neutral">{t('calls.new.sentiment.neutral')}</option>
                    <option value="negativo">{t('calls.new.sentiment.negative')}</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <motion.button
                  onClick={() => setShowAddForm(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  {t('calls.new.cancel')}
                </motion.button>
                <motion.button
                  onClick={handleAddCall}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-6 py-2 rounded-lg transition-all duration-300 flex items-center"
                >
                  <Plus className="w-4 h-4 inline mr-2" />
                  {t('calls.new.create')}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Calls;

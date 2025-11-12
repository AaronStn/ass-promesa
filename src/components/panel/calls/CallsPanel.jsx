// src/components/panel/calls/CallsPanel.jsx
import React, { useState, useEffect } from 'react';
import { Phone, PhoneCall, Filter, Download, Calendar, Tag, Activity, Clock, User, Search } from 'lucide-react';
import CallItem from './CallItem';
import CallComposer from './CallComposer';
import CallsAnalytics from './CallsAnalytics';
import CallMetaModal from './CallMetaModal';

const CallsPanel = () => {
  const [calls, setCalls] = useState([]);
  const [filteredCalls, setFilteredCalls] = useState([]);
  const [showComposer, setShowComposer] = useState(false);
  const [selectedCall, setSelectedCall] = useState(null);
  const [filters, setFilters] = useState({
    date: '',
    agent: '',
    result: '',
    client: '',
    search: ''
  });
  const [viewMode, setViewMode] = useState('list');

  // Cargar llamadas del localStorage
  useEffect(() => {
    try {
      const savedCalls = localStorage.getItem('asspromesa_calls_v1');
      if (savedCalls) {
        const parsedCalls = JSON.parse(savedCalls);
        setCalls(parsedCalls);
      } else {
        // Datos de ejemplo si no hay llamadas guardadas
        const exampleCalls = [
          {
            id: '1',
            client: 'Clínica Santa Fe',
            agent: 'Agente 1',
            timestamp: new Date().toISOString(),
            duration: 123,
            result: 'atendida',
            tags: ['seguimiento', 'demo'],
            audio_base64: 'data:audio/mp3;base64,SUQzBAAAAAABEVRYWFgAAAAtAAADY29tbWVudABCaWdTb3VuZEJhbmsuY29tIC8gTGFTb25vdGhlcXVlLm9yZwBURU5DAAAAHQAAA1N3aXRjaCBQbHVzIMKpIE5DSCBTb2Z0d2FyZQBUSVQyAAAABgAAAzIyMzUAVFNTRQAAAA8AAANMYXZmNTcuODMuMTAwAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV',
            transcript: 'Hola, le llamamos desde ASS Promesa para confirmar su cita.',
            voice: 'Voz Femenina Cálida',
            sentiment: 'positivo',
            read: false
          },
          {
            id: '2',
            client: 'Pyme Innovatech',
            agent: 'Agente 2',
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            duration: 95,
            result: 'mensaje',
            tags: ['soporte', 'urgente'],
            audio_base64: 'data:audio/mp3;base64,SUQzBAAAAAABEVRYWFgAAAAtAAADY29tbWVudABCaWdTb3VuZEJhbmsuY29tIC8gTGFTb25vdGhlcXVlLm9yZwBURU5DAAAAHQAAA1N3aXRjaCBQbHVzIMKpIE5DSCBTb2Z0d2FyZQBUSVQyAAAABgAAAzIyMzUAVFNTRQAAAA8AAANMYXZmNTcuODMuMTAwAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV',
            transcript: 'Buenos días, necesito soporte urgente. Tengo problemas con el módulo de facturación.',
            voice: 'Voz Masculina Profesional',
            sentiment: 'neutral',
            read: true
          },
          {
            id: '3',
            client: 'Centro Médico Armonía',
            agent: 'Agente 3',
            timestamp: new Date(Date.now() - 172800000).toISOString(),
            duration: 240,
            result: 'atendida',
            tags: ['ayuda', 'implementación'],
            audio_base64: 'data:audio/mp3;base64,SUQzBAAAAAABEVRYWFgAAAAtAAADY29tbWVudABCaWdTb3VuZEJhbmsuY29tIC8gTGFTb25vdGhlcXVlLm9yZwBURU5DAAAAHQAAA1N3aXRjaCBQbHVzIMKpIE5DSCBTb2Z0d2FyZQBUSVQyAAAABgAAAzIyMzUAVFNTRQAAAA8AAANMYXZmNTcuODMuMTAwAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV',
            transcript: 'Excelente, todo funcionando perfecto. Muchas gracias por la ayuda en la implementación.',
            voice: 'Voz Femenina Cálida',
            sentiment: 'positivo',
            read: true
          }
        ];
        setCalls(exampleCalls);
        localStorage.setItem('asspromesa_calls_v1', JSON.stringify(exampleCalls));
      }
    } catch (error) {
      console.error('Error loading calls:', error);
      // Datos de ejemplo en caso de error
      const exampleCalls = [
        {
          id: '1',
          client: 'Clínica Santa Fe',
          agent: 'Agente 1',
          timestamp: new Date().toISOString(),
          duration: 123,
          result: 'atendida',
          tags: ['seguimiento', 'demo'],
          audio_base64: 'data:audio/mp3;base64,SUQzBAAAAAABEVRYWFgAAAAtAAADY29tbWVudABCaWdTb3VuZEJhbmsuY29tIC8gTGFTb25vdGhlcXVlLm9yZwBURU5DAAAAHQAAA1N3aXRjaCBQbHVzIMKpIE5DSCBTb2Z0d2FyZQBUSVQyAAAABgAAAzIyMzUAVFNTRQAAAA8AAANMYXZmNTcuODMuMTAwAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV',
          transcript: 'Hola, le llamamos desde ASS Promesa para confirmar su cita.',
          voice: 'Voz Femenina Cálida',
          sentiment: 'positivo',
          read: false
        }
      ];
      setCalls(exampleCalls);
      localStorage.setItem('asspromesa_calls_v1', JSON.stringify(exampleCalls));
    }
  }, []);

  // Guardar llamadas en localStorage
  useEffect(() => {
    try {
      localStorage.setItem('asspromesa_calls_v1', JSON.stringify(calls));
    } catch (error) {
      console.error('Error saving calls:', error);
    }
    applyFilters();
  }, [calls]);

  // Aplicar filtros
  const applyFilters = () => {
    let filtered = [...calls];
    
    if (filters.date) {
      filtered = filtered.filter(call => 
        call.timestamp.startsWith(filters.date)
      );
    }
    if (filters.agent) {
      filtered = filtered.filter(call => 
        call.agent.toLowerCase().includes(filters.agent.toLowerCase())
      );
    }
    if (filters.result) {
      filtered = filtered.filter(call => call.result === filters.result);
    }
    if (filters.client) {
      filtered = filtered.filter(call => 
        call.client.toLowerCase().includes(filters.client.toLowerCase())
      );
    }
    if (filters.search) {
      filtered = filtered.filter(call => 
        call.client.toLowerCase().includes(filters.search.toLowerCase()) ||
        call.transcript.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredCalls(filtered);
  };

  // Actualizar filtros
  useEffect(() => {
    applyFilters();
  }, [filters, calls]);

  // Crear nueva llamada
  const handleCreateCall = (callData) => {
    const newCall = {
      id: Date.now().toString(),
      ...callData,
      timestamp: new Date().toISOString(),
      read: false
    };
    setCalls(prev => [newCall, ...prev]);
    setShowComposer(false);
  };

  // Eliminar llamada
  const handleDeleteCall = (callId) => {
    setCalls(prev => prev.filter(call => call.id !== callId));
  };

  // Marcar como leído
  const markAsRead = (callId) => {
    setCalls(prev => prev.map(call => 
      call.id === callId ? { ...call, read: true } : call
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-600 rounded-xl">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Gestión de Llamadas</h1>
                <p className="text-slate-400">Registro y análisis de comunicaciones</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setViewMode(viewMode === 'list' ? 'analytics' : 'list')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  viewMode === 'analytics' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                <Activity className="w-4 h-4 inline mr-2" />
                {viewMode === 'list' ? 'Ver Analíticas' : 'Ver Llamadas'}
              </button>
              <button
                onClick={() => setShowComposer(true)}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all flex items-center space-x-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Nueva Llamada</span>
              </button>
            </div>
          </div>

          {/* Filtros */}
          <div className="bg-slate-800 rounded-xl p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => setFilters(prev => ({ ...prev, date: e.target.value }))}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Agente"
                value={filters.agent}
                onChange={(e) => setFilters(prev => ({ ...prev, agent: e.target.value }))}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Cliente"
                value={filters.client}
                onChange={(e) => setFilters(prev => ({ ...prev, client: e.target.value }))}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={filters.result}
                onChange={(e) => setFilters(prev => ({ ...prev, result: e.target.value }))}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todos los resultados</option>
                <option value="atendida">Atendida</option>
                <option value="no_contesto">No contestó</option>
                <option value="mensaje">Mensaje</option>
                <option value="error">Error</option>
              </select>
              <button
                onClick={() => setFilters({ date: '', agent: '', result: '', client: '', search: '' })}
                className="px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg font-medium transition-all flex items-center justify-center space-x-2"
              >
                <Filter className="w-4 h-4" />
                <span>Limpiar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Contenido */}
        {viewMode === 'list' ? (
          <div className="space-y-6">
            {/* Estadísticas rápidas */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="bg-slate-800 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Total Llamadas</p>
                    <p className="text-2xl font-bold text-white">{calls.length}</p>
                  </div>
                  <PhoneCall className="w-8 h-8 text-blue-500" />
                </div>
              </div>
              <div className="bg-slate-800 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Atendidas</p>
                    <p className="text-2xl font-bold text-green-500">
                      {calls.filter(c => c.result === 'atendida').length}
                    </p>
                  </div>
                  <User className="w-8 h-8 text-green-500" />
                </div>
              </div>
              <div className="bg-slate-800 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Duración Promedio</p>
                    <p className="text-2xl font-bold text-white">
                      {calls.length > 0 
                        ? Math.round(calls.reduce((acc, call) => acc + call.duration, 0) / calls.length) + 's'
                        : '0s'
                      }
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-yellow-500" />
                </div>
              </div>
              <div className="bg-slate-800 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Pendientes</p>
                    <p className="text-2xl font-bold text-orange-500">
                      {calls.filter(c => !c.read).length}
                    </p>
                  </div>
                  <Activity className="w-8 h-8 text-orange-500" />
                </div>
              </div>
            </div>

            {/* Lista de llamadas */}
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Historial de Llamadas</h2>
                <span className="text-slate-400">{filteredCalls.length} registros</span>
              </div>
              
              {filteredCalls.length === 0 ? (
                <div className="text-center py-12">
                  <Phone className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 text-lg">No hay llamadas registradas</p>
                  <p className="text-slate-500">Crea tu primera llamada para comenzar</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredCalls.map((call) => (
                    <CallItem
                      key={call.id}
                      call={call}
                      onDelete={handleDeleteCall}
                      onOpenDetails={setSelectedCall}
                      onMarkAsRead={markAsRead}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <CallsAnalytics calls={calls} />
        )}

        {/* Modal de compositor */}
        {showComposer && (
          <CallComposer
            onClose={() => setShowComposer(false)}
            onCreate={handleCreateCall}
          />
        )}

        {/* Modal de detalles */}
        {selectedCall && (
          <CallMetaModal
            call={selectedCall}
            onClose={() => setSelectedCall(null)}
            onDelete={handleDeleteCall}
            onUpdate={(updatedCall) => {
              setCalls(prev => prev.map(call => 
                call.id === selectedCall.id ? updatedCall : call
              ));
            }}
          />
        )}
      </div>
    </div>
  );
};

export default CallsPanel;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Download, Eye, Trash2, Tag, Clock, User, Archive } from 'lucide-react';
import CallItem from './CallItem';
import { callsService } from '../../../services/callsService';

const CallList = ({ calls, onDeleteCall, onUpdateCall, onExportAudio }) => {
  const [selectedCall, setSelectedCall] = useState(null);
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState('desc');

  const sortedCalls = [...calls].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (sortBy === 'timestamp') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const getResultColor = (result) => {
    switch (result) {
      case 'atendida': return 'text-green-400';
      case 'mensaje': return 'text-yellow-400';
      case 'no contestó': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getResultIcon = (result) => {
    switch (result) {
      case 'atendida': return <Phone className="w-4 h-4 text-green-400" />;
      case 'mensaje': return <Archive className="w-4 h-4 text-yellow-400" />;
      case 'no contestó': return <XCircle className="w-4 h-4 text-red-400" />;
      default: return <Phone className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header de la lista */}
      <div className="p-4 border-b border-slate-700/50 bg-slate-800/30 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">
          Registro de Llamadas ({calls.length})
        </h3>
        
        <div className="flex items-center space-x-3">
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field);
              setSortOrder(order);
            }}
            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-1 text-white text-sm"
          >
            <option value="timestamp-desc">Fecha descendente</option>
            <option value="timestamp-asc">Fecha ascendente</option>
            <option value="duration-desc">Duración descendente</option>
            <option value="duration-asc">Duración ascendente</option>
            <option value="client-asc">Cliente A-Z</option>
            <option value="client-desc">Cliente Z-A</option>
          </select>
        </div>
      </div>

      {/* Lista de llamadas */}
      <div className="flex-1 overflow-y-auto">
        {sortedCalls.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Phone className="w-16 h-16 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">No hay llamadas registradas</p>
              <p className="text-slate-500 text-sm">Cree su primera llamada para comenzar</p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-700/30">
            {sortedCalls.map((call) => (
              <CallItem
                key={call.id}
                call={call}
                onDelete={onDeleteCall}
                onUpdate={onUpdateCall}
                onExport={onExportAudio}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CallList;
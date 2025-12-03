// src/components/panel/calls/CallsAnalytics.jsx
import React, { useState } from 'react';
import { Activity, Phone, Clock, User, TrendingUp, Calendar, Download } from 'lucide-react';
import { useLocale } from '../../../contexts/LocaleContext';

const CallsAnalytics = ({ calls }) => {
  const [timeRange, setTimeRange] = useState('7d');
  const { t } = useLocale();

  // Calcular métricas
  const totalCalls = calls.length;
  const attendedCalls = calls.filter(c => c.result === 'atendida').length;
  const averageDuration = totalCalls > 0 
    ? Math.round(calls.reduce((acc, call) => acc + call.duration, 0) / totalCalls)
    : 0;
  const successRate = totalCalls > 0 ? Math.round((attendedCalls / totalCalls) * 100) : 0;

  // Métricas por resultado
  const resultStats = {
    atendida: calls.filter(c => c.result === 'atendida').length,
    no_contesto: calls.filter(c => c.result === 'no_contesto').length,
    mensaje: calls.filter(c => c.result === 'mensaje').length,
    error: calls.filter(c => c.result === 'error').length
  };

  // Métricas por sentimiento
  const sentimentStats = {
    positivo: calls.filter(c => c.sentiment === 'positivo').length,
    neutral: calls.filter(c => c.sentiment === 'neutral').length,
    negativo: calls.filter(c => c.sentiment === 'negativo').length
  };

  // Métricas por agente
  const agentStats = calls.reduce((acc, call) => {
    acc[call.agent] = (acc[call.agent] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">{t('calls.analytics_title') || 'Analíticas de Llamadas'}</h2>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">{t('calls.last_7d') || 'Últimos 7 días'}</option>
            <option value="30d">{t('calls.last_30d') || 'Últimos 30 días'}</option>
            <option value="90d">{t('calls.last_90d') || 'Últimos 90 días'}</option>
            <option value="all">{t('calls.all') || 'Todo'}</option>
          </select>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>{t('calls.export') || 'Exportar'}</span>
          </button>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('calls.total') || 'Total Llamadas'}</p>
              <p className="text-3xl font-bold text-white">{totalCalls}</p>
            </div>
            <div className="p-3 bg-blue-600 rounded-lg">
              <Phone className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        
        <div className="bg-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('calls.success_rate')}</p>
              <p className="text-3xl font-bold text-green-500">{successRate}%</p>
            </div>
            <div className="p-3 bg-green-600 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('calls.avg_duration')}</p>
              <p className="text-3xl font-bold text-white">
                {Math.floor(averageDuration / 60)}:{(averageDuration % 60).toString().padStart(2, '0')}
              </p>
            </div>
            <div className="p-3 bg-yellow-600 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('calls.attended')}</p>
              <p className="text-3xl font-bold text-green-500">{attendedCalls}</p>
            </div>
            <div className="p-3 bg-green-600 rounded-lg">
              <User className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos y distribuciones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribución por resultado */}
        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Distribución por Resultado</h3>
          <div className="space-y-3">
            {Object.entries(resultStats).map(([result, count]) => {
              const percentage = totalCalls > 0 ? Math.round((count / totalCalls) * 100) : 0;
              const color = result === 'atendida' ? 'bg-green-500' : 
                           result === 'no_contesto' ? 'bg-red-500' : 
                           result === 'mensaje' ? 'bg-yellow-500' : 'bg-gray-500';
              
              return (
                <div key={result} className="flex items-center space-x-3">
                  <div className="w-24 text-sm text-slate-300 capitalize">
                    {result.replace('_', ' ')}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm text-slate-400 mb-1">
                      <span>{count} llamadas</span>
                      <span>{percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-full">
                      <div 
                        className={`h-2 rounded-full ${color}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Distribución por sentimiento */}
        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Distribución por Sentimiento</h3>
          <div className="space-y-3">
            {Object.entries(sentimentStats).map(([sentiment, count]) => {
              const percentage = totalCalls > 0 ? Math.round((count / totalCalls) * 100) : 0;
              const color = sentiment === 'positivo' ? 'bg-green-500' : 
                           sentiment === 'negativo' ? 'bg-red-500' : 'bg-yellow-500';
              
              return (
                <div key={sentiment} className="flex items-center space-x-3">
                  <div className="w-24 text-sm text-slate-300 capitalize">
                    {sentiment}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm text-slate-400 mb-1">
                      <span>{count} llamadas</span>
                      <span>{percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-full">
                      <div 
                        className={`h-2 rounded-full ${color}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Distribución por agente */}
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Distribución por Agente</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(agentStats).map(([agent, count]) => {
            const percentage = totalCalls > 0 ? Math.round((count / totalCalls) * 100) : 0;
            return (
              <div key={agent} className="bg-slate-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white">{agent}</h4>
                  <span className="text-slate-400 text-sm">{percentage}%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-slate-600 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-white text-sm font-medium">{count}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top clientes */}
      {calls.length > 0 && (
        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Top Clientes</h3>
          <div className="space-y-3">
            {Object.entries(
              calls.reduce((acc, call) => {
                acc[call.client] = (acc[call.client] || 0) + 1;
                return acc;
              }, {})
            )
            .sort(([,a], [,b]) => b - a)
            .slice(0, 10)
            .map(([client, count]) => {
              const percentage = totalCalls > 0 ? Math.round((count / totalCalls) * 100) : 0;
              return (
                <div key={client} className="flex items-center space-x-3">
                  <div className="w-32 text-sm text-slate-300 truncate">
                    {client}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm text-slate-400 mb-1">
                      <span>{count} llamadas</span>
                      <span>{percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-full">
                      <div 
                        className="h-2 bg-purple-500 rounded-full"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default CallsAnalytics;
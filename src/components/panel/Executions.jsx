import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Play, AlertTriangle, CheckCircle, Clock, Download, Filter, Trash2, TrendingUp, Cpu, Shield, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getExecutions, saveExecutions, getErrors, saveErrors } from '../../services/dataService';
import { useLocale } from '../../contexts/LocaleContext';

const Executions = () => {
  const { t } = useLocale();
  const [executions, setExecutions] = useState(getExecutions());
  const [errors, setErrors] = useState(getErrors());
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('executionHistory');
    return saved ? JSON.parse(saved) : [];
  });
  const [isExecuting, setIsExecuting] = useState(false);
  const [filter, setFilter] = useState('all');
  const [executionType, setExecutionType] = useState('manual');
  const [stats, setStats] = useState({
    avgExecutionTime: 0,
    totalDuration: 0,
    lastSuccess: null,
    lastError: null,
  });

  // Guardar datos
  useEffect(() => {
    saveExecutions(executions);
    saveErrors(errors);
    localStorage.setItem('executionHistory', JSON.stringify(history));
  }, [executions, errors, history]);

  // Actualizar estadísticas
  useEffect(() => {
    const totalExecTime = history.reduce((sum, exec) => sum + (exec.duration || 0), 0);
    const avgTime = history.length > 0 ? (totalExecTime / history.length).toFixed(2) : 0;

    const lastSuccess = history.find(e => e.status === 'success');
    const lastError = history.find(e => e.status === 'error');

    setStats({
      avgExecutionTime: avgTime,
      totalDuration: totalExecTime,
      lastSuccess: lastSuccess ? new Date(lastSuccess.timestamp).toLocaleString() : null,
      lastError: lastError ? new Date(lastError.timestamp).toLocaleString() : null,
    });
  }, [history]);

  const handleExecute = async () => {
    setIsExecuting(true);

    const newId = executions + 1;
    const timestamp = new Date().toISOString();
    const isError = Math.random() < 0.05;
    const duration = Math.random() * 3000 + 500; // Duración simulada en ms

    const newRecord = {
      id: newId,
      status: isError ? 'error' : 'success',
      timestamp,
      type: executionType,
      duration,
    };

    setExecutions(prev => prev + 1);
    if (isError) {
      setErrors(prev => prev + 1);
    }

    setHistory(prev => [newRecord, ...prev.slice(0, 19)]); // Mantener últimos 20
    setIsExecuting(false);
  };

  const handleRegisterError = () => {
    const newErrors = errors + 1;
    setErrors(newErrors);

    const newRecord = {
      id: executions + 1,
      status: 'error',
      timestamp: new Date().toISOString(),
      type: 'manual',
      duration: 0,
    };

    setHistory(prev => [newRecord, ...prev.slice(0, 19)]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Estado', 'Tipo', 'Duración (ms)', 'Fecha'];
    const rows = history.map(e => [
      e.id,
      e.status,
      e.type,
      e.duration ? e.duration.toFixed(2) : 'N/A',
      new Date(e.timestamp).toLocaleString()
    ].join(','));
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `historial_ejecuciones_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const successRate = executions > 0 ? ((executions - errors) / executions * 100).toFixed(2) : 100;

  // Datos para gráfica
  const chartData = history.slice(0, 10).reverse().map((item, index) => ({
    name: `#${item.id}`,
    éxito: item.status === 'success' ? 1 : 0,
    error: item.status === 'error' ? 1 : 0,
  }));

  const healthStatus = successRate > 90 ? 'excelente' : successRate > 70 ? 'buena' : 'crítica';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row items-start justify-between gap-4">
        <h3 className="text-2xl font-bold text-white">{t('executions.monitor.title')}</h3>
        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${
            healthStatus === 'excelente' ? 'bg-green-900/30 text-green-400' :
            healthStatus === 'buena' ? 'bg-yellow-900/30 text-yellow-400' :
            'bg-red-900/30 text-red-400'
          }`}>
            <Shield className="w-3 h-3" />
            <span>{t('executions.health.label')} {t(`executions.health.${healthStatus === 'crítica' ? 'critica' : healthStatus}`)}</span>
          </div>
        </div>
      </div>

      {/* Métricas avanzadas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-5 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('executions.metrics.total')}</p>
              <p className="text-xl font-bold text-white">{executions.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-5 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('executions.metrics.errors')}</p>
              <p className="text-xl font-bold text-white">{errors}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-5 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('executions.metrics.success_rate')}</p>
              <p className="text-xl font-bold text-white">{successRate}%</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-5 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('executions.metrics.avg_ms')}</p>
              <p className="text-xl font-bold text-white">{stats.avgExecutionTime}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-5 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('executions.metrics.total_duration')}</p>
              <p className="text-xl font-bold text-white">{(stats.totalDuration / 1000).toFixed(2)}s</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gráfica de tendencia */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <h4 className="text-lg font-medium text-white mb-4">{t('executions.trend.title')}</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: 'white' }}
                formatter={(value, name) => [value, name === 'éxito' ? t('executions.status.success') : t('executions.status.error')]}
              />
              <Line type="monotone" dataKey="éxito" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="error" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Controles y acciones */}
      <div className="bg-slate-800/30 rounded-xl p-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div>
            <h4 className="text-lg font-medium text-white mb-2">{t('executions.control.title')}</h4>
            <p className="text-slate-400 text-sm">{t('executions.control.description')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={executionType}
              onChange={(e) => setExecutionType(e.target.value)}
              className="bg-slate-700 text-white rounded-lg px-3 py-2 text-sm"
            >
              <option value="manual">{t('executions.type.manual')}</option>
              <option value="auto">{t('executions.type.auto')}</option>
              <option value="scheduled">{t('executions.type.scheduled')}</option>
            </select>

            <motion.button
              onClick={handleExecute}
              disabled={isExecuting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
            >
              {isExecuting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>{t('executions.actions.execute')}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>{t('executions.actions.execute')}</span>
                </>
              )}
            </motion.button>

            <motion.button
              onClick={handleRegisterError}
              whileHover={{ scale: 1.05 }}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>{t('executions.actions.fail')}</span>
            </motion.button>

            <motion.button
              onClick={exportToCSV}
              whileHover={{ scale: 1.05 }}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>{t('executions.actions.export')}</span>
            </motion.button>

            <motion.button
              onClick={clearHistory}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t('executions.actions.clear')}</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Historial reciente con timeline horizontal */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
          <h4 className="text-lg font-medium text-white">{t('executions.history.title')}</h4>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-slate-700 text-white rounded-lg px-3 py-2 text-sm"
            >
              <option value="all">{t('executions.filters.all')}</option>
              <option value="success">{t('executions.filters.success')}</option>
              <option value="error">{t('executions.filters.error')}</option>
              <option value="pending">{t('executions.filters.pending')}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="flex space-x-4 min-w-max">
            {filteredHistory.length > 0 ? (
              filteredHistory.map((record) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex flex-col p-4 rounded-xl min-w-[200px] ${
                    record.status === 'success' ? 'bg-green-900/20 border border-green-700/50' :
                    record.status === 'error' ? 'bg-red-900/20 border border-red-700/50' :
                    'bg-yellow-900/20 border border-yellow-700/50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {record.status === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : record.status === 'error' ? (
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                    ) : (
                      <Clock className="w-5 h-5 text-yellow-400" />
                    )}
                    <p className="font-medium text-white">#{record.id}</p>
                  </div>
                  <p className="text-slate-400 text-sm mt-2">{t(`executions.type.${record.type}`)}</p>
                  <p className="text-slate-500 text-xs mt-1">
                    {new Date(record.timestamp).toLocaleTimeString()}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">
                    {record.duration ? record.duration.toFixed(2) + ' ms' : 'N/A'}
                  </p>
                </motion.div>
              ))
            ) : (
              <p className="text-slate-500 text-center py-8 w-full">{t('executions.history.empty')}</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Executions;

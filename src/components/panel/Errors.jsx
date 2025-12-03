import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, TrendingUp, XCircle, CheckCircle } from 'lucide-react';
import { getErrors, saveErrors, getExecutions } from '../../services/dataService';
import { useLocale } from '../../contexts/LocaleContext';

const Errors = () => {
  const [errors, setErrors] = useState(getErrors());
  const executions = getExecutions();
  const { t } = useLocale();
  const [errorTypes, setErrorTypes] = useState([
    { id: 1, type: 'Conexión fallida', time: 'Hace 5 min', severity: 'alta', resolved: false },
    { id: 2, type: 'Tiempo de espera', time: 'Hace 15 min', severity: 'media', resolved: false },
    { id: 3, type: 'Permiso denegado', time: 'Hace 30 min', severity: 'baja', resolved: true },
    { id: 4, type: 'Error de autenticación', time: 'Hace 1 hora', severity: 'alta', resolved: false },
    { id: 5, type: 'Base de datos desconectada', time: 'Hace 2 horas', severity: 'media', resolved: true }
  ]);

  const handleResolveError = (id) => {
    const updatedTypes = errorTypes.map(error => 
      error.id === id ? { ...error, resolved: !error.resolved } : error
    );
    setErrorTypes(updatedTypes);
  };

  const handleAddError = () => {
    const newError = {
      id: Date.now(),
      type: 'Nuevo error detectado',
      time: 'Ahora',
      severity: ['baja', 'media', 'alta'][Math.floor(Math.random() * 3)],
      resolved: false
    };
    setErrorTypes([newError, ...errorTypes]);
    setErrors(errors + 1);
  };

  const successRate = executions > 0 ? ((executions - errors) / executions * 100).toFixed(2) : 100;
  const errorRate = executions > 0 ? (errors / executions * 100).toFixed(4) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-end">
        <motion.button
          onClick={handleAddError}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center space-x-2"
        >
          <AlertTriangle className="w-4 h-4" />
          <span>{t('errors.add') || 'Agregar Error'}</span>
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('errors.total')}</p>
              <p className="text-2xl font-bold text-white">{errors}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('errors.rate')}</p>
              <p className="text-2xl font-bold text-white">{errorRate}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <h4 className="text-lg font-medium text-white mb-4">{t('errors.latest') || 'Últimos Errores'}</h4>
        <div className="space-y-3">
          {errorTypes.map((error) => (
            <motion.div
              key={error.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`p-4 rounded-xl border-l-4 ${
                error.severity === 'alta' ? 'border-red-500 bg-red-500/10' :
                error.severity === 'media' ? 'border-yellow-500 bg-yellow-500/10' :
                'border-blue-500 bg-blue-500/10'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      error.severity === 'alta' ? 'bg-red-500/20 text-red-400' :
                      error.severity === 'media' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {error.severity}
                    </span>
                    {error.resolved && (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                        {t('errors.resolved') || 'Resuelto'}
                      </span>
                    )}
                  </div>
                  <h5 className="text-white font-medium mb-1">{error.type}</h5>
                  <p className="text-slate-400 text-sm flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{error.time}</span>
                  </p>
                </div>
                <motion.button
                  onClick={() => handleResolveError(error.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 rounded-lg ${
                    error.resolved 
                      ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' 
                      : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                  }`}
                >
                  {error.resolved ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-slate-800/30 rounded-xl p-6">
        <h4 className="text-lg font-medium text-white mb-4">{t('errors.stats')}</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-2xl font-bold text-red-400">{errors}</div>
            <div className="text-slate-400 text-sm">{t('errors.total')}</div>
          </div>
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400">{errorRate}%</div>
            <div className="text-slate-400 text-sm">{t('errors.rate')}</div>
          </div>
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-2xl font-bold text-green-400">{successRate}%</div>
            <div className="text-slate-400 text-sm">{t('errors.success_rate')}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Errors;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Play, AlertTriangle, CheckCircle } from 'lucide-react';
import { getExecutions, saveExecutions, getErrors, saveErrors } from '../../services/dataService';

const Executions = () => {
  const [executions, setExecutions] = useState(getExecutions());
  const [errors, setErrors] = useState(getErrors());
  const [isExecuting, setIsExecuting] = useState(false);

  useEffect(() => {
    saveExecutions(executions);
    saveErrors(errors);
  }, [executions, errors]);

  const handleExecute = async () => {
    setIsExecuting(true);
    
    // Simulate execution delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newExecutions = executions + 1;
    setExecutions(newExecutions);
    
    // 5% chance of error
    if (Math.random() < 0.05) {
      const newErrors = errors + 1;
      setErrors(newErrors);
    }
    
    setIsExecuting(false);
  };

  const handleRegisterError = () => {
    const newErrors = errors + 1;
    setErrors(newErrors);
  };

  const successRate = executions > 0 ? ((executions - errors) / executions * 100).toFixed(2) : 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <h3 className="text-xl font-semibold text-white">Ejecuciones del Sistema</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Total Ejecuciones</p>
              <p className="text-2xl font-bold text-white">{executions.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Errores</p>
              <p className="text-2xl font-bold text-white">{errors}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Tasa de Éxito</p>
              <p className="text-2xl font-bold text-white">{successRate}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/30 rounded-xl p-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div>
            <h4 className="text-lg font-medium text-white mb-2">Control de Ejecución</h4>
            <p className="text-slate-400 text-sm">Ejecutar el programa o registrar errores</p>
          </div>
          
          <div className="flex space-x-4">
            <motion.button
              onClick={handleExecute}
              disabled={isExecuting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center space-x-2"
            >
              {isExecuting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Ejecutando...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Ejecutar Programa</span>
                </>
              )}
            </motion.button>
            
            <motion.button
              onClick={handleRegisterError}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center space-x-2"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Registrar Fallo</span>
            </motion.button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <h4 className="text-lg font-medium text-white mb-4">Historial Reciente</h4>
        <div className="space-y-3">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
              <div>
                <p className="text-white font-medium">Ejecución #{executions - i}</p>
                <p className="text-slate-400 text-sm">Estado: {Math.random() < 0.95 ? 'Éxito' : 'Fallo'}</p>
              </div>
              <span className="text-slate-400 text-sm">Hace {i + 1} min</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Executions;
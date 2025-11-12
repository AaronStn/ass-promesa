import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, BarChart3, Activity } from 'lucide-react';
import { getExecutions, getErrors } from '../../services/dataService';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const Reports = () => {
  const [reportData, setReportData] = useState([]);
  const [timeRange, setTimeRange] = useState('monthly');
  const executions = getExecutions();
  const errors = getErrors();

  useEffect(() => {
    generateReportData();
  }, [timeRange]);

  const generateReportData = () => {
    if (timeRange === 'monthly') {
      // Datos mensuales
      const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
      const executionsData = [1200, 1100, 1300, 1450, 1600, 1750, 1900, 2100, 2300, 2500, 2800, 3500];
      const errorsData = [5, 3, 4, 2, 3, 1, 2, 3, 1, 2, 3, 12];
      
      const data = months.map((month, index) => ({
        name: month,
        ejecuciones: executionsData[index],
        errores: errorsData[index]
      }));
      setReportData(data);
    } else if (timeRange === 'daily') {
      // Datos diarios
      const days = Array.from({ length: 30 }, (_, i) => `Día ${i + 1}`);
      const data = days.map((day, index) => ({
        name: day,
        ejecuciones: Math.floor(Math.random() * 200) + 50,
        errores: Math.floor(Math.random() * 5)
      }));
      setReportData(data);
    } else if (timeRange === 'weekly') {
      // Datos semanales
      const weeks = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'];
      const data = weeks.map((week, index) => ({
        name: week,
        ejecuciones: Math.floor(Math.random() * 800) + 200,
        errores: Math.floor(Math.random() * 10)
      }));
      setReportData(data);
    }
  };

  const totalExecutions = reportData.reduce((sum, item) => sum + item.ejecuciones, 0);
  const totalErrors = reportData.reduce((sum, item) => sum + item.errores, 0);
  const successRate = totalExecutions > 0 ? ((totalExecutions - totalErrors) / totalExecutions * 100).toFixed(2) : 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-white">Reportes Mensuales</h3>
        <div className="flex items-center space-x-4">
          <label className="text-slate-300 text-sm">Rango:</label>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="monthly">Mensual</option>
            <option value="weekly">Semanal</option>
            <option value="daily">Diario</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Ejecuciones Totales</p>
              <p className="text-2xl font-bold text-white">{totalExecutions.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Errores Totales</p>
              <p className="text-2xl font-bold text-white">{totalErrors}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Tasa de Éxito</p>
              <p className="text-2xl font-bold text-white">{successRate}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <h4 className="text-lg font-medium text-white mb-4">Gráfico de Ejecuciones vs Errores</h4>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={reportData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1E293B', 
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  color: '#F8FAFC'
                }} 
              />
              <Legend />
              <Bar dataKey="ejecuciones" name="Ejecuciones" fill="#3B82F6" />
              <Bar dataKey="errores" name="Errores" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <h4 className="text-lg font-medium text-white mb-4">Tendencia de Rendimiento</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={reportData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1E293B', 
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  color: '#F8FAFC'
                }} 
              />
              <Legend />
              <Line type="monotone" dataKey="ejecuciones" name="Ejecuciones" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="errores" name="Errores" stroke="#EF4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-800/30 rounded-xl p-6">
        <h4 className="text-lg font-medium text-white mb-4">Resumen del Periodo</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-xl font-bold text-blue-400">{reportData.length}</div>
            <div className="text-slate-400 text-sm">Periodos</div>
          </div>
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-xl font-bold text-green-400">{(totalExecutions / reportData.length).toFixed(0)}</div>
            <div className="text-slate-400 text-sm">Promedio Ejecuciones</div>
          </div>
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-xl font-bold text-red-400">{(totalErrors / reportData.length).toFixed(1)}</div>
            <div className="text-slate-400 text-sm">Promedio Errores</div>
          </div>
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-xl font-bold text-yellow-400">{((totalErrors / totalExecutions) * 100).toFixed(2)}%</div>
            <div className="text-slate-400 text-sm">Tasa de Error</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Reports;
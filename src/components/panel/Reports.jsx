import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Calendar,
  BarChart3,
  Activity,
  Download,
  Filter,
  Eye,
  EyeOff,
  Zap,
  Shield,
  AlertTriangle,
  CheckCircle,
  Users,
  Clock
} from 'lucide-react';
import { getExecutions, getErrors } from '../../services/dataService';
import { useLocale } from '../../contexts/LocaleContext';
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
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Reports = () => {
  const { t } = useLocale();
  const [reportData, setReportData] = useState([]);
  const [timeRange, setTimeRange] = useState('monthly');
  const [chartType, setChartType] = useState('bar');
  const [showDetails, setShowDetails] = useState(false);
  const [loading, setLoading] = useState(true);
  const executions = getExecutions();
  const errors = getErrors();

  useEffect(() => {
    generateReportData();
  }, [timeRange]);

  const generateReportData = () => {
    setLoading(true);
    setTimeout(() => {
      if (timeRange === 'monthly') {
        const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        const executionsData = [1200, 1100, 1300, 1450, 1600, 1750, 1900, 2100, 2300, 2500, 2800, 3500];
        const errorsData = [5, 3, 4, 2, 3, 1, 2, 3, 1, 2, 3, 12];
        
        const data = months.map((month, index) => ({
          name: month,
          ejecuciones: executionsData[index],
          errores: errorsData[index],
          tasaExito: ((executionsData[index] - errorsData[index]) / executionsData[index] * 100).toFixed(2),
          fecha: new Date(new Date().getFullYear(), index, 1).toISOString()
        }));
        setReportData(data);
      } else if (timeRange === 'daily') {
        const days = Array.from({ length: 30 }, (_, i) => `Día ${i + 1}`);
        const data = days.map((day, index) => ({
          name: day,
          ejecuciones: Math.floor(Math.random() * 200) + 50,
          errores: Math.floor(Math.random() * 5),
          tasaExito: 95 + Math.random() * 4,
          fecha: new Date(Date.now() - (29 - index) * 86400000).toISOString()
        }));
        setReportData(data);
      } else if (timeRange === 'weekly') {
        const weeks = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'];
        const data = weeks.map((week, index) => ({
          name: week,
          ejecuciones: Math.floor(Math.random() * 800) + 200,
          errores: Math.floor(Math.random() * 10),
          tasaExito: 90 + Math.random() * 9,
          fecha: new Date(Date.now() - (4 - index) * 604800000).toISOString()
        }));
        setReportData(data);
      }
      setLoading(false);
    }, 500);
  };

  const totalExecutions = reportData.reduce((sum, item) => sum + item.ejecuciones, 0);
  const totalErrors = reportData.reduce((sum, item) => sum + item.errores, 0);
  const successRate = totalExecutions > 0 ? ((totalExecutions - totalErrors) / totalExecutions * 100).toFixed(2) : 100;
  const avgExecutions = reportData.length > 0 ? (totalExecutions / reportData.length).toFixed(0) : 0;
  const avgErrors = reportData.length > 0 ? (totalErrors / reportData.length).toFixed(1) : 0;

  // Datos para el gráfico circular
  const pieData = [
    { name: t('reports.status.success'), value: totalExecutions - totalErrors },
    { name: t('reports.status.error'), value: totalErrors }
  ];
  const COLORS = ['#10B981', '#EF4444'];

  // Datos para el área de tendencia
  const areaData = reportData.map(item => ({
    name: item.name,
    ejecuciones: item.ejecuciones,
    errores: item.errores
  }));

  const exportToCSV = () => {
    const headers = ['Periodo', 'Ejecuciones', 'Errores', 'Tasa de Éxito (%)'];
    const rows = reportData.map(item => [
      item.name,
      item.ejecuciones,
      item.errores,
      item.tasaExito
    ].join(','));
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `reporte_${timeRange}_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* Controles */}
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-4">
        <div className="flex flex-wrap gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="daily">{t('reports.range.daily')}</option>
            <option value="weekly">{t('reports.range.weekly')}</option>
            <option value="monthly">{t('reports.range.monthly')}</option>
          </select>
          <select
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="bar">{t('reports.chart.bar')}</option>
            <option value="line">{t('reports.chart.line')}</option>
            <option value="area">{t('reports.chart.area')}</option>
            <option value="pie">{t('reports.chart.pie')}</option>
          </select>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportToCSV}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{t('reports.actions.export')}</span>
          </motion.button>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('reports.metrics.total_executions')}</p>
              <p className="text-2xl font-bold text-white">{totalExecutions.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('reports.metrics.total_errors')}</p>
              <p className="text-2xl font-bold text-white">{totalErrors}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('reports.metrics.success_rate')}</p>
              <p className="text-2xl font-bold text-white">{successRate}%</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">{t('reports.metrics.daily_average')}</p>
              <p className="text-2xl font-bold text-white">{avgExecutions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico principal */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-white">{t('reports.analysis.title')}</h4>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDetails(!showDetails)}
            className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1 rounded-lg flex items-center space-x-2 transition-colors"
          >
            {showDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showDetails ? t('reports.details.hide') : t('reports.details.show')} {t('reports.details.title_suffix')}</span>
          </motion.button>
        </div>
        
        {loading ? (
          <div className="h-80 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' && (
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
                  <Bar dataKey="ejecuciones" name={t('reports.legend.executions')} fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="errores" name={t('reports.legend.errors')} fill="#EF4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              )}
              {chartType === 'line' && (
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
                  <Line type="monotone" dataKey="ejecuciones" name={t('reports.legend.executions')} stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="errores" name={t('reports.legend.errors')} stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              )}
              {chartType === 'area' && (
                <AreaChart data={areaData}>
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
                  <Area type="monotone" dataKey="ejecuciones" name={t('reports.legend.executions')} fill="#3B82F6" fillOpacity={0.3} stroke="#3B82F6" />
                  <Area type="monotone" dataKey="errores" name={t('reports.legend.errors')} fill="#EF4444" fillOpacity={0.3} stroke="#EF4444" />
                </AreaChart>
              )}
              {chartType === 'pie' && (
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1E293B', 
                      border: '1px solid #475569',
                      borderRadius: '8px',
                      color: '#F8FAFC'
                    }} 
                  />
                  <Legend />
                </PieChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Detalles adicionales */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm"
          >
            <h4 className="text-lg font-semibold text-white mb-4">{t('reports.details.summary')}</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                <div className="text-xl font-bold text-blue-400">{reportData.length}</div>
                <div className="text-slate-400 text-sm">{t('reports.details.periods')}</div>
              </div>
              <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                <div className="text-xl font-bold text-green-400">{avgExecutions}</div>
                <div className="text-slate-400 text-sm">{t('reports.details.avg_executions')}</div>
              </div>
              <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                <div className="text-xl font-bold text-red-400">{avgErrors}</div>
                <div className="text-slate-400 text-sm">{t('reports.details.avg_errors')}</div>
              </div>
              <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                <div className="text-xl font-bold text-yellow-400">{((totalErrors / totalExecutions) * 100).toFixed(2)}%</div>
                <div className="text-slate-400 text-sm">{t('reports.details.error_rate')}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabla de datos */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm overflow-x-auto">
        <h4 className="text-lg font-semibold text-white mb-4">{t('reports.table.title')}</h4>
        <table className="w-full text-sm text-left text-slate-300">
          <thead className="text-xs text-slate-400 uppercase bg-slate-700/30">
            <tr>
              <th className="px-4 py-3">{t('reports.table.col.period')}</th>
              <th className="px-4 py-3">{t('reports.table.col.executions')}</th>
              <th className="px-4 py-3">{t('reports.table.col.errors')}</th>
              <th className="px-4 py-3">{t('reports.table.col.success_rate')}</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((item, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border-b border-slate-700/30 hover:bg-slate-700/20"
              >
                <td className="px-4 py-3 font-medium text-white">{item.name}</td>
                <td className="px-4 py-3">{item.ejecuciones.toLocaleString()}</td>
                <td className="px-4 py-3">{item.errores}</td>
                <td className="px-4 py-3">{item.tasaExito}%</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default Reports;

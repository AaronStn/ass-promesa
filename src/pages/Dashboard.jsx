import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  Activity, 
  AlertTriangle, 
  TrendingUp, 
  Bell, 
  Settings, 
  User, 
  LogOut, 
  ArrowLeft,
  MessageCircle, 
  Phone, 
  DollarSign, 
  Search,
  Paperclip,
  MoreVertical,
  Archive,
  Trash2,
  Download,
  Copy,
  Pin,
  Ban,
  X,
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
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

// Importar componentes del panel
import Employees from '../components/panel/Employees';
import Executions from '../components/panel/Executions';
import Errors from '../components/panel/Errors';
import Reports from '../components/panel/Reports';
import Notifications from '../components/panel/Notifications';
import SettingsComponent from '../components/panel/Settings';
import Chats from '../components/panel/Chats';
import Calls from '../components/panel/Calls';
import Billing from '../components/panel/Billing';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleBack = () => {
    navigate('/');
  };

  const sections = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'employees', label: 'Empleados', icon: Users },
    { id: 'executions', label: 'Ejecuciones', icon: Activity },
    { id: 'errors', label: 'Errores', icon: AlertTriangle },
    { id: 'reports', label: 'Reportes', icon: TrendingUp },
    { id: 'notifications', label: 'Notificaciones', icon: Bell },
    { id: 'chats', label: 'Chats', icon: MessageCircle },
    { id: 'calls', label: 'Llamadas', icon: Phone },
    { id: 'billing', label: 'Facturación', icon: DollarSign },
    { id: 'settings', label: 'Configuración', icon: Settings }
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'employees': return <Employees />;
      case 'executions': return <Executions />;
      case 'errors': return <Errors />;
      case 'reports': return <Reports />;
      case 'notifications': return <Notifications />;
      case 'chats': return <Chats />;
      case 'calls': return <Calls />;
      case 'billing': return <Billing />;
      case 'settings': return <SettingsComponent />;
      default: return <DashboardMain />;
    }
  };

  const DashboardMain = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard Principal</h1>
          <p className="text-slate-400">Resumen general del sistema y actividades recientes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Ejecuciones</p>
                <p className="text-2xl font-bold text-white">3,500</p>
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
                <p className="text-2xl font-bold text-white">12</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Empleados</p>
                <p className="text-2xl font-bold text-white">25</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Ingresos</p>
                <p className="text-2xl font-bold text-white">$15,200</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <h4 className="text-lg font-medium text-white mb-4">Actividad Reciente</h4>
            <div className="space-y-3">
              {[
                { id: 1, action: 'Nuevo empleado registrado', time: 'Hace 5 min', type: 'info' },
                { id: 2, action: 'Ejecución exitosa del sistema', time: 'Hace 15 min', type: 'success' },
                { id: 3, action: 'Error detectado en el módulo de facturación', time: 'Hace 30 min', type: 'warning' },
                { id: 4, action: 'Factura pagada por Cliente A', time: 'Hace 1 hora', type: 'success' }
              ].map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                  <div>
                    <p className="text-white font-medium">{activity.action}</p>
                    <p className="text-slate-400 text-sm">{activity.time}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activity.type === 'info' ? 'bg-blue-500/20 text-blue-400' :
                    activity.type === 'success' ? 'bg-green-500/20 text-green-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {activity.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <h4 className="text-lg font-medium text-white mb-4">Próximas Tareas</h4>
            <div className="space-y-3">
              {[
                { id: 1, task: 'Revisión mensual de seguridad', due: 'Mañana', priority: 'alta' },
                { id: 2, task: 'Actualización de software', due: 'Esta semana', priority: 'media' },
                { id: 3, task: 'Reunión con clientes', due: 'Hoy', priority: 'alta' },
                { id: 4, task: 'Backup de datos', due: 'Esta semana', priority: 'baja' }
              ].map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                  <div>
                    <p className="text-white font-medium">{task.task}</p>
                    <p className="text-slate-400 text-sm">Vence: {task.due}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    task.priority === 'alta' ? 'bg-red-500/20 text-red-400' :
                    task.priority === 'media' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-900 via-charcoal-900 to-charcoal-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 text-slate-300"
        >
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-900 via-charcoal-900 to-charcoal-900">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-gradient-overlay border-r border-slate-700/50 backdrop-blur-sm z-40">
        <div className="p-6 border-b border-slate-700/50 bg-slate-800/30">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">AP</span>
            </div>
            <div>
              <h2 className="text-white font-semibold">ASS Promesa</h2>
              <p className="text-slate-400 text-sm">Panel de Control</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-200px)]">
          {sections.map((section) => (
            <motion.button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeSection === section.id
                  ? 'bg-blue-500/20 text-white border border-blue-500/30' 
                  : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <section.icon className="w-5 h-5" />
              <span>{section.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700/50">
          <div className="flex items-center space-x-3 mb-4">
            <User className="w-8 h-8 text-blue-400" />
            <div>
              <p className="text-white font-medium">{user?.name || 'Usuario'}</p>
              <p className="text-slate-400 text-sm">{user?.role || 'Cliente'}</p>
            </div>
          </div>
          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all duration-200"
          >
            <LogOut className="w-5 h-5" />
            <span>Cerrar Sesión</span>
          </motion.button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <motion.button
          onClick={handleBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al sitio</span>
        </motion.button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            {activeSection === 'dashboard' && 'Dashboard Principal'}
            {activeSection === 'employees' && 'Gestión de Empleados'}
            {activeSection === 'executions' && 'Ejecuciones del Sistema'}
            {activeSection === 'errors' && 'Errores y Fallos'}
            {activeSection === 'reports' && 'Reportes Mensuales'}
            {activeSection === 'notifications' && 'Notificaciones'}
            {activeSection === 'chats' && 'Chats de Clientes'}
            {activeSection === 'calls' && 'Llamadas Telefónicas'}
            {activeSection === 'billing' && 'Facturación'}
            {activeSection === 'settings' && 'Configuración'}
          </h1>
          <p className="text-slate-400">
            {activeSection === 'dashboard' && 'Resumen general del sistema y actividades recientes'}
            {activeSection === 'employees' && 'Administración de empleados del sistema'}
            {activeSection === 'executions' && 'Estadísticas de ejecución del software'}
            {activeSection === 'errors' && 'Registro de errores y fallos detectados'}
            {activeSection === 'reports' && 'Reportes mensuales de desempeño'}
            {activeSection === 'notifications' && 'Alertas y notificaciones del sistema'}
            {activeSection === 'chats' && 'Conversaciones con clientes'}
            {activeSection === 'calls' && 'Registro y gestión de llamadas telefónicas'}
            {activeSection === 'billing' && 'Gestión de facturas y pagos'}
            {activeSection === 'settings' && 'Configuración general del panel'}
          </p>
        </div>

        {renderSection()}
      </div>
    </div>
  );
};

export default Dashboard;
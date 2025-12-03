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
import { useLocale } from '../contexts/LocaleContext';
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
  const { t } = useLocale();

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
    { id: 'dashboard', label: t('sections.dashboard'), icon: BarChart3 },
    { id: 'chats', label: t('sections.chats'), icon: MessageCircle },
    { id: 'calls', label: t('sections.calls'), icon: Phone },
    { id: 'billing', label: t('sections.billing'), icon: DollarSign },
    { id: 'employees', label: t('sections.employees'), icon: Users },
    { id: 'executions', label: t('sections.executions'), icon: Activity },
    { id: 'notifications', label: t('sections.notifications'), icon: Bell },
    { id: 'reports', label: t('sections.reports'), icon: TrendingUp },
    { id: 'errors', label: t('sections.errors'), icon: AlertTriangle },
    { id: 'settings', label: t('sections.settings'), icon: Settings }
  ];

  const allowedIds = user?.role === 'Administrador'
    ? sections.map(s => s.id)
    : ['dashboard', 'calls', 'chats', 'executions', 'settings'];
  const sectionsToShow = sections.filter(s => allowedIds.includes(s.id));
  const safeActiveSection = allowedIds.includes(activeSection) ? activeSection : 'dashboard';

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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">{t('dashboard.metric.executions')}</p>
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
                <p className="text-slate-400 text-sm">{t('dashboard.metric.errors')}</p>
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
                <p className="text-slate-400 text-sm">{t('dashboard.metric.employees')}</p>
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
                <p className="text-slate-400 text-sm">{t('dashboard.metric.revenue')}</p>
                <p className="text-2xl font-bold text-white">$15,200</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <h4 className="text-lg font-medium text-white mb-4">{t('dashboard.recent_activity')}</h4>
            <div className="space-y-3">
              {[
                { id: 1, action: t('dashboard.activity.1.action'), time: t('dashboard.activity.1.time'), type: 'info' },
                { id: 2, action: t('dashboard.activity.2.action'), time: t('dashboard.activity.2.time'), type: 'success' },
                { id: 3, action: t('dashboard.activity.3.action'), time: t('dashboard.activity.3.time'), type: 'warning' },
                { id: 4, action: t('dashboard.activity.4.action'), time: t('dashboard.activity.4.time'), type: 'success' }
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
                    {t(`dashboard.activity.type.${activity.type}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <h4 className="text-lg font-medium text-white mb-4">{t('dashboard.upcoming_tasks')}</h4>
            <div className="space-y-3">
              {[
                { id: 1, task: t('dashboard.tasks.1.title'), due: t('dashboard.tasks.1.due'), priority: 'high' },
                { id: 2, task: t('dashboard.tasks.2.title'), due: t('dashboard.tasks.2.due'), priority: 'medium' },
                { id: 3, task: t('dashboard.tasks.3.title'), due: t('dashboard.tasks.3.due'), priority: 'high' },
                { id: 4, task: t('dashboard.tasks.4.title'), due: t('dashboard.tasks.4.due'), priority: 'low' }
              ].map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                  <div>
                    <p className="text-white font-medium">{task.task}</p>
                    <p className="text-slate-400 text-sm">{t('dashboard.tasks.due_prefix')} {task.due}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                    task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {t(`dashboard.priority.${task.priority}`)}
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
              <p className="text-slate-400 text-sm">{t('dashboard.panel')}</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-200px)]">
          {sectionsToShow.map((section) => (
            <motion.button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                safeActiveSection === section.id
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
            <span>{t('logout')}</span>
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
          <span>{t('login.back_to_site')}</span>
        </motion.button>

        <div className={safeActiveSection === 'notifications' || safeActiveSection === 'reports' || safeActiveSection === 'errors' || safeActiveSection === 'settings' ? 'mb-4' : 'mb-8'}>
          <h1 className="text-3xl font-bold text-white mb-2">
            {safeActiveSection === 'dashboard' && t('titles.dashboard')}
            {safeActiveSection === 'employees' && t('titles.employees')}
            {safeActiveSection === 'executions' && t('titles.executions')}
            {safeActiveSection === 'errors' && t('titles.errors')}
            {safeActiveSection === 'reports' && t('titles.reports')}
            {safeActiveSection === 'notifications' && t('titles.notifications')}
            {safeActiveSection === 'chats' && t('titles.chats')}
            {safeActiveSection === 'calls' && t('titles.calls')}
            {safeActiveSection === 'billing' && t('titles.billing')}
            {safeActiveSection === 'settings' && t('titles.settings')}
          </h1>
          <p className="text-slate-400">
            {safeActiveSection === 'dashboard' && t('descriptions.dashboard')}
            {safeActiveSection === 'employees' && t('descriptions.employees')}
            {safeActiveSection === 'executions' && t('descriptions.executions')}
            {safeActiveSection === 'errors' && t('descriptions.errors')}
            {safeActiveSection === 'reports' && t('descriptions.reports')}
            {safeActiveSection === 'notifications' && t('descriptions.notifications')}
            {safeActiveSection === 'chats' && t('descriptions.chats')}
            {safeActiveSection === 'calls' && t('descriptions.calls')}
            {safeActiveSection === 'billing' && t('descriptions.billing')}
            {safeActiveSection === 'settings' && t('descriptions.settings')}
          </p>
        </div>

        {(() => {
          switch (safeActiveSection) {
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
        })()}
      </div>
    </div>
  );
};

export default Dashboard;

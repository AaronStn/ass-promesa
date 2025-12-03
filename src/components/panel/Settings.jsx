import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings,
  Save,
  Palette,
  Bell,
  User,
  Building,
  Shield,
  Mail,
  Smartphone,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Check,
  X,
  Zap,
  Activity,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { getSettings, saveSettings } from '../../services/dataService';
import { useLocale } from '../../contexts/LocaleContext';

const SettingsComponent = () => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('appSettings');
    return saved ? JSON.parse(saved) : getSettings();
  });
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [showPassword, setShowPassword] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // 'success' | 'error' | null
  const { language, setLanguage, t } = useLocale();

  useEffect(() => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    const isDark = settings.theme ? settings.theme !== 'light' : (settings.darkMode ?? true);
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [settings.theme, settings.darkMode]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simular guardado
      saveSettings(settings);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
    if (field === 'darkMode') {
      const event = new Event('app:themeChanged');
      window.dispatchEvent(event);
    }
  };

  const handleNestedChange = (category, field, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
    if (category === 'appearance' || field === 'theme') {
      const event = new Event('app:themeChanged');
      window.dispatchEvent(event);
    }
  };

  const tabs = [
    { id: 'general', label: t('settings.tabs.general'), icon: Settings },
    { id: 'appearance', label: t('settings.tabs.appearance'), icon: Palette },
    { id: 'notifications', label: t('settings.tabs.notifications'), icon: Bell },
    { id: 'security', label: t('settings.tabs.security'), icon: Shield },
    { id: 'company', label: t('settings.tabs.company'), icon: Building }
  ];

  const currentTab = tabs.find(tab => tab.id === activeTab);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* Acciones */}
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-4">
        <motion.button
          onClick={handleSave}
          disabled={isSaving}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white px-6 py-3 rounded-xl font-medium transition-all flex items-center space-x-2"
        >
          {isSaving ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>{t('settings.saving')}</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{t('settings.save_all')}</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Tabs de navegación */}
      <div className="flex flex-wrap gap-2 border-b border-slate-700/50 pb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.02 }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-slate-700/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Mensaje de estado */}
      <AnimatePresence>
        {saveStatus && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-4 rounded-xl ${
              saveStatus === 'success'
                ? 'bg-green-500/20 border border-green-500/30 text-green-300'
                : 'bg-red-500/20 border border-red-500/30 text-red-300'
            }`}
          >
            {saveStatus === 'success' ? (
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4" />
                <span>{t('settings.save_success')}</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <X className="w-4 h-4" />
                <span>{t('settings.save_error')}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contenido de cada pestaña */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'general' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Información de la cuenta */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <User className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">{t('settings.account.title')}</h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">{t('settings.account.username_label')}</label>
                    <input
                      type="text"
                      value={settings.username || ''}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      placeholder={t('settings.account.username_placeholder')}
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">{t('settings.account.email_label')}</label>
                    <input
                      type="email"
                      value={settings.email || ''}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      placeholder={t('settings.account.email_placeholder')}
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">{t('settings.account.password_label')}</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={settings.password || ''}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="w-full px-4 py-3 pr-12 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preferencias generales */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Globe className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">{t('settings.general_prefs')}</h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">{t('settings.language')}</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    >
                      <option value="es">{t('settings.language.es')}</option>
                      <option value="en">{t('settings.language.en')}</option>
                      <option value="fr">{t('settings.language.fr')}</option>
                      <option value="de">{t('settings.language.de')}</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.dark_mode')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.dark_mode.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.darkMode || true}
                      onChange={(e) => handleInputChange('darkMode', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.animations')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.animations.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.animations || true}
                      onChange={(e) => handleInputChange('animations', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.autosave')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.autosave.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.autoSave || false}
                      onChange={(e) => handleInputChange('autoSave', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Tema y colores */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Palette className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">{t('settings.appearance.title')}</h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">{t('settings.appearance.theme.label')}</label>
                    <select
                      value={settings.theme || 'dark'}
                      onChange={(e) => handleInputChange('theme', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    >
                      <option value="dark">{t('settings.appearance.theme.dark')}</option>
                      <option value="light">{t('settings.appearance.theme.light')}</option>
                      <option value="blue">{t('settings.appearance.theme.blue')}</option>
                      <option value="purple">{t('settings.appearance.theme.purple')}</option>
                      <option value="green">{t('settings.appearance.theme.green')}</option>
                      <option value="red">{t('settings.appearance.theme.red')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">{t('settings.appearance.primary_color')}</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['blue', 'purple', 'green', 'red', 'yellow', 'pink'].map((color) => (
                        <motion.button
                          key={color}
                          type="button"
                          onClick={() => handleInputChange('primaryColor', color)}
                          whileHover={{ scale: 1.05 }}
                          className={`h-10 rounded-lg border-2 ${
                            settings.primaryColor === color
                              ? 'border-white ring-2 ring-blue-500/50'
                              : 'border-slate-600'
                          }`}
                          style={{
                            backgroundColor: `var(--${color}-500, #${{
                              blue: '3B82F6',
                              purple: '8B5CF6',
                              green: '10B981',
                              red: 'EF4444',
                              yellow: 'F59E0B',
                              pink: 'EC4899'
                            }[color]})`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Personalización de interfaz */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Activity className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">{t('settings.interface.title')}</h4>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.interface.sidebar')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.interface.sidebar.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.showSidebar || true}
                      onChange={(e) => handleInputChange('showSidebar', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.interface.compact')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.interface.compact.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.compactMode || false}
                      onChange={(e) => handleInputChange('compactMode', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.interface.large_icons')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.interface.large_icons.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.largeIcons || false}
                      onChange={(e) => handleInputChange('largeIcons', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Configuración de notificaciones */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Bell className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">{t('settings.notifications.methods.title')}</h4>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-blue-400" />
                      <div>
                        <span className="text-white font-medium">{t('settings.notifications.email.label')}</span>
                        <p className="text-slate-400 text-sm">{t('settings.notifications.email.desc')}</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications || true}
                      onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="w-5 h-5 text-green-400" />
                      <div>
                        <span className="text-white font-medium">{t('settings.notifications.push.label')}</span>
                        <p className="text-slate-400 text-sm">{t('settings.notifications.push.desc')}</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.pushNotifications || true}
                      onChange={(e) => handleInputChange('pushNotifications', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="w-5 h-5 text-yellow-400" />
                      <div>
                        <span className="text-white font-medium">{t('settings.notifications.sms.label')}</span>
                        <p className="text-slate-400 text-sm">{t('settings.notifications.sms.desc')}</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.smsNotifications || false}
                      onChange={(e) => handleInputChange('smsNotifications', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                </div>
              </div>

              {/* Frecuencia de notificaciones */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <TrendingUp className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">{t('settings.notifications.frequency.title')}</h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">{t('settings.notifications.frequency.label')}</label>
                    <select
                      value={settings.notificationFrequency || 'immediate'}
                      onChange={(e) => handleInputChange('notificationFrequency', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    >
                      <option value="immediate">{t('settings.notifications.frequency.immediate')}</option>
                      <option value="hourly">{t('settings.notifications.frequency.hourly')}</option>
                      <option value="daily">{t('settings.notifications.frequency.daily')}</option>
                      <option value="weekly">{t('settings.notifications.frequency.weekly')}</option>
                      <option value="disabled">{t('settings.notifications.frequency.disabled')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">{t('settings.notifications.schedule.label')}</label>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="time"
                        value={settings.notificationStart || '09:00'}
                        onChange={(e) => handleInputChange('notificationStart', e.target.value)}
                        className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      />
                      <input
                        type="time"
                        value={settings.notificationEnd || '18:00'}
                        onChange={(e) => handleInputChange('notificationEnd', e.target.value)}
                        className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Seguridad de la cuenta */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Shield className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">{t('settings.security.account.title')}</h4>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.security.2fa.label')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.security.2fa.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.twoFactorAuth || false}
                      onChange={(e) => handleInputChange('twoFactorAuth', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.security.remember.label')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.security.remember.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.rememberSession || true}
                      onChange={(e) => handleInputChange('rememberSession', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">{t('settings.security.ip_block.label')}</span>
                      <p className="text-slate-400 text-sm">{t('settings.security.ip_block.desc')}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.ipBlocking || false}
                      onChange={(e) => handleInputChange('ipBlocking', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                </div>
              </div>

              {/* Actividad reciente */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Activity className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">{t('settings.security.activity.title')}</h4>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-white text-sm">{t('settings.security.activity.login')}</span>
                      <span className="text-slate-400 text-xs">{t('settings.time.today_prefix')} 14:30</span>
                    </div>
                    <p className="text-slate-400 text-xs mt-1">{t('settings.security.activity.ip_label')} 192.168.1.1</p>
                  </div>
                  <div className="p-3 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-white text-sm">{t('settings.security.activity.password_change')}</span>
                      <span className="text-slate-400 text-xs">{t('settings.time.yesterday_prefix')} 09:15</span>
                    </div>
                    <p className="text-slate-400 text-xs mt-1">{t('settings.security.activity.ip_label')} 192.168.1.1</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'company' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Información de la empresa */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Building className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">Información de la Empresa</h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Nombre de la Empresa</label>
                    <input
                      type="text"
                      value={settings.companyName || ''}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      placeholder="Nombre de la empresa"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">RFC</label>
                    <input
                      type="text"
                      value={settings.rfc || ''}
                      onChange={(e) => handleInputChange('rfc', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      placeholder="RFC de la empresa"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Dirección</label>
                    <input
                      type="text"
                      value={settings.companyAddress || ''}
                      onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      placeholder="Dirección de la empresa"
                    />
                  </div>
                </div>
              </div>

              {/* Configuración de empresa */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <BarChart3 className="w-6 h-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">Configuración de Empresa</h4>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">Múltiples usuarios</span>
                      <p className="text-slate-400 text-sm">Permitir múltiples usuarios</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.multipleUsers || false}
                      onChange={(e) => handleInputChange('multipleUsers', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">Auditoría</span>
                      <p className="text-slate-400 text-sm">Registrar todas las acciones</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.auditTrail || true}
                      onChange={(e) => handleInputChange('auditTrail', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">Backup automático</span>
                      <p className="text-slate-400 text-sm">Crear copias de seguridad</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.autoBackup || true}
                      onChange={(e) => handleInputChange('autoBackup', e.target.checked)}
                      className="relative w-11 h-6 bg-slate-600 border-2 border-slate-500 rounded-full appearance-none cursor-pointer transition-colors before:absolute before:top-0.5 before:left-0.5 before:bg-white before:rounded-full before:h-5 before:w-5 before:transition-transform before:translate-x-0 checked:bg-blue-600 checked:border-blue-500 checked:before:translate-x-5"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Botón de guardar flotante para móviles */}
      <div className="lg:hidden fixed bottom-6 right-6">
        <motion.button
          onClick={handleSave}
          disabled={isSaving}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white p-4 rounded-full shadow-lg"
        >
          <Save className="w-6 h-6" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SettingsComponent;

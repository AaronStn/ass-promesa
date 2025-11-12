import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings, Save, Palette, Bell, User, Building } from 'lucide-react';
import { getSettings, saveSettings } from '../../services/dataService';

const SettingsComponent = () => {
  const [settings, setSettings] = useState(getSettings());
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate save
    saveSettings(settings);
    setIsSaving(false);
  };

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <h3 className="text-xl font-semibold text-white">Configuración</h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Información de la Empresa */}
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-4">
            <Building className="w-6 h-6 text-blue-400" />
            <h4 className="text-lg font-medium text-white">Información de la Empresa</h4>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Nombre de la Empresa</label>
              <input
                type="text"
                value={settings.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="Nombre de la empresa"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">RFC</label>
              <input
                type="text"
                value={settings.rfc || ''}
                onChange={(e) => handleInputChange('rfc', e.target.value)}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="RFC de la empresa"
              />
            </div>
          </div>
        </div>

        {/* Apariencia */}
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-4">
            <Palette className="w-6 h-6 text-blue-400" />
            <h4 className="text-lg font-medium text-white">Apariencia</h4>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Tema</label>
              <select
                value={settings.theme}
                onChange={(e) => handleInputChange('theme', e.target.value)}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                <option value="dark">Oscuro</option>
                <option value="light">Claro</option>
                <option value="blue">Azul</option>
                <option value="purple">Púrpura</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Color Principal</label>
              <select
                value={settings.primaryColor}
                onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                <option value="blue">Azul</option>
                <option value="purple">Púrpura</option>
                <option value="green">Verde</option>
                <option value="red">Rojo</option>
                <option value="yellow">Amarillo</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notificaciones */}
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-4">
            <Bell className="w-6 h-6 text-blue-400" />
            <h4 className="text-lg font-medium text-white">Notificaciones</h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Email</span>
              <input
                type="checkbox"
                checked={settings.emailNotifications || true}
                onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                className="rounded bg-slate-700 border-slate-600"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Push</span>
              <input
                type="checkbox"
                checked={settings.pushNotifications || true}
                onChange={(e) => handleInputChange('pushNotifications', e.target.checked)}
                className="rounded bg-slate-700 border-slate-600"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">SMS</span>
              <input
                type="checkbox"
                checked={settings.smsNotifications || false}
                onChange={(e) => handleInputChange('smsNotifications', e.target.checked)}
                className="rounded bg-slate-700 border-slate-600"
              />
            </div>
          </div>
        </div>

        {/* Seguridad */}
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-4">
            <User className="w-6 h-6 text-blue-400" />
            <h4 className="text-lg font-medium text-white">Seguridad</h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Autenticación de dos factores</span>
              <input
                type="checkbox"
                checked={settings.twoFactorAuth || false}
                onChange={(e) => handleInputChange('twoFactorAuth', e.target.checked)}
                className="rounded bg-slate-700 border-slate-600"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Recordar sesión</span>
              <input
                type="checkbox"
                checked={settings.rememberSession || true}
                onChange={(e) => handleInputChange('rememberSession', e.target.checked)}
                className="rounded bg-slate-700 border-slate-600"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <motion.button
          onClick={handleSave}
          disabled={isSaving}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center space-x-2"
        >
          {isSaving ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Guardando...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Guardar Configuración</span>
            </>
          )}
        </motion.button>
      </div>

      {isSaving && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-green-400"
        >
          Configuración guardada exitosamente
        </motion.div>
      )}
    </motion.div>
  );
};

export default SettingsComponent;
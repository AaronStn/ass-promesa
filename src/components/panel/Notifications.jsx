import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from '../../contexts/LocaleContext';

// Iconos SVG personalizados
const Icons = {
  bell: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  mail: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  alert: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  ),
  check: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  eye: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  trash: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  ),
  pin: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  ),
  unpin: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5zm10 10h-4" />
    </svg>
  ),
  archive: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
  ),
  search: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  settings: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  send: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  )
};

const Notifications = () => {
  const { t } = useLocale();
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('notifications');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Bienvenido', message: 'Tu cuenta ha sido creada exitosamente', type: 'success', timestamp: new Date().toISOString(), read: false },
      { id: 2, title: 'Advertencia', message: 'Tu contraseña expira pronto', type: 'warning', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false },
      { id: 3, title: 'Actualización', message: 'Nueva versión disponible', type: 'info', timestamp: new Date(Date.now() - 86400000).toISOString(), read: true },
      { id: 4, title: 'Error crítico', message: 'Fallo en el sistema de backup', type: 'error', timestamp: new Date(Date.now() - 172800000).toISOString(), read: true },
    ];
  });
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showSettings, setShowSettings] = useState(false);
  const [pinned, setPinned] = useState(() => {
    const saved = localStorage.getItem('pinnedNotifications');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
    localStorage.setItem('pinnedNotifications', JSON.stringify(pinned));
  }, [notifications, pinned]);

  const handleMarkAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleDelete = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    setPinned(prev => prev.filter(pinId => pinId !== id));
  };

  const handleArchive = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handlePin = (id) => {
    if (pinned.includes(id)) {
      setPinned(prev => prev.filter(pinId => pinId !== id));
    } else {
      setPinned(prev => [...prev, id]);
    }
  };

  const handleSendTest = () => {
    const newNotification = {
      id: Date.now(),
      title: 'Notificación de prueba',
      message: 'Este es un mensaje de prueba para verificar el sistema.',
      type: 'info',
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Filtrar y ordenar
  let filtered = notifications.filter(n => {
    const matchesFilter = filter === 'all' || 
                          (filter === 'unread' && !n.read) ||
                          (filter === 'read' && n.read) ||
                          n.type === filter;

    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          n.message.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const pinnedNotifs = filtered.filter(n => pinned.includes(n.id));
  const regularNotifs = filtered.filter(n => !pinned.includes(n.id));

  const sorted = [...pinnedNotifs, ...regularNotifs].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.timestamp) - new Date(a.timestamp);
    if (sortBy === 'oldest') return new Date(a.timestamp) - new Date(b.timestamp);
    if (sortBy === 'unread') return (a.read ? 1 : 0) - (b.read ? 1 : 0);
    return 0;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'info': return <Icons.mail />;
      case 'warning': return <Icons.alert />;
      case 'success': return <Icons.check />;
      case 'error': return <Icons.alert />;
      default: return <Icons.bell />;
    }
  };

  const getColor = (type) => {
    switch (type) {
      case 'info': return 'from-blue-500/10 to-blue-600/10 border-blue-500/30 text-blue-300';
      case 'warning': return 'from-yellow-500/10 to-yellow-600/10 border-yellow-500/30 text-yellow-300';
      case 'success': return 'from-green-500/10 to-green-600/10 border-green-500/30 text-green-300';
      case 'error': return 'from-red-500/10 to-red-600/10 border-red-500/30 text-red-300';
      default: return 'from-slate-500/10 to-slate-600/10 border-slate-500/30 text-slate-300';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-4">
        <div className="flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendTest}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all"
          >
            <Icons.send />
            <span>{t('notifications.actions.test')}</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSettings(!showSettings)}
            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all"
          >
            <Icons.settings />
            <span>{t('notifications.actions.config')}</span>
          </motion.button>
        </div>
      </div>

      {/* Configuración expandida */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50"
          >
            <h4 className="text-lg font-semibold text-white mb-4">{t('notifications.settings.title')}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 text-sm mb-2">{t('notifications.settings.filter_by_type')}</label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="all">{t('notifications.filter.all')}</option>
                  <option value="unread">{t('notifications.filter.unread')} ({unreadCount})</option>
                  <option value="read">{t('notifications.filter.read')}</option>
                  <option value="info">{t('notifications.filter.info')}</option>
                  <option value="warning">{t('notifications.filter.warning')}</option>
                  <option value="success">{t('notifications.filter.success')}</option>
                  <option value="error">{t('notifications.filter.error')}</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">{t('notifications.settings.sort_by')}</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="newest">{t('notifications.sort.newest')}</option>
                  <option value="oldest">{t('notifications.sort.oldest')}</option>
                  <option value="unread">{t('notifications.sort.unread_first')}</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Banner de no leídas */}
      {unreadCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-2xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center space-x-3">
            <Icons.bell />
            <span className="text-blue-300">{t('notifications.banner.prefix')} {unreadCount} {t('notifications.banner.suffix')}</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {t('notifications.actions.mark_all')}
          </motion.button>
        </motion.div>
      )}

      {/* Buscador a la izquierda y botón de limpiar a la derecha */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="relative w-full md:w-80">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <Icons.search />
          </div>
          <input
            type="text"
            placeholder={t('search.notifications')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setNotifications([])}
          className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-300 px-4 py-2 rounded-lg transition-colors"
        >
          {t('notifications.actions.clear_all')}
        </motion.button>
      </div>

      {/* Lista de notificaciones */}
      <div className="space-y-4">
        <AnimatePresence>
          {sorted.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Icons.bell />
              <h4 className="text-white text-lg mt-4">{t('notifications.empty.title')}</h4>
              <p className="text-slate-400">{t('notifications.empty.desc')}</p>
            </motion.div>
          ) : (
            sorted.map((n) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                layout
                className={`p-5 rounded-2xl border backdrop-blur-sm bg-gradient-to-r ${getColor(n.type)} ${
                  pinned.includes(n.id) ? 'ring-2 ring-yellow-500/30' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getIcon(n.type)}
                      <h4 className="text-white font-semibold">{n.title}</h4>
                      {!n.read && (
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                      )}
                      {pinned.includes(n.id) && (
                        <Icons.pin />
                      )}
                    </div>
                    <p className="text-slate-200 mb-2">{n.message}</p>
                    <div className="flex items-center space-x-4 text-xs text-slate-400">
                      <span>{new Date(n.timestamp).toLocaleString()}</span>
                      <span className="px-2 py-1 bg-black/20 rounded-full capitalize">
                        {t('notifications.type.' + n.type)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <div className="flex space-x-1">
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        onClick={() => handlePin(n.id)}
                        className={`p-1 ${
                          pinned.includes(n.id) ? 'text-yellow-400' : 'text-slate-400 hover:text-yellow-400'
                        }`}
                      >
                        {pinned.includes(n.id) ? <Icons.unpin /> : <Icons.pin />}
                      </motion.button>
                      {!n.read && (
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          onClick={() => handleMarkAsRead(n.id)}
                          className="text-slate-400 hover:text-green-400 p-1"
                        >
                          <Icons.eye />
                        </motion.button>
                      )}
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        onClick={() => handleArchive(n.id)}
                        className="text-slate-400 hover:text-orange-400 p-1"
                      >
                        <Icons.archive />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        onClick={() => handleDelete(n.id)}
                        className="text-slate-400 hover:text-red-400 p-1"
                      >
                        <Icons.trash />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Estadísticas */}
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <h4 className="text-lg font-semibold text-white mb-4">{t('notifications.stats.summary')}</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-slate-700/30 rounded-xl">
            <div className="text-2xl font-bold text-white">{notifications.length}</div>
            <div className="text-slate-400 text-sm">{t('notifications.stats.total')}</div>
          </div>
          <div className="text-center p-4 bg-blue-900/30 rounded-xl">
            <div className="text-2xl font-bold text-blue-300">{unreadCount}</div>
            <div className="text-slate-400 text-sm">{t('notifications.stats.unread')}</div>
          </div>
          <div className="text-center p-4 bg-green-900/30 rounded-xl">
            <div className="text-2xl font-bold text-green-300">{notifications.filter(n => n.read).length}</div>
            <div className="text-slate-400 text-sm">{t('notifications.stats.read')}</div>
          </div>
          <div className="text-center p-4 bg-yellow-900/30 rounded-xl">
            <div className="text-2xl font-bold text-yellow-300">{pinned.length}</div>
            <div className="text-slate-400 text-sm">{t('notifications.stats.pinned')}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Notifications;

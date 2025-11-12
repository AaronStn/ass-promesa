import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Mail, AlertTriangle, CheckCircle, X, Eye, EyeOff, Trash2, Clock } from 'lucide-react';
import { getNotifications, saveNotifications } from '../../services/dataService';

const Notifications = () => {
  const [notifications, setNotifications] = useState(getNotifications());
  const [filter, setFilter] = useState('all');

  const handleMarkAsRead = (id) => {
    const updatedNotifications = notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    );
    setNotifications(updatedNotifications);
    saveNotifications(updatedNotifications);
  };

  const handleMarkAllAsRead = () => {
    const updatedNotifications = notifications.map(notif => ({ ...notif, read: true }));
    setNotifications(updatedNotifications);
    saveNotifications(updatedNotifications);
  };

  const handleDelete = (id) => {
    const updatedNotifications = notifications.filter(notif => notif.id !== id);
    setNotifications(updatedNotifications);
    saveNotifications(updatedNotifications);
  };

  const handleDeleteAll = () => {
    setNotifications([]);
    saveNotifications([]);
  };

  const unreadCount = notifications.filter(notif => !notif.read).length;

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notif.read;
    if (filter === 'read') return notif.read;
    return notif.type === filter;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'info': return <Mail className="w-5 h-5 text-blue-400" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-400" />;
      default: return <Bell className="w-5 h-5 text-slate-400" />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'info': return 'border-blue-500 bg-blue-500/10';
      case 'warning': return 'border-yellow-500 bg-yellow-500/10';
      case 'success': return 'border-green-500 bg-green-500/10';
      default: return 'border-slate-500 bg-slate-500/10';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-white">Notificaciones</h3>
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="all">Todas</option>
            <option value="unread">No leídas ({unreadCount})</option>
            <option value="read">Leídas</option>
            <option value="info">Información</option>
            <option value="warning">Advertencias</option>
            <option value="success">Éxitos</option>
          </select>
          <div className="flex space-x-2">
            <motion.button
              onClick={handleMarkAllAsRead}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm transition-colors flex items-center space-x-1"
            >
              <Eye className="w-4 h-4" />
              <span>Marcar todas</span>
            </motion.button>
            <motion.button
              onClick={handleDeleteAll}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm transition-colors flex items-center space-x-1"
            >
              <Trash2 className="w-4 h-4" />
              <span>Eliminar todas</span>
            </motion.button>
          </div>
        </div>
      </div>

      {unreadCount > 0 && (
        <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Bell className="w-5 h-5 text-blue-400" />
            <span className="text-blue-300">Tienes {unreadCount} notificaciones sin leer</span>
          </div>
          <motion.button
            onClick={handleMarkAllAsRead}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm transition-colors"
          >
            Marcar todas como leídas
          </motion.button>
        </div>
      )}

      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <p className="text-slate-400">No hay notificaciones</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`p-4 rounded-xl border-l-4 ${
                getBgColor(notification.type)
              } ${!notification.read ? 'bg-opacity-20' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {getIcon(notification.type)}
                    <h4 className="text-white font-medium">{notification.title}</h4>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-slate-300 mb-2">{notification.message}</p>
                  <p className="text-slate-500 text-sm flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{notification.time}</span>
                  </p>
                </div>
                <div className="flex space-x-2">
                  {!notification.read && (
                    <motion.button
                      onClick={() => handleMarkAsRead(notification.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-slate-400 hover:text-white p-1"
                    >
                      <Eye className="w-4 h-4" />
                    </motion.button>
                  )}
                  <motion.button
                    onClick={() => handleDelete(notification.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-slate-400 hover:text-red-400 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <div className="bg-slate-800/30 rounded-xl p-6">
        <h4 className="text-lg font-medium text-white mb-4">Estadísticas</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-2xl font-bold text-white">{notifications.length}</div>
            <div className="text-slate-400 text-sm">Total Notificaciones</div>
          </div>
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-2xl font-bold text-blue-400">{unreadCount}</div>
            <div className="text-slate-400 text-sm">No Leídas</div>
          </div>
          <div className="text-center p-4 bg-slate-700/30 rounded-lg">
            <div className="text-2xl font-bold text-green-400">{notifications.filter(n => n.read).length}</div>
            <div className="text-slate-400 text-sm">Leídas</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Notifications;
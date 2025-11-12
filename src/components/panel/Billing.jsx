import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Plus, Edit, Trash2, CheckCircle, XCircle, Calendar, TrendingUp, Clock } from 'lucide-react';
import { getBilling, saveBilling } from '../../services/dataService';

const Billing = () => {
  const [billing, setBilling] = useState(getBilling());
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newInvoice, setNewInvoice] = useState({
    number: '',
    client: '',
    date: new Date().toISOString().split('T')[0],
    amount: '',
    status: 'pendiente'
  });

  const handleStatusChange = (id, newStatus) => {
    const updatedBilling = billing.map(inv => 
      inv.id === id ? { ...inv, status: newStatus } : inv
    );
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
  };

  const handleDelete = (id) => {
    const updatedBilling = billing.filter(inv => inv.id !== id);
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
  };

  const handleEdit = (invoice) => {
    setEditingInvoice(invoice);
  };

  const handleSaveEdit = () => {
    if (!editingInvoice.client || !editingInvoice.amount) return;
    
    const updatedBilling = billing.map(inv => 
      inv.id === editingInvoice.id ? editingInvoice : inv
    );
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
    setEditingInvoice(null);
  };

  const handleAddInvoice = () => {
    if (!newInvoice.client || !newInvoice.amount) return;
    
    const invoice = {
      id: Date.now(),
      number: newInvoice.number || `FAC-${billing.length + 1}`,
      client: newInvoice.client,
      date: newInvoice.date,
      amount: parseFloat(newInvoice.amount),
      status: newInvoice.status
    };
    
    const updatedBilling = [invoice, ...billing];
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
    setNewInvoice({
      number: '',
      client: '',
      date: new Date().toISOString().split('T')[0],
      amount: '',
      status: 'pendiente'
    });
    setShowAddForm(false);
  };

  const totalInvoices = billing.length;
  const totalAmount = billing.reduce((sum, inv) => sum + inv.amount, 0);
  const paidAmount = billing.filter(inv => inv.status === 'pagado').reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = totalAmount - paidAmount;
  const paidPercentage = totalInvoices > 0 ? (billing.filter(inv => inv.status === 'pagado').length / totalInvoices * 100).toFixed(1) : 0;

  const getStatusColor = (status) => {
    return status === 'pagado' ? 'text-green-400' : 'text-yellow-400';
  };

  const getStatusIcon = (status) => {
    return status === 'pagado' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-white">Facturación</h3>
        <motion.button
          onClick={() => setShowAddForm(!showAddForm)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Agregar Factura</span>
        </motion.button>
      </div>

      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50"
        >
          <h4 className="text-lg font-medium text-white mb-4">Agregar Nueva Factura</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Número de Factura</label>
              <input
                type="text"
                value={newInvoice.number}
                onChange={(e) => setNewInvoice({...newInvoice, number: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="FAC-XXX"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Cliente</label>
              <input
                type="text"
                value={newInvoice.client}
                onChange={(e) => setNewInvoice({...newInvoice, client: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="Nombre del cliente"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Fecha</label>
              <input
                type="date"
                value={newInvoice.date}
                onChange={(e) => setNewInvoice({...newInvoice, date: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Monto</label>
              <input
                type="number"
                value={newInvoice.amount}
                onChange={(e) => setNewInvoice({...newInvoice, amount: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="0.00"
                step="0.01"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Estado</label>
              <select
                value={newInvoice.status}
                onChange={(e) => setNewInvoice({...newInvoice, status: e.target.value})}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                <option value="pendiente">Pendiente</option>
                <option value="pagado">Pagado</option>
              </select>
            </div>
            <div className="flex space-x-2 mt-6">
              <motion.button
                onClick={handleAddInvoice}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Agregar
              </motion.button>
              <motion.button
                onClick={() => setShowAddForm(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg"
              >
                Cancelar
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Total Facturas</p>
              <p className="text-2xl font-bold text-white">{totalInvoices}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Total Ingresos</p>
              <p className="text-2xl font-bold text-white">${totalAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Pendientes</p>
              <p className="text-2xl font-bold text-white">${pendingAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Facturas Pagadas</p>
              <p className="text-2xl font-bold text-white">{paidPercentage}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <h4 className="text-lg font-medium text-white mb-4">Lista de Facturas</h4>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Número</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Cliente</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Fecha</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Monto</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Estado</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {billing.map((invoice) => (
                <tr key={invoice.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                  {editingInvoice?.id === invoice.id ? (
                    // Modo edición
                    <>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          value={editingInvoice.number}
                          onChange={(e) => setEditingInvoice({...editingInvoice, number: e.target.value})}
                          className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          value={editingInvoice.client}
                          onChange={(e) => setEditingInvoice({...editingInvoice, client: e.target.value})}
                          className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="date"
                          value={editingInvoice.date}
                          onChange={(e) => setEditingInvoice({...editingInvoice, date: e.target.value})}
                          className="px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="number"
                          value={editingInvoice.amount}
                          onChange={(e) => setEditingInvoice({...editingInvoice, amount: parseFloat(e.target.value)})}
                          className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={editingInvoice.status}
                          onChange={(e) => setEditingInvoice({...editingInvoice, status: e.target.value})}
                          className="px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                        >
                          <option value="pendiente">Pendiente</option>
                          <option value="pagado">Pagado</option>
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <motion.button
                            onClick={handleSaveEdit}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-green-400 hover:text-green-300"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </motion.button>
                          <motion.button
                            onClick={() => setEditingInvoice(null)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-red-400 hover:text-red-300"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </motion.button>
                        </div>
                      </td>
                    </>
                  ) : (
                    // Modo visualización
                    <>
                      <td className="py-3 px-4 text-white">{invoice.number}</td>
                      <td className="py-3 px-4 text-slate-300">{invoice.client}</td>
                      <td className="py-3 px-4 text-slate-400 flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{invoice.date}</span>
                      </td>
                      <td className="py-3 px-4 text-white">${invoice.amount.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(invoice.status)}
                          <span className={`capitalize ${getStatusColor(invoice.status)}`}>
                            {invoice.status}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <motion.button
                            onClick={() => handleEdit(invoice)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-blue-400 hover:text-blue-300"
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            onClick={() => handleDelete(invoice.id)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Billing;
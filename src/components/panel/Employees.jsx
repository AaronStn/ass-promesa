import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Plus, Edit, Trash2, CheckCircle, XCircle, Save, X } from 'lucide-react';
import { getEmployees, saveEmployees } from '../../services/dataService';

const Employees = () => {
  const [employees, setEmployees] = useState(getEmployees());
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    position: '',
    status: 'activo'
  });

  const handleStatusChange = (id, newStatus) => {
    const updatedEmployees = employees.map(emp => 
      emp.id === id ? { ...emp, status: newStatus } : emp
    );
    setEmployees(updatedEmployees);
    saveEmployees(updatedEmployees);
  };

  const handleDelete = (id) => {
    const updatedEmployees = employees.filter(emp => emp.id !== id);
    setEmployees(updatedEmployees);
    saveEmployees(updatedEmployees);
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
  };

  const handleSaveEdit = () => {
    if (!editingEmployee.name || !editingEmployee.position) return;
    
    const updatedEmployees = employees.map(emp => 
      emp.id === editingEmployee.id ? editingEmployee : emp
    );
    setEmployees(updatedEmployees);
    saveEmployees(updatedEmployees);
    setEditingEmployee(null);
  };

  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.position) return;
    
    const updatedEmployees = [
      ...employees,
      {
        id: Date.now(),
        ...newEmployee,
        lastSeen: 'Hoy'
      }
    ];
    setEmployees(updatedEmployees);
    saveEmployees(updatedEmployees);
    setNewEmployee({ name: '', position: '', status: 'activo' });
    setShowAddForm(false);
  };

  const getStatusColor = (status) => {
    return status === 'activo' ? 'text-green-400' : 'text-red-400';
  };

  const getStatusIcon = (status) => {
    return status === 'activo' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-white">Gestión de Empleados</h3>
        <motion.button
          onClick={() => setShowAddForm(!showAddForm)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Agregar Empleado</span>
        </motion.button>
      </div>

      {/* Formulario para agregar empleado */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50"
        >
          <h4 className="text-lg font-medium text-white mb-4">Agregar Nuevo Empleado</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Nombre</label>
              <input
                type="text"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="Nombre completo"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Cargo</label>
              <input
                type="text"
                value={newEmployee.position}
                onChange={(e) => setNewEmployee({...newEmployee, position: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="Cargo"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Estado</label>
              <select
                value={newEmployee.status}
                onChange={(e) => setNewEmployee({...newEmployee, status: e.target.value})}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </div>
            <div className="flex space-x-2 mt-6">
              <motion.button
                onClick={handleAddEmployee}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Agregar</span>
              </motion.button>
              <motion.button
                onClick={() => setShowAddForm(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
              >
                <X className="w-4 h-4" />
                <span>Cancelar</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Lista de empleados */}
      <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Nombre</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Cargo</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Estado</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Última Actividad</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                  {editingEmployee?.id === employee.id ? (
                    // Modo edición
                    <>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          value={editingEmployee.name}
                          onChange={(e) => setEditingEmployee({...editingEmployee, name: e.target.value})}
                          className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          value={editingEmployee.position}
                          onChange={(e) => setEditingEmployee({...editingEmployee, position: e.target.value})}
                          className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={editingEmployee.status}
                          onChange={(e) => setEditingEmployee({...editingEmployee, status: e.target.value})}
                          className="px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                        >
                          <option value="activo">Activo</option>
                          <option value="inactivo">Inactivo</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-slate-400">{employee.lastSeen}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <motion.button
                            onClick={handleSaveEdit}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-green-400 hover:text-green-300"
                          >
                            <Save className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            onClick={() => setEditingEmployee(null)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </td>
                    </>
                  ) : (
                    // Modo visualización
                    <>
                      <td className="py-3 px-4 text-white">{employee.name}</td>
                      <td className="py-3 px-4 text-slate-300">{employee.position}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(employee.status)}
                          <span className={`capitalize ${getStatusColor(employee.status)}`}>
                            {employee.status}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-400">{employee.lastSeen}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <motion.button
                            onClick={() => handleEdit(employee)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-blue-400 hover:text-blue-300"
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            onClick={() => handleDelete(employee.id)}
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

export default Employees;
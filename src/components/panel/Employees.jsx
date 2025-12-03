import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  Save, 
  X, 
  Search,
  Filter,
  Calendar,
  Clock,
  Briefcase,
  Mail,
  Phone,
  Building,
  Users,
  Activity,
  Award,
  BarChart3,
  Eye,
  EyeOff,
  FileText,
  Calendar as CalendarIcon,
  Target,
  CheckSquare,
  AlertCircle,
  LogIn,
  LogOut,
  Settings,
  Shield
} from 'lucide-react';
import { useLocale } from '../../contexts/LocaleContext';

const Employees = () => {
  const { t } = useLocale();
  // Estado inicial con datos de ejemplo
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: 'Juan Pérez',
      position: 'Desarrollador Frontend',
      email: 'juan@empresa.com',
      phone: '+34 600 123 456',
      department: 'Tecnología',
      role: 'Senior',
      startDate: '2023-01-15',
      endDate: '',
      salary: 45000,
      status: 'activo',
      skills: ['React', 'JavaScript', 'CSS'],
      projects: ['Proyecto Alpha', 'Proyecto Beta'],
      performanceScore: 85,
      lastLogin: '2023-11-15',
      lastSeen: 'Hoy',
      permissions: {
        admin: false,
        finance: false,
        hr: false,
        projects: true,
        reports: true
      }
    },
    {
      id: 2,
      name: 'María García',
      position: 'Gerente de Proyectos',
      email: 'maria@empresa.com',
      phone: '+34 600 789 012',
      department: 'Operaciones',
      role: 'Manager',
      startDate: '2022-06-20',
      endDate: '',
      salary: 55000,
      status: 'activo',
      skills: ['Gestión', 'Scrum', 'Agile'],
      projects: ['Proyecto Gamma'],
      performanceScore: 92,
      lastLogin: '2023-11-15',
      lastSeen: 'Hoy',
      permissions: {
        admin: false,
        finance: true,
        hr: false,
        projects: true,
        reports: true
      }
    }
  ]);

  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [showEmployeeDetail, setShowEmployeeDetail] = useState(false);
  const [showTimeSheet, setShowTimeSheet] = useState(false);
  const [selectedTimeSheetEmployee, setSelectedTimeSheetEmployee] = useState(null);
  const [timeRecords, setTimeRecords] = useState([
    {
      id: 1,
      employeeId: 1,
      type: 'entry',
      timestamp: '2023-11-15T09:00:00',
      date: '2023-11-15',
      formattedTime: '09:00:00'
    },
    {
      id: 2,
      employeeId: 1,
      type: 'exit',
      timestamp: '2023-11-15T18:30:00',
      date: '2023-11-15',
      formattedTime: '18:30:00'
    }
  ]);

  // Departamentos disponibles
  const departments = ['Tecnología', 'Marketing', 'Ventas', 'Recursos Humanos', 'Finanzas', 'Operaciones', 'Desarrollo', 'Soporte'];

  // Estados disponibles
  const statuses = [
    { value: 'activo', label: 'Activo', color: 'text-green-400', icon: CheckCircle },
    { value: 'inactivo', label: 'Inactivo', color: 'text-red-400', icon: XCircle },
    { value: 'vacaciones', label: 'Vacaciones', color: 'text-blue-400', icon: Activity },
    { value: 'en-proyecto', label: 'En proyecto', color: 'text-purple-400', icon: Target }
  ];

  // Filtrar empleados según búsqueda y filtros
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || employee.status === filterStatus;
    const matchesDepartment = filterDepartment === 'all' || employee.department === filterDepartment;
    
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  // Función para actualizar el estado de un empleado
  const handleStatusChange = (id, newStatus) => {
    const updatedEmployees = employees.map(emp => 
      emp.id === id ? { ...emp, status: newStatus } : emp
    );
    setEmployees(updatedEmployees);
  };

  // Función para eliminar un empleado
  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este empleado?')) {
      const updatedEmployees = employees.filter(emp => emp.id !== id);
      setEmployees(updatedEmployees);
    }
  };

  // Función para editar un empleado
  const handleEdit = (employee) => {
    // Creamos una copia profunda del empleado para evitar mutaciones directas
    setEditingEmployee({ 
      ...employee,
      permissions: { ...employee.permissions } // Copia profunda de los permisos
    });
  };

  // Función para guardar la edición de un empleado
  const handleSaveEdit = () => {
    if (!editingEmployee.name || !editingEmployee.position) return;
    
    const updatedEmployees = employees.map(emp => 
      emp.id === editingEmployee.id ? editingEmployee : emp
    );
    setEmployees(updatedEmployees);
    setEditingEmployee(null);
  };

  // Estado inicial para nuevo empleado
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    position: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    startDate: '',
    endDate: '',
    salary: '',
    status: 'activo',
    skills: [],
    projects: [],
    performanceScore: 0,
    lastLogin: '',
    permissions: {
      admin: false,
      finance: false,
      hr: false,
      projects: false,
      reports: false
    }
  });

  // Función para agregar un nuevo empleado
  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.position) return;
    
    const updatedEmployees = [
      ...employees,
      {
        id: Date.now(),
        ...newEmployee,
        lastSeen: new Date().toLocaleDateString(),
        joinDate: newEmployee.startDate || new Date().toISOString().split('T')[0],
        registrationDate: new Date().toISOString()
      }
    ];
    setEmployees(updatedEmployees);
    setNewEmployee({
      name: '',
      position: '',
      email: '',
      phone: '',
      department: '',
      role: '',
      startDate: '',
      endDate: '',
      salary: '',
      status: 'activo',
      skills: [],
      projects: [],
      performanceScore: 0,
      lastLogin: '',
      permissions: {
        admin: false,
        finance: false,
        hr: false,
        projects: false,
        reports: false
      }
    });
    setShowAddForm(false);
  };

  // Obtener color del estado
  const getStatusColor = (status) => {
    const statusConfig = statuses.find(s => s.value === status);
    return statusConfig ? statusConfig.color : 'text-gray-400';
  };

  // Obtener icono del estado
  const getStatusIcon = (status) => {
    const statusConfig = statuses.find(s => s.value === status);
    if (statusConfig) {
      const Icon = statusConfig.icon;
      return <Icon className="w-4 h-4" />;
    }
    return <XCircle className="w-4 h-4" />;
  };

  // Obtener texto del estado
  const getStatusText = (status) => {
    const statusConfig = statuses.find(s => s.value === status);
    return statusConfig ? statusConfig.label : status;
  };

  // Ver detalles del empleado
  const handleViewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowEmployeeDetail(true);
  };

  // Alternar permiso
  const togglePermission = (permission) => {
    setNewEmployee(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permission]: !prev.permissions[permission]
      }
    }));
  };

  // Alternar permiso en edición
  const toggleEditPermission = (permission) => {
    setEditingEmployee(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permission]: !prev.permissions[permission]
      }
    }));
  };

  // Registrar entrada/salida
  const registerTime = (employeeId, type) => {
    const now = new Date();
    const timeRecord = {
      id: Date.now(),
      employeeId,
      type, // 'entry' or 'exit'
      timestamp: now.toISOString(),
      date: now.toISOString().split('T')[0],
      formattedTime: now.toLocaleTimeString()
    };

    const updatedTimeRecords = [...timeRecords, timeRecord];
    setTimeRecords(updatedTimeRecords);
  };

  // Ver hoja de tiempo
  const viewTimeSheet = (employee) => {
    setSelectedTimeSheetEmployee(employee);
    setShowTimeSheet(true);
  };

  // Obtener registros de tiempo para un empleado
  const getEmployeeTimeRecords = (employeeId) => {
    return timeRecords.filter(record => record.employeeId === employeeId);
  };

  // Calcular horas trabajadas para un empleado
  const calculateWorkedHours = (employeeId) => {
    const records = getEmployeeTimeRecords(employeeId);
    let totalHours = 0;
    
    // Agrupar por fecha
    const groupedByDate = {};
    records.forEach(record => {
      if (!groupedByDate[record.date]) {
        groupedByDate[record.date] = [];
      }
      groupedByDate[record.date].push(record);
    });

    // Calcular horas por día
    Object.values(groupedByDate).forEach(dayRecords => {
      dayRecords.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      
      for (let i = 0; i < dayRecords.length; i += 2) {
        if (dayRecords[i] && dayRecords[i + 1]) {
          const entryTime = new Date(dayRecords[i].timestamp);
          const exitTime = new Date(dayRecords[i + 1].timestamp);
          const diffHours = (exitTime - entryTime) / (1000 * 60 * 60);
          totalHours += diffHours;
        }
      }
    });

    return totalHours.toFixed(2);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* Header con estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500/20 to-blue-600/20 p-4 rounded-xl border border-blue-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('employees.metrics.total')}</p>
              <p className="text-2xl font-bold text-white">{employees.length}</p>
            </div>
            <Users className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-500/20 to-green-600/20 p-4 rounded-xl border border-green-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('employees.metrics.active')}</p>
              <p className="text-2xl font-bold text-white">{employees.filter(e => e.status === 'activo').length}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-500/20 to-purple-600/20 p-4 rounded-xl border border-purple-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('employees.metrics.departments')}</p>
              <p className="text-2xl font-bold text-white">{new Set(employees.map(e => e.department)).size}</p>
            </div>
            <Building className="w-8 h-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-orange-500/20 to-orange-600/20 p-4 rounded-xl border border-orange-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('employees.metrics.hours_worked')}</p>
              <p className="text-2xl font-bold text-white">
                {employees.reduce((total, emp) => total + parseFloat(calculateWorkedHours(emp.id)), 0).toFixed(2)}
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-400" />
          </div>
        </div>
      </div>

      {/* Controles y búsqueda */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder={t('search.employees')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-800 border border-slate-600 rounded-xl text-white w-full sm:w-64"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-xl text-white"
            >
              <option value="all">{t('employees.filters.all_statuses')}</option>
              {statuses.map(status => (
                <option key={status.value} value={status.value}>{status.label}</option>
              ))}
            </select>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-xl text-white"
            >
              <option value="all">{t('employees.filters.all_departments')}</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-2 rounded-xl transition-colors"
          >
            {viewMode === 'grid' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <motion.button
            onClick={() => setShowAddForm(!showAddForm)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>{t('employees.actions.add')}</span>
          </motion.button>
        </div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Nombre *</label>
              <input
                type="text"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="Nombre completo"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Cargo *</label>
              <input
                type="text"
                value={newEmployee.position}
                onChange={(e) => setNewEmployee({...newEmployee, position: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="Cargo"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Email</label>
              <input
                type="email"
                value={newEmployee.email}
                onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="email@empresa.com"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Teléfono</label>
              <input
                type="tel"
                value={newEmployee.phone}
                onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="+34 123 456 789"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Departamento</label>
              <select
                value={newEmployee.department}
                onChange={(e) => setNewEmployee({...newEmployee, department: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                <option value="">Seleccionar departamento</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Rol</label>
              <input
                type="text"
                value={newEmployee.role}
                onChange={(e) => setNewEmployee({...newEmployee, role: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="Rol específico"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Fecha de inicio</label>
              <input
                type="date"
                value={newEmployee.startDate}
                onChange={(e) => setNewEmployee({...newEmployee, startDate: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Fecha de finalización</label>
              <input
                type="date"
                value={newEmployee.endDate}
                onChange={(e) => setNewEmployee({...newEmployee, endDate: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Salario</label>
              <input
                type="number"
                value={newEmployee.salary}
                onChange={(e) => setNewEmployee({...newEmployee, salary: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="€"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Estado</label>
              <select
                value={newEmployee.status}
                onChange={(e) => setNewEmployee({...newEmployee, status: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                {statuses.map(status => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Permisos */}
          <div className="mb-4">
            <label className="block text-slate-300 text-sm mb-2">Permisos</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {Object.keys(newEmployee.permissions).map(permission => (
                <label key={permission} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={newEmployee.permissions[permission]}
                    onChange={() => togglePermission(permission)}
                    className="rounded border-slate-600 bg-slate-700"
                  />
                  <span className="text-slate-300 text-sm capitalize">{permission}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex space-x-2">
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
        </motion.div>
      )}

      {/* Vista de empleados */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEmployees.map((employee) => (
            <motion.div
              key={employee.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 hover:border-slate-600/50 transition-colors"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-medium">{employee.name}</h4>
                  <p className="text-slate-400 text-sm">{employee.position}</p>
                </div>
                <div className="flex items-center space-x-1">
                  {getStatusIcon(employee.status)}
                  <span className={`text-xs ${getStatusColor(employee.status)} capitalize`}>
                    {getStatusText(employee.status)}
                  </span>
                </div>
              </div>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center space-x-2 text-slate-400">
                  <Mail className="w-4 h-4" />
                  <span>{employee.email || 'No registrado'}</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <Phone className="w-4 h-4" />
                  <span>{employee.phone || 'No registrado'}</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <Building className="w-4 h-4" />
                  <span>{employee.department || 'No asignado'}</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <Clock className="w-4 h-4" />
                  <span>Horas: {calculateWorkedHours(employee.id)}h</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={employee.status}
                  onChange={(e) => handleStatusChange(employee.id, e.target.value)}
                  className="px-2 py-1 bg-slate-700 border border-slate-600 rounded text-xs text-white"
                >
                  {statuses.map(status => (
                    <option key={status.value} value={status.value}>{status.label}</option>
                  ))}
                </select>
                <motion.button
                  onClick={() => handleViewEmployee(employee)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-xs flex items-center space-x-1"
                >
                  <Eye className="w-3 h-3" />
                  <span>Detalles</span>
                </motion.button>
                <motion.button
                  onClick={() => handleEdit(employee)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-2 py-1 rounded text-xs flex items-center space-x-1"
                >
                  <Edit className="w-3 h-3" />
                  <span>Editar</span>
                </motion.button>
                <motion.button
                  onClick={() => viewTimeSheet(employee)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded text-xs flex items-center space-x-1"
                >
                  <Clock className="w-3 h-3" />
                  <span>Horas</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-gradient-overlay rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-300 font-medium">Nombre</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-medium">Cargo</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-medium">Departamento</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-medium">Estado</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-medium">Horas Trabajadas</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-medium">Última Actividad</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((employee) => (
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
                            value={editingEmployee.department || ''}
                            onChange={(e) => setEditingEmployee({...editingEmployee, department: e.target.value})}
                            className="px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                          >
                            <option value="">Sin departamento</option>
                            {departments.map(dept => (
                              <option key={dept} value={dept}>{dept}</option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={editingEmployee.status}
                            onChange={(e) => setEditingEmployee({...editingEmployee, status: e.target.value})}
                            className="px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                          >
                            {statuses.map(status => (
                              <option key={status.value} value={status.value}>{status.label}</option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-slate-400">{calculateWorkedHours(employee.id)}h</td>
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
                        <td className="py-3 px-4 text-slate-400">{employee.department || 'N/A'}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(employee.status)}
                            <span className={`capitalize ${getStatusColor(employee.status)}`}>
                              {getStatusText(employee.status)}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-slate-400">{calculateWorkedHours(employee.id)}h</td>
                        <td className="py-3 px-4 text-slate-400">{employee.lastSeen}</td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <select
                              value={employee.status}
                              onChange={(e) => handleStatusChange(employee.id, e.target.value)}
                              className="px-2 py-1 bg-slate-700 border border-slate-600 rounded text-xs text-white"
                            >
                              {statuses.map(status => (
                                <option key={status.value} value={status.value}>{status.label}</option>
                              ))}
                            </select>
                            <motion.button
                              onClick={() => handleEdit(employee)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="text-blue-400 hover:text-blue-300"
                            >
                              <Edit className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                              onClick={() => handleViewEmployee(employee)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="text-green-400 hover:text-green-300"
                            >
                              <Eye className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                              onClick={() => viewTimeSheet(employee)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="text-purple-400 hover:text-purple-300"
                            >
                              <Clock className="w-4 h-4" />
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
      )}

      {/* Modal de detalle de empleado */}
      {showEmployeeDetail && selectedEmployee && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowEmployeeDetail(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-800 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Detalles del Empleado</h3>
              <button
                onClick={() => setShowEmployeeDetail(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white">{selectedEmployee.name}</h4>
                  <p className="text-slate-400">{selectedEmployee.position}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    {getStatusIcon(selectedEmployee.status)}
                    <span className={`capitalize ${getStatusColor(selectedEmployee.status)}`}>
                      {getStatusText(selectedEmployee.status)}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-sm font-medium text-slate-400 mb-2">Información de Contacto</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-slate-500" />
                      <span className="text-white">{selectedEmployee.email || 'No registrado'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-slate-500" />
                      <span className="text-white">{selectedEmployee.phone || 'No registrado'}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-slate-400 mb-2">Información Laboral</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-slate-500" />
                      <span className="text-white">{selectedEmployee.department || 'No asignado'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <span className="text-white">Ingreso: {selectedEmployee.joinDate || 'No registrado'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <LogOut className="w-4 h-4 text-slate-500" />
                      <span className="text-white">Fin: {selectedEmployee.endDate || 'No registrado'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-slate-500" />
                      <span className="text-white">Horas: {calculateWorkedHours(selectedEmployee.id)}h</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-sm font-medium text-slate-400 mb-2">Permisos</h5>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {Object.entries(selectedEmployee.permissions || {}).map(([permission, value]) => (
                    <div key={permission} className="flex items-center space-x-2">
                      <Shield className={`w-4 h-4 ${value ? 'text-green-400' : 'text-slate-500'}`} />
                      <span className={`text-sm ${value ? 'text-green-400' : 'text-slate-400'} capitalize`}>
                        {permission}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Modal de hoja de tiempo */}
      {showTimeSheet && selectedTimeSheetEmployee && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowTimeSheet(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-800 rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">
                Hoja de Tiempo - {selectedTimeSheetEmployee.name}
              </h3>
              <button
                onClick={() => setShowTimeSheet(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="text-lg font-medium text-white">Total Horas: {calculateWorkedHours(selectedTimeSheetEmployee.id)}h</h4>
                  <p className="text-slate-400">Empleado: {selectedTimeSheetEmployee.position}</p>
                </div>
                <div className="flex space-x-2">
                  <motion.button
                    onClick={() => registerTime(selectedTimeSheetEmployee.id, 'entry')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Registrar Entrada</span>
                  </motion.button>
                  <motion.button
                    onClick={() => registerTime(selectedTimeSheetEmployee.id, 'exit')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Registrar Salida</span>
                  </motion.button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">Fecha</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">Hora</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">Tipo</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {getEmployeeTimeRecords(selectedTimeSheetEmployee.id)
                    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                    .map((record) => (
                      <tr key={record.id} className="border-b border-slate-700/50">
                        <td className="py-3 px-4 text-white">{record.date}</td>
                        <td className="py-3 px-4 text-slate-400">{record.formattedTime}</td>
                        <td className="py-3 px-4">
                          <span className={`capitalize ${record.type === 'entry' ? 'text-green-400' : 'text-red-400'}`}>
                            {record.type === 'entry' ? 'Entrada' : 'Salida'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className={`w-3 h-3 rounded-full ${record.type === 'entry' ? 'bg-green-400' : 'bg-red-400'}`}></div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Employees;

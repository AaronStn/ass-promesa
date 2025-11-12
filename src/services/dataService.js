// Empleados
export const getEmployees = () => {
  const employees = localStorage.getItem('ass-promesa-employees');
  return employees ? JSON.parse(employees) : [
    { id: 1, name: 'María González', position: 'Gerente', status: 'activo', lastSeen: 'Hoy' },
    { id: 2, name: 'Carlos Rodríguez', position: 'Desarrollador', status: 'activo', lastSeen: 'Hoy' },
    { id: 3, name: 'Ana Martínez', position: 'Administradora', status: 'inactivo', lastSeen: 'Ayer' },
    { id: 4, name: 'Jorge López', position: 'Contador', status: 'activo', lastSeen: 'Hace 2 días' },
    { id: 5, name: 'Laura Sánchez', position: 'Asistente', status: 'activo', lastSeen: 'Hoy' }
  ];
};

export const saveEmployees = (employees) => {
  localStorage.setItem('ass-promesa-employees', JSON.stringify(employees));
};

// Ejecuciones
export const getExecutions = () => {
  const executions = localStorage.getItem('ass-promesa-executions');
  return executions ? parseInt(executions) : 3500;
};

export const saveExecutions = (count) => {
  localStorage.setItem('ass-promesa-executions', count.toString());
};

// Errores
export const getErrors = () => {
  const errors = localStorage.getItem('ass-promesa-errors');
  return errors ? parseInt(errors) : 12;
};

export const saveErrors = (count) => {
  localStorage.setItem('ass-promesa-errors', count.toString());
};

// Notificaciones
export const getNotifications = () => {
  const notifications = localStorage.getItem('ass-promesa-notifications');
  return notifications ? JSON.parse(notifications) : [
    { id: 1, title: 'Actualización disponible', message: 'Nueva versión del sistema disponible', time: 'Hace 5 min', type: 'info', read: false },
    { id: 2, title: 'Error detectado', message: 'Problema en el módulo de facturación', time: 'Hace 1 hora', type: 'warning', read: false },
    { id: 3, title: 'Backup completado', message: 'Copia de seguridad exitosa', time: 'Hace 2 horas', type: 'success', read: true }
  ];
};

export const saveNotifications = (notifications) => {
  localStorage.setItem('ass-promesa-notifications', JSON.stringify(notifications));
};

// Chats
export const getChats = () => {
  const chats = localStorage.getItem('ass-promesa-chats');
  return chats ? JSON.parse(chats) : [
    { id: 1, client: 'Clinica SaludPlus', lastMessage: '¿Cuándo se actualiza el sistema?', time: '10:30 AM', unread: true },
    { id: 2, client: 'TechSolutions S.A.', lastMessage: 'Necesito soporte urgente', time: '9:15 AM', unread: false },
    { id: 3, client: 'Laboratorio MedLab', lastMessage: 'Gracias por la ayuda', time: '8:45 AM', unread: false }
  ];
};

export const saveChats = (chats) => {
  localStorage.setItem('ass-promesa-chats', JSON.stringify(chats));
};

// Llamadas
export const getCalls = () => {
  const calls = localStorage.getItem('ass-promesa-calls');
  return calls ? JSON.parse(calls) : [
    { id: 1, client: 'Clinica SaludPlus', duration: '15 min', result: 'Éxito', date: '2025-01-15' },
    { id: 2, client: 'TechSolutions S.A.', duration: '8 min', result: 'Pendiente', date: '2025-01-14' },
    { id: 3, client: 'Laboratorio MedLab', duration: '22 min', result: 'Éxito', date: '2025-01-13' }
  ];
};

export const saveCalls = (calls) => {
  localStorage.setItem('ass-promesa-calls', JSON.stringify(calls));
};

// Facturación
export const getBilling = () => {
  const billing = localStorage.getItem('ass-promesa-billing');
  return billing ? JSON.parse(billing) : [
    { id: 1, number: 'FAC-001', client: 'Clinica SaludPlus', date: '2025-01-10', amount: 2500, status: 'pagado' },
    { id: 2, number: 'FAC-002', client: 'TechSolutions S.A.', date: '2025-01-12', amount: 1800, status: 'pendiente' },
    { id: 3, number: 'FAC-003', client: 'Laboratorio MedLab', date: '2025-01-14', amount: 3200, status: 'pendiente' }
  ];
};

export const saveBilling = (billing) => {
  localStorage.setItem('ass-promesa-billing', JSON.stringify(billing));
};

// Configuración
export const getSettings = () => {
  const settings = localStorage.getItem('ass-promesa-settings');
  return settings ? JSON.parse(settings) : {
    companyName: 'Empresa Demo',
    primaryColor: 'blue',
    theme: 'dark'
  };
};

export const saveSettings = (settings) => {
  localStorage.setItem('ass-promesa-settings', JSON.stringify(settings));
};
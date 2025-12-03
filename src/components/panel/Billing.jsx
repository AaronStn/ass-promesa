import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Calendar,
  TrendingUp,
  Clock,
  Download,
  Search,
  Filter,
  Eye,
  Copy,
  Receipt,
  FileText,
  BarChart3,
  PieChart,
  Activity,
  Users,
  AlertTriangle,
  Settings,
  MoreVertical,
  FileSpreadsheet,
  User,
  Calculator,
  UserPlus,
  Save,
  Upload,
  DownloadCloud,
  Download as DownloadIcon
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { getBilling, saveBilling } from '../../services/dataService';
import { useLocale } from '../../contexts/LocaleContext';

// PDF generation function using jsPDF
// Importa jsPDF en la parte superior del archivo, junto con otros imports
// import { jsPDF } from 'jspdf'; // Asegúrate de descomentar esta línea si la pones arriba

// ... (otros imports y código previo) ...

// --- FUNCIÓN CORREGIDA PARA GENERAR PDF DE NÓMINA ---
// --- FUNCIÓN CORREGIDA PARA GENERAR PDF DE NÓMINA ---
const generatePayrollPDF = (payrollData) => {
  // NOTA: Asegúrate de haber importado { jsPDF } from 'jspdf' arriba del todo del archivo.
  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  // Crea una nueva instancia de jsPDF
  const doc = new jsPDF();

  // Título del documento
  doc.setFontSize(18);
  doc.text(`NÓMINA EMPRESA`, 105, 10, null, null, 'center'); // Centrado horizontalmente
  doc.setFontSize(12);
  doc.text(`Período: ${monthNames[payrollData.month - 1]} ${payrollData.year}`, 10, 20);

  // Configuración de la tabla
  const headers = ["Empleado", "Salario Base", "Horas", "Tarifa Hora", "Bonificaciones", "Deducciones", "Total Bruto", "Total Neto"];
  let startY = 30; // Posición Y inicial de la tabla
  const rowHeight = 10;
  const cellPadding = 5;
  // Anchos aproximados de columnas (ajusta según necesites)
  const colWidths = [40, 30, 20, 25, 25, 25, 30, 25];

  // Dibuja la cabecera de la tabla
  let currentY = startY;
  doc.setFont(undefined, 'bold');
  headers.forEach((header, index) => {
    const x = colWidths.slice(0, index).reduce((a, b) => a + b, 10); // Calcula la posición X de la celda
    doc.rect(x, currentY, colWidths[index], rowHeight);
    doc.text(header, x + cellPadding, currentY + rowHeight - cellPadding);
  });
  currentY += rowHeight;

  // Dibuja las filas de la tabla
  doc.setFont(undefined, 'normal');
  payrollData.employees.forEach(emp => {
    const { gross, net } = calculatePayrollValues(emp);
    const rowData = [
      emp.name,
      `$${emp.baseSalary.toFixed(2)}`,
      `${emp.hours}`,
      `$${emp.hourlyRate.toFixed(2)}`,
      `$${emp.bonuses.toFixed(2)}`,
      `$${emp.deductions.toFixed(2)}`,
      `$${gross.toFixed(2)}`,
      `$${net.toFixed(2)}`
    ];

    // Verifica si se necesita una nueva página antes de dibujar la fila
    if (currentY + rowHeight > doc.internal.pageSize.height - 10) {
      doc.addPage();
      currentY = 10;
    }

    rowData.forEach((cell, index) => {
      const x = colWidths.slice(0, index).reduce((a, b) => a + b, 10);
      doc.rect(x, currentY, colWidths[index], rowHeight);
      doc.text(cell, x + cellPadding, currentY + rowHeight - cellPadding, { maxWidth: colWidths[index] - 2 * cellPadding });
    });
    currentY += rowHeight;
  });

  // Línea horizontal antes del total
  currentY += 5; // Espacio antes del total
  doc.line(10, currentY, 200, currentY); // Dibuja una línea

  // Total nómina
  currentY += 10; // Espacio debajo de la línea
  const totalPayroll = payrollData.employees.reduce((sum, emp) => {
    const { net } = calculatePayrollValues(emp);
    return sum + net;
  }, 0);
  doc.setFont(undefined, 'bold');
  doc.text(`Total Nómina: $${totalPayroll.toFixed(2)}`, 10, currentY);

  // Guarda el PDF generado
  doc.save(`nómina-${monthNames[payrollData.month - 1]}-${payrollData.year}.pdf`);
};
// --- FIN FUNCIÓN CORREGIDA ---

// Calculate payroll values function (moved outside to be accessible)
const calculatePayrollValues = (employee) => {
  const gross = employee.baseSalary + employee.bonuses + (employee.hours * employee.hourlyRate);
  const net = gross - employee.deductions;
  return { gross, net };
};

const Billing = () => {
  const { t } = useLocale();
  const [billing, setBilling] = useState(getBilling());
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newInvoice, setNewInvoice] = useState({
    number: '',
    client: '',
    project: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    amount: '',
    tax: 19, // Default tax percentage
    status: 'pendiente',
    description: '',
    category: 'automatizacion',
    notes: ''
  });
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [showInvoiceDetails, setShowInvoiceDetails] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // table, grid, analytics
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    dateFrom: '',
    dateTo: ''
  });
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showPayrollModal, setShowPayrollModal] = useState(false);
  const [showPayrollConfig, setShowPayrollConfig] = useState(false);
  const [payrollData, setPayrollData] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    employees: [
      { id: 1, name: 'Juan Pérez', baseSalary: 3500, hours: 160, hourlyRate: 21.88, bonuses: 200, deductions: 150 },
      { id: 2, name: 'María García', baseSalary: 3200, hours: 160, hourlyRate: 20.00, bonuses: 150, deductions: 100 },
      { id: 3, name: 'Carlos López', baseSalary: 2800, hours: 160, hourlyRate: 17.50, bonuses: 100, deductions: 50 }
    ]
  });
  const [payrollConfigs, setPayrollConfigs] = useState([
    { id: 1, name: 'Plantilla Básica', employees: [
      { id: 1, name: 'Empleado 1', baseSalary: 3000, hours: 160, hourlyRate: 18.75, bonuses: 0, deductions: 0 }
    ]},
    { id: 2, name: 'Plantilla Técnica', employees: [
      { id: 1, name: 'Técnico A', baseSalary: 3500, hours: 160, hourlyRate: 21.88, bonuses: 200, deductions: 150 },
      { id: 2, name: 'Técnico B', baseSalary: 3200, hours: 160, hourlyRate: 20.00, bonuses: 150, deductions: 100 }
    ]}
  ]);
  const [newConfig, setNewConfig] = useState({ name: '', employees: [] });

  // Calculate metrics
  const totalInvoices = billing.length;
  const totalAmount = billing.reduce((sum, inv) => sum + inv.amount, 0);
  const paidAmount = billing.filter(inv => inv.status === 'pagado').reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = totalInvoices > 0 ? totalAmount - paidAmount : 0;
  const overdueAmount = billing
    .filter(inv => inv.status === 'pendiente' && new Date(inv.dueDate) < new Date())
    .reduce((sum, inv) => sum + inv.amount, 0);
  const paidPercentage = totalInvoices > 0 ? (billing.filter(inv => inv.status === 'pagado').length / totalInvoices * 100).toFixed(1) : 0;

  // Filter and sort invoices
  const filteredInvoices = billing
    .filter(inv => {
      const matchesStatus = filters.status === 'all' || inv.status === filters.status;
      const matchesCategory = filters.category === 'all' || inv.category === filters.category;
      const matchesSearch = inv.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           inv.number.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDateFrom = !filters.dateFrom || new Date(inv.date) >= new Date(filters.dateFrom);
      const matchesDateTo = !filters.dateTo || new Date(inv.date) <= new Date(filters.dateTo);
      
      return matchesStatus && matchesCategory && matchesSearch && matchesDateFrom && matchesDateTo;
    })
    .sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

  // Calculate analytics data
  const statusDistribution = {
    pagado: billing.filter(inv => inv.status === 'pagado').length,
    pendiente: billing.filter(inv => inv.status === 'pendiente').length,
    vencido: billing.filter(inv => inv.status === 'vencido').length,
    anulado: billing.filter(inv => inv.status === 'anulado').length
  };

  const categoryDistribution = {
    automatizacion: billing.filter(inv => inv.category === 'automatizacion').length,
    consultoria: billing.filter(inv => inv.category === 'consultoria').length,
    mantenimiento: billing.filter(inv => inv.category === 'mantenimiento').length,
    instalacion: billing.filter(inv => inv.category === 'instalacion').length,
    otros: billing.filter(inv => inv.category === 'otros').length
  };

  const revenueByCategory = {
    automatizacion: billing
      .filter(inv => inv.category === 'automatizacion')
      .reduce((sum, inv) => sum + inv.amount, 0),
    consultoria: billing
      .filter(inv => inv.category === 'consultoria')
      .reduce((sum, inv) => sum + inv.amount, 0),
    mantenimiento: billing
      .filter(inv => inv.category === 'mantenimiento')
      .reduce((sum, inv) => sum + inv.amount, 0),
    instalacion: billing
      .filter(inv => inv.category === 'instalacion')
      .reduce((sum, inv) => sum + inv.amount, 0),
    otros: billing
      .filter(inv => inv.category === 'otros')
      .reduce((sum, inv) => sum + inv.amount, 0)
  };

  // Handle payroll generation
  const handleGeneratePayroll = () => {
    generatePayrollPDF(payrollData);
  };

  // Handle payroll configuration
  const handleApplyConfig = (config) => {
    setPayrollData({...payrollData, employees: config.employees});
    setShowPayrollConfig(false);
  };

  // Save new payroll configuration
  const handleSaveConfig = () => {
    if (!newConfig.name || newConfig.employees.length === 0) return;
    
    const newId = payrollConfigs.length > 0 ? Math.max(...payrollConfigs.map(c => c.id)) + 1 : 1;
    const config = {
      id: newId,
      name: newConfig.name,
      employees: [...newConfig.employees]
    };
    
    setPayrollConfigs([...payrollConfigs, config]);
    setNewConfig({ name: '', employees: [] });
    alert('Plantilla guardada exitosamente');
  };

  // Add employee to new config
  const addEmployeeToConfig = () => {
    const newEmployee = {
      id: newConfig.employees.length + 1,
      name: '',
      baseSalary: 0,
      hours: 0,
      hourlyRate: 0,
      bonuses: 0,
      deductions: 0
    };
    
    setNewConfig({
      ...newConfig,
      employees: [...newConfig.employees, newEmployee]
    });
  };

  // Update employee in config
  const updateEmployeeInConfig = (index, field, value) => {
    const updatedEmployees = [...newConfig.employees];
    updatedEmployees[index] = { ...updatedEmployees[index], [field]: value };
    setNewConfig({ ...newConfig, employees: updatedEmployees });
  };

  // Handle status change
  const handleStatusChange = (id, newStatus) => {
    const updatedBilling = billing.map(inv => 
      inv.id === id ? { ...inv, status: newStatus } : inv
    );
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
  };

  // Handle delete
  const handleDelete = (id) => {
    const updatedBilling = billing.filter(inv => inv.id !== id);
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
  };

  // Handle edit
  const handleEdit = (invoice) => {
    setEditingInvoice(invoice);
  };

  // Handle save edit
  const handleSaveEdit = () => {
    if (!editingInvoice.client || !editingInvoice.amount) return;
    
    const updatedBilling = billing.map(inv => 
      inv.id === editingInvoice.id ? editingInvoice : inv
    );
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
    setEditingInvoice(null);
  };

  // Handle add invoice
  const handleAddInvoice = () => {
    if (!newInvoice.client || !newInvoice.amount) return;
    
    const invoice = {
      id: Date.now(),
      number: newInvoice.number || `FAC-${billing.length + 1}`,
      client: newInvoice.client,
      project: newInvoice.project,
      date: newInvoice.date,
      dueDate: newInvoice.dueDate || newInvoice.date,
      amount: parseFloat(newInvoice.amount),
      tax: parseFloat(newInvoice.tax),
      status: newInvoice.status,
      description: newInvoice.description,
      category: newInvoice.category,
      notes: newInvoice.notes,
      createdAt: new Date().toISOString()
    };
    
    const updatedBilling = [invoice, ...billing];
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
    resetNewInvoice();
    setShowAddForm(false);
  };

  // Reset new invoice form
  const resetNewInvoice = () => {
    setNewInvoice({
      number: '',
      client: '',
      project: '',
      date: new Date().toISOString().split('T')[0],
      dueDate: '',
      amount: '',
      tax: 19,
      status: 'pendiente',
      description: '',
      category: 'automatizacion',
      notes: ''
    });
  };

  // Handle sort
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Handle bulk actions
  const handleBulkStatusChange = (newStatus) => {
    const updatedBilling = billing.map(inv => 
      selectedInvoices.includes(inv.id) ? { ...inv, status: newStatus } : inv
    );
    setBilling(updatedBilling);
    saveBilling(updatedBilling);
    setSelectedInvoices([]);
    setShowBulkActions(false);
  };

  // Calculate tax amount
  const calculateTax = (amount, taxPercentage) => {
    return (amount * taxPercentage / 100).toFixed(2);
  };

  // Calculate total with tax
  const calculateTotalWithTax = (amount, taxPercentage) => {
    return (amount + (amount * taxPercentage / 100)).toFixed(2);
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'pagado': return 'text-green-400 bg-green-400/10';
      case 'pendiente': return 'text-yellow-400 bg-yellow-400/10';
      case 'vencido': return 'text-red-400 bg-red-400/10';
      case 'anulado': return 'text-slate-400 bg-slate-400/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch(status) {
      case 'pagado': return <CheckCircle className="w-4 h-4" />;
      case 'vencido': return <AlertTriangle className="w-4 h-4" />;
      default: return <XCircle className="w-4 h-4" />;
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Check if invoice is overdue
  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString();
  };

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Número', 'Cliente', 'Proyecto', 'Fecha', 'Vencimiento', 'Monto', 'Impuesto', 'Total', 'Estado', 'Categoría'];
    const rows = filteredInvoices.map(inv => [
      inv.number,
      inv.client,
      inv.project || 'N/A',
      formatDate(inv.date),
      formatDate(inv.dueDate),
      inv.amount,
      calculateTax(inv.amount, inv.tax),
      calculateTotalWithTax(inv.amount, inv.tax),
      inv.status,
      inv.category
    ]);

    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'facturas_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Simulate PDF download
// --- FUNCIÓN CORREGIDA PARA DESCARGAR PDF DE FACTURA ---
// --- FUNCIÓN CORREGIDA PARA DESCARGAR PDF DE FACTURA ---
const downloadPDF = (invoice) => {
  // NOTA: Asegúrate de haber importado { jsPDF } from 'jspdf' arriba del todo del archivo.
  const doc = new jsPDF();

  // Título del documento
  doc.setFontSize(18);
  doc.text(`FACTURA`, 105, 10, null, null, 'center'); // Centrado
  doc.setFontSize(12);
  doc.text(`Número: ${invoice.number}`, 10, 20);
  doc.text(`Fecha: ${formatDate(invoice.date)}`, 10, 25);
  doc.text(`Vencimiento: ${formatDate(invoice.dueDate)}`, 10, 30);

  // Información del cliente
  doc.text(`Cliente: ${invoice.client}`, 10, 40);
  if (invoice.project) {
    doc.text(`Proyecto: ${invoice.project}`, 10, 45);
  }

  // Descripción
  if (invoice.description) {
    doc.text(`Descripción:`, 10, 55);
    // Agregar la descripción con salto de línea si es necesario
    const descriptionLines = doc.splitTextToSize(invoice.description, 180);
    doc.text(descriptionLines, 10, 60);
  }

  // Tabla de detalles
  let startY = 75; // Posición Y inicial de la tabla
  const rowHeight = 10;
  const cellPadding = 5;
  const colWidths = [100, 30, 30, 30]; // Anchos de columnas: Descripción, Cantidad, Precio, Total
  const headers = ["Descripción", "Cantidad", "Precio", "Total"];

  // Dibuja la cabecera de la tabla
  let currentY = startY;
  doc.setFont(undefined, 'bold');
  headers.forEach((header, index) => {
    const x = colWidths.slice(0, index).reduce((a, b) => a + b, 10);
    doc.rect(x, currentY, colWidths[index], rowHeight);
    doc.text(header, x + cellPadding, currentY + rowHeight - cellPadding);
  });
  currentY += rowHeight;

  // Fila de ejemplo para el detalle de la factura
  // En una implementación real, usarías los ítems de la factura si existen
  const detalles = [
    { descripcion: invoice.description || `Servicio: ${invoice.category}`, cantidad: 1, precio: invoice.amount, total: invoice.amount }
  ];

  doc.setFont(undefined, 'normal');
  detalles.forEach(detalle => {
    const rowData = [
      detalle.descripcion,
      detalle.cantidad,
      `$${detalle.precio.toFixed(2)}`,
      `$${detalle.total.toFixed(2)}`
    ];

    // Verifica si se necesita una nueva página antes de dibujar la fila
    if (currentY + rowHeight > doc.internal.pageSize.height - 30) { // Deja espacio para totales
      doc.addPage();
      currentY = 10;
    }

    rowData.forEach((cell, index) => {
      const x = colWidths.slice(0, index).reduce((a, b) => a + b, 10);
      doc.rect(x, currentY, colWidths[index], rowHeight);
      doc.text(cell, x + cellPadding, currentY + rowHeight - cellPadding, { maxWidth: colWidths[index] - 2 * cellPadding });
    });
    currentY += rowHeight;
  });

  // Cálculo de totales
  const subtotal = invoice.amount;
  const taxAmount = (subtotal * invoice.tax / 100);
  const total = subtotal + taxAmount;

  // Espacio antes de los totales
  currentY += 10;

  // Línea horizontal antes de los totales
  doc.line(10, currentY, 200, currentY);

  // Totales
  currentY += 10;
  doc.setFont(undefined, 'bold');
  doc.text(`Subtotal: $${subtotal.toFixed(2)}`, 140, currentY);
  currentY += 8;
  doc.text(`Impuestos (${invoice.tax}%): $${taxAmount.toFixed(2)}`, 140, currentY);
  currentY += 8;
  doc.text(`Total: $${total.toFixed(2)}`, 140, currentY);

  // Guarda el PDF generado
  doc.save(`factura-${invoice.number}.pdf`);
};
// --- FIN FUNCIÓN CORREGIDA ---

  // Apply filters
  const applyFilters = () => {
    setFilters({
      status: filters.status,
      category: filters.category,
      dateFrom: filters.dateFrom,
      dateTo: filters.dateTo
    });
    setShowFilters(false);
  };

  // Reset filters
  const resetFilters = () => {
    setFilters({
      status: 'all',
      category: 'all',
      dateFrom: '',
      dateTo: ''
    });
    setShowFilters(false);
  };

  // Render analytics view
  const renderAnalytics = () => {
    return (
      <div className="space-y-6">
        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Distribution */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <h4 className="text-lg font-semibold text-white mb-6">{t('billing.analytics.status_distribution')}</h4>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(statusDistribution).map(([status, count]) => {
                const total = Object.values(statusDistribution).reduce((a, b) => a + b, 0);
                const percentage = total > 0 ? (count / total * 100).toFixed(1) : 0;
                
                return (
                  <div key={status} className="bg-slate-700/50 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-300 capitalize">
                        {t(`billing.status_plural.${status}`)}
                      </span>
                      <span className="text-white font-bold">{count}</span>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          status === 'pagado' ? 'bg-green-500' : 
                          status === 'pendiente' ? 'bg-yellow-500' : 
                          status === 'vencido' ? 'bg-red-500' : 'bg-slate-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-right text-slate-400 text-sm mt-1">{percentage}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Revenue by Category */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <h4 className="text-lg font-semibold text-white mb-6">{t('billing.analytics.revenue_by_category')}</h4>
            <div className="space-y-4">
              {Object.entries(revenueByCategory)
                .filter(([_, amount]) => amount > 0) // Only show categories with revenue
                .sort((a, b) => b[1] - a[1]) // Sort by revenue descending
                .map(([category, amount]) => {
                  const total = Object.values(revenueByCategory).reduce((a, b) => a + b, 0);
                  const percentage = total > 0 ? (amount / total * 100).toFixed(1) : 0;
                  
                  return (
                    <div key={category} className="flex items-center">
                      <div className="w-1/3 text-slate-300 capitalize">{t(`billing.category.${category}`)}</div>
                      <div className="w-1/3">
                        <div className="w-full bg-slate-600 rounded-full h-3">
                          <div 
                            className="h-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="w-1/6 text-right text-white font-bold">${amount.toLocaleString()}</div>
                      <div className="w-1/6 text-right text-slate-400 text-sm">{percentage}%</div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Top Clients */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <h4 className="text-lg font-semibold text-white mb-6">{t('billing.analytics.top_clients_invoices')}</h4>
            <div className="space-y-4">
              {Object.entries(
                billing.reduce((acc, inv) => {
                  acc[inv.client] = (acc[inv.client] || 0) + 1;
                  return acc;
                }, {})
              )
              .sort((a, b) => b[1] - a[1])
              .slice(0, 5)
              .map(([client, count]) => (
                <div key={client} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                      {client.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-slate-300">{client}</span>
                  </div>
                  <div className="text-white font-bold">{count}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <h4 className="text-lg font-semibold text-white mb-6">{t('billing.analytics.top_clients_revenue')}</h4>
            <div className="space-y-4">
              {Object.entries(
                billing.reduce((acc, inv) => {
                  acc[inv.client] = (acc[inv.client] || 0) + inv.amount;
                  return acc;
                }, {})
              )
              .sort((a, b) => b[1] - a[1])
              .slice(0, 5)
              .map(([client, amount]) => (
                <div key={client} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-sm font-bold">
                      {client.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-slate-300">{client}</span>
                  </div>
                  <div className="text-white font-bold">${amount.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render table view
  const renderTable = () => {
    return (
      <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-medium text-white">{t('billing.table.title')}</h4>
          <div className="flex space-x-2">
            <button 
              onClick={exportToCSV}
              className="px-3 py-1 bg-slate-700 text-slate-300 rounded-lg text-sm hover:bg-slate-600 flex items-center"
            >
              <Download className="w-4 h-4 mr-1" />
              {t('billing.table.export')}
            </button>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="px-3 py-1 bg-slate-700 text-slate-300 rounded-lg text-sm hover:bg-slate-600 flex items-center"
            >
              <Settings className="w-4 h-4 mr-1" />
              {t('billing.table.configure')}
            </button>
          </div>
        </div>
        
        {/* Filters panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-slate-700/50 rounded-xl p-4 mb-4 border border-slate-600"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-slate-300 text-sm mb-2">{t('billing.form.status_label')}</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
                >
                  <option value="all">{t('billing.filters.all')}</option>
                  <option value="pendiente">{t('billing.status.pendiente')}</option>
                  <option value="pagado">{t('billing.status.pagado')}</option>
                  <option value="vencido">{t('billing.status.vencido')}</option>
                  <option value="anulado">{t('billing.status.anulado')}</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">{t('billing.form.category_label')}</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
                >
                  <option value="all">{t('billing.filters.all_categories')}</option>
                  <option value="automatizacion">{t('billing.category.automatizacion')}</option>
                  <option value="consultoria">{t('billing.category.consultoria')}</option>
                  <option value="mantenimiento">{t('billing.category.mantenimiento')}</option>
                  <option value="instalacion">{t('billing.category.instalacion')}</option>
                  <option value="otros">{t('billing.category.otros')}</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">{t('billing.filters.from')}</label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">{t('billing.filters.to')}</label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
                  className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <button 
                onClick={resetFilters}
                className="px-4 py-2 bg-slate-600 text-slate-300 rounded-lg hover:bg-slate-500"
              >
                {t('billing.filters.reset')}
              </button>
              <button 
                onClick={applyFilters}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                {t('billing.filters.apply')}
              </button>
            </div>
          </motion.div>
        )}
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-300 font-medium w-10">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-blue-500 focus:ring-blue-500"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedInvoices(filteredInvoices.map(inv => inv.id));
                      } else {
                        setSelectedInvoices([]);
                      }
                    }}
                    checked={selectedInvoices.length === filteredInvoices.length && filteredInvoices.length > 0}
                  />
                </th>
                <th 
                  className="text-left py-3 px-4 text-slate-300 font-medium cursor-pointer"
                  onClick={() => handleSort('number')}
                >
                  <div className="flex items-center">
                    {t('billing.table.col.number')}
                    {sortConfig.key === 'number' && (
                      <span className="ml-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </div>
                </th>
                <th 
                  className="text-left py-3 px-4 text-slate-300 font-medium cursor-pointer"
                  onClick={() => handleSort('client')}
                >
                  <div className="flex items-center">
                    {t('billing.table.col.client')}
                    {sortConfig.key === 'client' && (
                      <span className="ml-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </div>
                </th>
                <th 
                  className="text-left py-3 px-4 text-slate-300 font-medium cursor-pointer"
                  onClick={() => handleSort('date')}
                >
                  <div className="flex items-center">
                    {t('billing.table.col.date')}
                    {sortConfig.key === 'date' && (
                      <span className="ml-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </div>
                </th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">{t('billing.table.col.due')}</th>
                <th className="text-right py-3 px-4 text-slate-300 font-medium">{t('billing.table.col.amount')}</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">{t('billing.table.col.status')}</th>
                <th className="text-left py-3 px-4 text-slate-300 font-medium">{t('billing.table.col.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((invoice) => (
                <motion.tr 
                  key={invoice.id} 
                  className={`border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors ${
                    selectedInvoices.includes(invoice.id) ? 'bg-slate-700/20' : ''
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  layout
                >
                  <td className="py-3 px-4">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-blue-500 focus:ring-blue-500"
                      checked={selectedInvoices.includes(invoice.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedInvoices([...selectedInvoices, invoice.id]);
                        } else {
                          setSelectedInvoices(selectedInvoices.filter(id => id !== invoice.id));
                        }
                      }}
                    />
                  </td>
                  <td className="py-3 px-4 text-white font-medium">{invoice.number}</td>
                  <td className="py-3 px-4 text-slate-300">{invoice.client}</td>
                  <td className="py-3 px-4 text-slate-400 flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(invoice.date)}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-400">
                    <div className={`flex items-center space-x-1 ${isOverdue(invoice.dueDate) && invoice.status !== 'pagado' ? 'text-red-400' : ''}`}>
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(invoice.dueDate)}</span>
                      {isOverdue(invoice.dueDate) && invoice.status !== 'pagado' && (
                        <AlertTriangle className="w-3 h-3" />
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="text-white font-medium">${invoice.amount.toLocaleString()}</div>
                    <div className="text-slate-400 text-xs">+${calculateTax(invoice.amount, invoice.tax)} {t('billing.tax.suffix')}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(invoice.status)}
                      <span className={`px-2 py-1 rounded-full text-xs capitalize ${getStatusColor(invoice.status)}`}>
                        {t(`billing.status.${invoice.status}`)}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <motion.button
                        onClick={() => setShowInvoiceDetails(invoice)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-blue-400 hover:text-blue-300"
                        title={t('billing.table.action.view')}
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        onClick={() => handleEdit(invoice)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-blue-400 hover:text-blue-300"
                        title={t('billing.table.action.edit')}
                      >
                        <Edit className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        onClick={() => handleDelete(invoice.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-red-400 hover:text-red-300"
                        title={t('billing.table.action.delete')}
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                      <div className="relative">
                        <motion.button
                          onClick={() => setOpenDropdown(openDropdown === invoice.id ? null : invoice.id)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="text-slate-400 hover:text-slate-300"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </motion.button>
                        
                        {openDropdown === invoice.id && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute right-0 mt-1 w-40 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-10"
                          >
                            <button 
                              className="block w-full text-left px-4 py-2 text-slate-300 hover:bg-slate-700 rounded-t-lg"
                              onClick={() => {
                                handleStatusChange(invoice.id, 'pagado');
                                setOpenDropdown(null);
                              }}
                            >
                              {t('billing.bulk.mark_paid')}
                            </button>
                            <button 
                              className="block w-full text-left px-4 py-2 text-slate-300 hover:bg-slate-700"
                              onClick={() => {
                                handleStatusChange(invoice.id, 'pendiente');
                                setOpenDropdown(null);
                              }}
                            >
                              {t('billing.bulk.mark_pending')}
                            </button>
                            <button 
                              className="block w-full text-left px-4 py-2 text-slate-300 hover:bg-slate-700 rounded-b-lg"
                              onClick={() => {
                                downloadPDF(invoice);
                                setOpenDropdown(null);
                              }}
                            >
                              {t('billing.bulk.generate_pdf')}
                            </button>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          
          {filteredInvoices.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>{t('billing.empty.no_invoices')}</p>
              <p className="text-sm mt-2">{t('billing.empty.try_filters')}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render payroll modal
  const renderPayrollModal = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={() => setShowPayrollModal(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-slate-800 rounded-2xl border border-slate-700 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Generador de Nóminas</h3>
              <button 
                onClick={() => setShowPayrollModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-slate-300 text-sm mb-2">Mes</label>
                <select
                  value={payrollData.month}
                  onChange={(e) => setPayrollData({...payrollData, month: parseInt(e.target.value)})}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                >
                  <option value={1}>Enero</option>
                  <option value={2}>Febrero</option>
                  <option value={3}>Marzo</option>
                  <option value={4}>Abril</option>
                  <option value={5}>Mayo</option>
                  <option value={6}>Junio</option>
                  <option value={7}>Julio</option>
                  <option value={8}>Agosto</option>
                  <option value={9}>Septiembre</option>
                  <option value={10}>Octubre</option>
                  <option value={11}>Noviembre</option>
                  <option value={12}>Diciembre</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">Año</label>
                <select
                  value={payrollData.year}
                  onChange={(e) => setPayrollData({...payrollData, year: parseInt(e.target.value)})}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                >
                  {Array.from({length: 5}, (_, i) => new Date().getFullYear() - 2 + i).map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-medium text-white">Plantillas Preconfiguradas</h4>
                <button 
                  onClick={() => setShowPayrollConfig(true)}
                  className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 flex items-center"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Configurar Plantillas
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {payrollConfigs.map(config => (
                  <motion.div
                    key={config.id}
                    whileHover={{ scale: 1.03 }}
                    className="bg-slate-700/50 rounded-xl p-4 border border-slate-600 cursor-pointer hover:border-slate-500"
                    onClick={() => handleApplyConfig(config)}
                  >
                    <h5 className="font-medium text-white mb-2">{config.name}</h5>
                    <p className="text-slate-400 text-sm">{config.employees.length} empleados</p>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">Empleado</th>
                    <th className="text-right py-3 px-4 text-slate-300 font-medium">Salario Base</th>
                    <th className="text-right py-3 px-4 text-slate-300 font-medium">Horas</th>
                    <th className="text-right py-3 px-4 text-slate-300 font-medium">Tarifa Hora</th>
                    <th className="text-right py-3 px-4 text-slate-300 font-medium">Bonificaciones</th>
                    <th className="text-right py-3 px-4 text-slate-300 font-medium">Deducciones</th>
                    <th className="text-right py-3 px-4 text-slate-300 font-medium">Bruto</th>
                    <th className="text-right py-3 px-4 text-slate-300 font-medium">Neto</th>
                  </tr>
                </thead>
                <tbody>
                  {payrollData.employees.map((employee) => {
                    const { gross, net } = calculatePayrollValues(employee);
                    return (
                      <tr key={employee.id} className="border-b border-slate-700/50">
                        <td className="py-3 px-4 text-slate-300">{employee.name}</td>
                        <td className="py-3 px-4 text-right text-white">${employee.baseSalary.toFixed(2)}</td>
                        <td className="py-3 px-4 text-right text-white">{employee.hours}</td>
                        <td className="py-3 px-4 text-right text-white">${employee.hourlyRate.toFixed(2)}</td>
                        <td className="py-3 px-4 text-right text-white">${employee.bonuses.toFixed(2)}</td>
                        <td className="py-3 px-4 text-right text-white">${employee.deductions.toFixed(2)}</td>
                        <td className="py-3 px-4 text-right text-white font-medium">${gross.toFixed(2)}</td>
                        <td className="py-3 px-4 text-right text-white font-bold">${net.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            <div className="flex justify-between items-center mt-6">
              <div className="text-white">
                <p className="text-lg font-bold">
                  Total Nómina: $
                  {payrollData.employees.reduce((sum, emp) => {
                    const { net } = calculatePayrollValues(emp);
                    return sum + net;
                  }, 0).toFixed(2)}
                </p>
              </div>
              <div className="flex space-x-3">
                <button 
                  onClick={() => setShowPayrollModal(false)}
                  className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleGeneratePayroll}
                  className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg font-medium hover:from-yellow-600 hover:to-yellow-700 flex items-center"
                >
                  <DownloadIcon className="w-4 h-4 mr-2" />
                  {t('billing.payroll.generate_pdf')}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // Render payroll config modal
  const renderPayrollConfigModal = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={() => setShowPayrollConfig(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-slate-800 rounded-2xl border border-slate-700 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Configuración de Plantillas de Nómina</h3>
              <button 
                onClick={() => setShowPayrollConfig(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            
            <div className="mb-6">
              <h4 className="text-lg font-medium text-white mb-4">Crear Nueva Plantilla</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-slate-300 text-sm mb-2">Nombre de la Plantilla</label>
                  <input
                    type="text"
                    value={newConfig.name}
                    onChange={(e) => setNewConfig({...newConfig, name: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    placeholder="Ej: Plantilla Técnica"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={addEmployeeToConfig}
                    className="w-full px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 flex items-center justify-center"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Añadir Empleado
                  </button>
                </div>
              </div>
              
              {newConfig.employees.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full mb-4">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">Empleado</th>
                        <th className="text-right py-3 px-4 text-slate-300 font-medium">Salario Base</th>
                        <th className="text-right py-3 px-4 text-slate-300 font-medium">Horas</th>
                        <th className="text-right py-3 px-4 text-slate-300 font-medium">Tarifa Hora</th>
                        <th className="text-right py-3 px-4 text-slate-300 font-medium">Bonificaciones</th>
                        <th className="text-right py-3 px-4 text-slate-300 font-medium">Deducciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {newConfig.employees.map((employee, index) => (
                        <tr key={index} className="border-b border-slate-700/50">
                          <td className="py-3 px-4">
                            <input
                              type="text"
                              value={employee.name}
                              onChange={(e) => updateEmployeeInConfig(index, 'name', e.target.value)}
                              className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white"
                              placeholder="Nombre"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              value={employee.baseSalary}
                              onChange={(e) => updateEmployeeInConfig(index, 'baseSalary', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white text-right"
                              placeholder="0.00"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              value={employee.hours}
                              onChange={(e) => updateEmployeeInConfig(index, 'hours', parseInt(e.target.value) || 0)}
                              className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white text-right"
                              placeholder="0"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              value={employee.hourlyRate}
                              onChange={(e) => updateEmployeeInConfig(index, 'hourlyRate', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white text-right"
                              placeholder="0.00"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              value={employee.bonuses}
                              onChange={(e) => updateEmployeeInConfig(index, 'bonuses', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white text-right"
                              placeholder="0.00"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              value={employee.deductions}
                              onChange={(e) => updateEmployeeInConfig(index, 'deductions', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 bg-slate-700 border border-slate-600 rounded text-white text-right"
                              placeholder="0.00"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              
              <div className="flex justify-end">
                <button 
                  onClick={handleSaveConfig}
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Plantilla
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-medium text-white mb-4">Plantillas Existentes</h4>
              <div className="space-y-3">
                {payrollConfigs.map(config => (
                  <div key={config.id} className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
                    <div className="flex justify-between items-center">
                      <div>
                        <h5 className="font-medium text-white">{config.name}</h5>
                        <p className="text-slate-400 text-sm">{config.employees.length} empleados</p>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleApplyConfig(config)}
                          className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30"
                        >
                          Aplicar
                        </button>
                        <button 
                          className="px-3 py-1 bg-slate-600 text-slate-300 rounded-lg hover:bg-slate-500"
                        >
                          {t('billing.table.action.delete')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* Header actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-4">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setViewMode('table')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
              viewMode === 'table' ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{t('billing.actions.table')}</span>
          </button>
          <button
            onClick={() => setViewMode('analytics')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
              viewMode === 'analytics' ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{t('billing.actions.analytics')}</span>
          </button>
          <motion.button
            onClick={() => setShowAddForm(!showAddForm)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>{t('billing.actions.new_invoice')}</span>
          </motion.button>
          <motion.button
            onClick={() => setShowPayrollModal(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{t('billing.actions.generate_payroll')}</span>
          </motion.button>
        </div>
      </div>

      {/* Filters and search */}
      <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
                placeholder={t('search.billing')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="flex gap-3">
          <select
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
            className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
          >
                <option value="all">{t('billing.filters.all_statuses')}</option>
                <option value="pendiente">{t('billing.filters.pending')}</option>
            <option value="pagado">Pagadas</option>
            <option value="vencido">Vencidas</option>
            <option value="anulado">Anuladas</option>
          </select>
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-300 flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
              <span>{t('billing.filters.label')}</span>
          </button>
        </div>
      </div>

      {/* Add invoice form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50"
        >
          <h4 className="text-lg font-medium text-white mb-4">Agregar Nueva Factura</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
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
            <div>
              <label className="block text-slate-300 text-sm mb-2">Proyecto</label>
              <input
                type="text"
                value={newInvoice.project}
                onChange={(e) => setNewInvoice({...newInvoice, project: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="Nombre del proyecto"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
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
              <label className="block text-slate-300 text-sm mb-2">Fecha Vencimiento</label>
              <input
                type="date"
                value={newInvoice.dueDate}
                onChange={(e) => setNewInvoice({...newInvoice, dueDate: e.target.value})}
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
            <div>
              <label className="block text-slate-300 text-sm mb-2">Impuesto (%)</label>
              <input
                type="number"
                value={newInvoice.tax}
                onChange={(e) => setNewInvoice({...newInvoice, tax: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="0.00"
                step="0.1"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">{t('billing.new.category_label')}</label>
              <select
                value={newInvoice.category}
                onChange={(e) => setNewInvoice({...newInvoice, category: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                <option value="automatizacion">{t('billing.category.automatizacion')}</option>
                <option value="consultoria">{t('billing.category.consultoria')}</option>
                <option value="mantenimiento">{t('billing.category.mantenimiento')}</option>
                <option value="instalacion">{t('billing.category.instalacion')}</option>
                <option value="otros">{t('billing.category.otros')}</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">{t('billing.new.status_label')}</label>
              <select
                value={newInvoice.status}
                onChange={(e) => setNewInvoice({...newInvoice, status: e.target.value})}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                <option value="pendiente">{t('billing.status.pendiente')}</option>
                <option value="pagado">{t('billing.status.pagado')}</option>
                <option value="vencido">{t('billing.status.vencido')}</option>
                <option value="anulado">{t('billing.status.anulado')}</option>
              </select>
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-slate-300 text-sm mb-2">{t('billing.new.description_label')}</label>
            <textarea
              value={newInvoice.description}
              onChange={(e) => setNewInvoice({...newInvoice, description: e.target.value})}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              rows="2"
              placeholder={t('billing.new.description_placeholder')}
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-slate-300 text-sm mb-2">{t('billing.new.notes_label')}</label>
            <textarea
              value={newInvoice.notes}
              onChange={(e) => setNewInvoice({...newInvoice, notes: e.target.value})}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              rows="2"
              placeholder={t('billing.new.notes_placeholder')}
            />
          </div>
          
          <div className="flex space-x-2">
            <motion.button
              onClick={handleAddInvoice}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg font-medium"
            >
              {t('billing.new.add')}
            </motion.button>
            <motion.button
              onClick={() => {
                setShowAddForm(false);
                resetNewInvoice();
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-2 rounded-lg font-medium"
            >
              {t('billing.new.cancel')}
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Metrics cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('billing.metrics.total_invoices')}</p>
              <p className="text-2xl font-bold text-white">{totalInvoices}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-slate-400 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>{t('billing.metrics.total_invoices.note')}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('billing.metrics.total_revenue')}</p>
              <p className="text-2xl font-bold text-white">${totalAmount.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-green-400 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>{t('billing.metrics.total_revenue.note')}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('billing.metrics.pending')}</p>
              <p className="text-2xl font-bold text-white">${pendingAmount.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-yellow-400 text-sm">
              <AlertTriangle className="w-4 h-4 mr-1" />
              <span>{billing.filter(inv => inv.status === 'pendiente').length} {t('billing.selected.count_suffix')}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">{t('billing.metrics.paid_invoices')}</p>
              <p className="text-2xl font-bold text-white">{paidPercentage}%</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-green-400 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>{billing.filter(inv => inv.status === 'pagado').length} {t('billing.selected.count_suffix')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk actions */}
      {selectedInvoices.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 flex items-center justify-between"
        >
          <div className="flex items-center space-x-4">
            <span className="text-slate-300">{selectedInvoices.length} {t('billing.selected.selected_suffix')}</span>
            <div className="flex space-x-2">
              <button 
                onClick={() => handleBulkStatusChange('pagado')}
                className="px-3 py-1 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30"
              >
                {t('billing.bulk.mark_paid_plural')}
              </button>
              <button 
                onClick={() => handleBulkStatusChange('pendiente')}
                className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg text-sm hover:bg-yellow-500/30"
              >
                {t('billing.bulk.mark_pending_plural')}
              </button>
              <button 
                onClick={() => setSelectedInvoices([])}
                className="px-3 py-1 bg-slate-600 text-slate-300 rounded-lg text-sm hover:bg-slate-700"
              >
                Deseleccionar
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Render based on view mode */}
      {viewMode === 'analytics' ? renderAnalytics() : renderTable()}

      {/* Invoice details modal */}
      {showInvoiceDetails && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowInvoiceDetails(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Detalles de Factura</h3>
                <button 
                  onClick={() => setShowInvoiceDetails(null)}
                  className="text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm">Número de Factura</p>
                    <p className="text-white font-medium">{showInvoiceDetails.number}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Estado</p>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(showInvoiceDetails.status)}
                      <span className={`px-2 py-1 rounded-full text-xs capitalize ${getStatusColor(showInvoiceDetails.status)}`}>
                        {showInvoiceDetails.status === 'vencido' ? 'Vencida' : showInvoiceDetails.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm">Cliente</p>
                    <p className="text-white font-medium">{showInvoiceDetails.client}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Proyecto</p>
                    <p className="text-white font-medium">{showInvoiceDetails.project || 'N/A'}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm">Fecha de Emisión</p>
                    <p className="text-white font-medium">{formatDate(showInvoiceDetails.date)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Fecha de Vencimiento</p>
                    <p className="text-white font-medium">{formatDate(showInvoiceDetails.dueDate)}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm">Monto Base</p>
                    <p className="text-white font-medium">${showInvoiceDetails.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Impuesto ({showInvoiceDetails.tax}%)</p>
                    <p className="text-white font-medium">${calculateTax(showInvoiceDetails.amount, showInvoiceDetails.tax)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Total</p>
                    <p className="text-white font-bold">${calculateTotalWithTax(showInvoiceDetails.amount, showInvoiceDetails.tax)}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-slate-400 text-sm">Categoría</p>
                  <p className="text-white font-medium capitalize">{showInvoiceDetails.category}</p>
                </div>
                
                <div>
                  <p className="text-slate-400 text-sm">Descripción</p>
                  <p className="text-white">{showInvoiceDetails.description || 'N/A'}</p>
                </div>
                
                <div>
                  <p className="text-slate-400 text-sm">Notas</p>
                  <p className="text-white">{showInvoiceDetails.notes || 'N/A'}</p>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-8">
                <button 
                  onClick={() => downloadPDF(showInvoiceDetails)}
                  className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 flex items-center"
                >
                  <Download className="w-4 h-4 inline mr-2" />
                  Descargar PDF
                </button>
                <button 
                  onClick={() => {
                    handleEdit(showInvoiceDetails);
                    setShowInvoiceDetails(null);
                  }}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center"
                >
                  <Edit className="w-4 h-4 inline mr-2" />
                  {t('billing.edit.title')}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Edit Invoice Modal */}
      {editingInvoice && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setEditingInvoice(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">{t('billing.edit.title')}</h3>
                <button 
                  onClick={() => setEditingInvoice(null)}
                  className="text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Número de Factura</label>
                    <input
                      type="text"
                      value={editingInvoice.number}
                      onChange={(e) => setEditingInvoice({...editingInvoice, number: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Cliente</label>
                    <input
                      type="text"
                      value={editingInvoice.client}
                      onChange={(e) => setEditingInvoice({...editingInvoice, client: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Fecha</label>
                    <input
                      type="date"
                      value={editingInvoice.date}
                      onChange={(e) => setEditingInvoice({...editingInvoice, date: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Fecha Vencimiento</label>
                    <input
                      type="date"
                      value={editingInvoice.dueDate}
                      onChange={(e) => setEditingInvoice({...editingInvoice, dueDate: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Monto</label>
                    <input
                      type="number"
                      value={editingInvoice.amount}
                      onChange={(e) => setEditingInvoice({...editingInvoice, amount: parseFloat(e.target.value)})}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Impuesto (%)</label>
                    <input
                      type="number"
                      value={editingInvoice.tax}
                      onChange={(e) => setEditingInvoice({...editingInvoice, tax: parseFloat(e.target.value)})}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Categoría</label>
                    <select
                      value={editingInvoice.category}
                      onChange={(e) => setEditingInvoice({...editingInvoice, category: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    >
                      <option value="automatizacion">{t('billing.category.automatizacion')}</option>
                      <option value="consultoria">{t('billing.category.consultoria')}</option>
                      <option value="mantenimiento">{t('billing.category.mantenimiento')}</option>
                      <option value="instalacion">{t('billing.category.instalacion')}</option>
                      <option value="otros">{t('billing.category.otros')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm mb-2">Estado</label>
                    <select
                      value={editingInvoice.status}
                      onChange={(e) => setEditingInvoice({...editingInvoice, status: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="pagado">Pagado</option>
                      <option value="vencido">Vencido</option>
                      <option value="anulado">Anulado</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-slate-300 text-sm mb-2">Descripción</label>
                  <textarea
                    value={editingInvoice.description}
                    onChange={(e) => setEditingInvoice({...editingInvoice, description: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    rows="2"
                  />
                </div>
                
                <div>
                  <label className="block text-slate-300 text-sm mb-2">Notas</label>
                  <textarea
                    value={editingInvoice.notes}
                    onChange={(e) => setEditingInvoice({...editingInvoice, notes: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                    rows="2"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-8">
                <button 
                  onClick={() => setEditingInvoice(null)}
                  className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveEdit}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Payroll Modal */}
      {showPayrollModal && renderPayrollModal()}
      
      {/* Payroll Config Modal */}
      {showPayrollConfig && renderPayrollConfigModal()}
    </motion.div>
  );
};

export default Billing;

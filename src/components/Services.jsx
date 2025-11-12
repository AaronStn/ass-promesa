import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, 
  Users, 
  FileText, 
  Shield, 
  BarChart3, 
  Settings,
  Zap,
  Clock,
  TrendingUp
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Automatización de Clínicas',
      description: 'Sistemas completos para la gestión de citas, historiales médicos, facturación y control de inventario.',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      features: [
        'Gestión de turnos y citas',
        'Historiales médicos digitales',
        'Facturación electrónica',
        'Control de inventario'
      ]
    },
    {
      title: 'Gestión Inteligente de Pymes',
      description: 'Soluciones integrales para la administración de recursos humanos, finanzas y operaciones.',
      icon: BarChart3,
      color: 'from-purple-500 to-pink-500',
      features: [
        'ERP personalizado',
        'Gestión de empleados',
        'Contabilidad automática',
        'Reportes inteligentes'
      ]
    },
    {
      title: 'Integración de Sistemas',
      description: 'Conectamos tus sistemas existentes para crear una plataforma unificada y eficiente.',
      icon: Settings,
      color: 'from-green-500 to-blue-500',
      features: [
        'APIs personalizadas',
        'Sincronización en tiempo real',
        'Migración de datos',
        'Soporte técnico'
      ]
    },
    {
      title: 'Automatización de Procesos',
      description: 'Workflow automatizados para optimizar tareas repetitivas y mejorar la productividad.',
      icon: Zap,
      color: 'from-orange-500 to-red-500',
      features: [
        'Flujos de trabajo',
        'Notificaciones automáticas',
        'Aprobaciones digitales',
        'Integración con emails'
      ]
    },
    {
      title: 'Seguridad y Backup',
      description: 'Protección integral de tus datos con sistemas de backup y seguridad avanzada.',
      icon: Shield,
      color: 'from-red-500 to-purple-500',
      features: [
        'Backup automático',
        'Encriptación de datos',
        'Monitoreo 24/7',
        'Recuperación de emergencia'
      ]
    },
    {
      title: 'Análisis de Datos',
      description: 'Herramientas de business intelligence para tomar decisiones informadas.',
      icon: TrendingUp,
      color: 'from-indigo-500 to-purple-500',
      features: [
        'Dashboards personalizados',
        'Análisis predictivo',
        'Reportes automatizados',
        'Visualización de datos'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-charcoal-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Nuestros Servicios
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Soluciones tecnológicas avanzadas diseñadas específicamente para clínicas y pymes, 
            con el objetivo de automatizar procesos, mejorar la eficiencia y potenciar tu crecimiento.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-gradient-overlay rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm h-full">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-slate-400 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-navy-800 to-slate-700 hover:from-navy-700 hover:to-slate-600 text-white py-3 rounded-xl font-semibold transition-all duration-300"
                >
                  Conocer más
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 grid md:grid-cols-4 gap-8"
        >
          {[
            { icon: Clock, title: 'Ahorro de Tiempo', desc: 'Automatización de tareas repetitivas' },
            { icon: TrendingUp, title: 'Crecimiento', desc: 'Mejora la productividad y eficiencia' },
            { icon: Shield, title: 'Seguridad', desc: 'Protección de datos y privacidad' },
            { icon: Zap, title: 'Innovación', desc: 'Tecnología de vanguardia' }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-slate-800/30 rounded-xl border border-slate-700/50 backdrop-blur-sm"
            >
              <benefit.icon className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-white mb-2">{benefit.title}</h4>
              <p className="text-slate-400 text-sm">{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
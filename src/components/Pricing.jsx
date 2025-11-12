import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown, Users, Database, Shield, Settings } from 'lucide-react';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Básico',
      price: billingCycle === 'monthly' ? '€99' : '€990',
      period: billingCycle === 'monthly' ? '/mes' : '/año',
      description: 'Perfecto para pequeñas clínicas y pymes',
      icon: Users,
      features: [
        'Gestión de hasta 100 pacientes/clientes',
        'Automatización de citas básicas',
        'Reportes mensuales',
        'Soporte por email',
        'Actualizaciones mensuales',
        'Backup diario'
      ],
      popular: false
    },
    {
      name: 'Profesional',
      price: billingCycle === 'monthly' ? '€299' : '€2,990',
      period: billingCycle === 'monthly' ? '/mes' : '/año',
      description: 'Ideal para clínicas medianas y pymes en crecimiento',
      icon: Database,
      features: [
        'Gestión ilimitada de pacientes/clientes',
        'Automatización avanzada de procesos',
        'Reportes personalizados',
        'Soporte 24/7',
        'Integración con sistemas externos',
        'Backup en tiempo real',
        'API personalizada',
        'Dashboard personalizado'
      ],
      popular: true
    },
    {
      name: 'Premium',
      price: billingCycle === 'monthly' ? '€599' : '€5,990',
      period: billingCycle === 'monthly' ? '/mes' : '/año',
      description: 'Para grandes clínicas y pymes con necesidades complejas',
      icon: Crown,
      features: [
        'Todo del plan Profesional',
        'Integración con múltiples sistemas',
        'Automatización de flujos de trabajo',
        'Análisis de datos avanzado',
        'Soporte dedicado',
        'Desarrollo personalizado',
        'Capacitación especializada',
        'Consultoría estratégica',
        'API ilimitada',
        'Sincronización en tiempo real'
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-charcoal-900/50">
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
              Planes y Precios
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Elige el plan que mejor se adapte a las necesidades de tu clínica o pyme
          </p>

          <div className="inline-flex items-center bg-slate-800 rounded-full p-1 mb-8">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Mensual
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Anual
              <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                ¡2 meses gratis!
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative ${
                plan.popular ? 'scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Más Popular</span>
                  </div>
                </div>
              )}
              
              <div className={`bg-gradient-overlay rounded-2xl p-8 border ${
                plan.popular 
                  ? 'border-blue-500/50 shadow-2xl shadow-blue-500/20' 
                  : 'border-slate-700/50'
              } backdrop-blur-sm h-full`}>
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${
                  plan.popular ? 'from-yellow-500 to-orange-500' : 'from-blue-500 to-purple-500'
                } rounded-2xl mb-6`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-600'
                  }`}
                >
                  Empezar ahora
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 grid md:grid-cols-3 gap-8"
        >
          {[
            { 
              icon: Shield, 
              title: '90 Días de Garantía', 
              desc: 'Satisfecho o te devolvemos tu dinero' 
            },
            { 
              icon: Settings, 
              title: 'Implementación Rápida', 
              desc: 'Configuración en menos de 48 horas' 
            },
            { 
              icon: Zap, 
              title: 'Soporte 24/7', 
              desc: 'Asistencia técnica disponible las 24 horas' 
            }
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

export default Pricing;
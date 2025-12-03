import React from 'react';
import { useLocale } from '../contexts/LocaleContext';
import { motion } from 'framer-motion';
import { 
  Users, 
  Shield, 
  BarChart3, 
  Settings,
  Zap,
  Clock,
  TrendingUp
} from 'lucide-react';

const Services = () => {
  const { t } = useLocale();
  const services = [
    {
      title: t('services.items.0.title'),
      description: t('services.items.0.desc'),
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      features: [
        t('services.items.0.features.0'),
        t('services.items.0.features.1'),
        t('services.items.0.features.2'),
        t('services.items.0.features.3')
      ]
    },
    {
      title: t('services.items.1.title'),
      description: t('services.items.1.desc'),
      icon: BarChart3,
      color: 'from-purple-500 to-pink-500',
      features: [
        t('services.items.1.features.0'),
        t('services.items.1.features.1'),
        t('services.items.1.features.2'),
        t('services.items.1.features.3')
      ]
    },
    {
      title: t('services.items.2.title'),
      description: t('services.items.2.desc'),
      icon: Settings,
      color: 'from-green-500 to-blue-500',
      features: [
        t('services.items.2.features.0'),
        t('services.items.2.features.1'),
        t('services.items.2.features.2'),
        t('services.items.2.features.3')
      ]
    },
    {
      title: t('services.items.3.title'),
      description: t('services.items.3.desc'),
      icon: Zap,
      color: 'from-orange-500 to-red-500',
      features: [
        t('services.items.3.features.0'),
        t('services.items.3.features.1'),
        t('services.items.3.features.2'),
        t('services.items.3.features.3')
      ]
    },
    {
      title: t('services.items.4.title'),
      description: t('services.items.4.desc'),
      icon: Shield,
      color: 'from-red-500 to-purple-500',
      features: [
        t('services.items.4.features.0'),
        t('services.items.4.features.1'),
        t('services.items.4.features.2'),
        t('services.items.4.features.3')
      ]
    },
    {
      title: t('services.items.5.title'),
      description: t('services.items.5.desc'),
      icon: TrendingUp,
      color: 'from-indigo-500 to-purple-500',
      features: [
        t('services.items.5.features.0'),
        t('services.items.5.features.1'),
        t('services.items.5.features.2'),
        t('services.items.5.features.3')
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
              {t('services.header.title')}
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {t('services.header.desc')}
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
                  {t('services.cta')}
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
            { icon: Clock, title: t('services.benefits.0.title'), desc: t('services.benefits.0.desc') },
            { icon: TrendingUp, title: t('services.benefits.1.title'), desc: t('services.benefits.1.desc') },
            { icon: Shield, title: t('services.benefits.2.title'), desc: t('services.benefits.2.desc') },
            { icon: Zap, title: t('services.benefits.3.title'), desc: t('services.benefits.3.desc') }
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

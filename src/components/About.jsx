import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award, Users, Globe } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '8+', label: 'Años de Experiencia', icon: Globe },
    { number: '500+', label: 'Clientes Atendidos', icon: Users },
    { number: '99.9%', label: 'Satisfacción', icon: Award },
    { number: '24/7', label: 'Soporte', icon: Target },
  ];

  const missionVision = [
    {
      title: 'Nuestra Misión',
      description: 'Transformar la operación de clínicas y pymes a través de soluciones tecnológicas innovadoras que optimizan procesos, reducen costos y mejoran la experiencia del cliente.',
      icon: Target,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Nuestra Visión',
      description: 'Ser el referente en automatización de procesos para clínicas y pymes en América Latina, liderando la transformación digital con soluciones personalizadas y de alta calidad.',
      icon: Globe,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section id="about" className="py-20 bg-charcoal-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-slate-800/30 rounded-xl border border-slate-700/50 backdrop-blur-sm"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${stat.color} rounded-full mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {missionVision.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="p-8 bg-gradient-overlay rounded-2xl border border-slate-700/50 backdrop-blur-sm"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl mb-6`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-slate-300 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Nuestra Historia
            </span>
          </h2>
          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Fundada en 2017, ASS Promesa nació con la visión de revolucionar la forma en que las clínicas y pymes 
            gestionan sus operaciones. Con años de experiencia en desarrollo de software y consultoría tecnológica, 
            hemos ayudado a cientos de empresas a automatizar sus procesos y alcanzar nuevos niveles de eficiencia.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">1</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Análisis</h4>
              <p className="text-slate-400">Entendemos tus necesidades y desafíos específicos</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">2</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Diseño</h4>
              <p className="text-slate-400">Creamos soluciones personalizadas para tu negocio</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">3</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Implementación</h4>
              <p className="text-slate-400">Implementamos y mantenemos tu solución</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
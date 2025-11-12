import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, StarHalf } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'María González',
      position: 'Directora Clínica SaludPlus',
      company: 'Clínica SaludPlus',
      rating: 5,
      text: 'La automatización implementada por ASS Promesa ha revolucionado nuestra operación. Ahora gestionamos 300% más citas con el mismo personal.',
      avatar: 'MG'
    },
    {
      name: 'Carlos Rodríguez',
      position: 'CEO TechSolutions',
      company: 'TechSolutions S.A.',
      rating: 5,
      text: 'Excelente servicio y soporte técnico. La integración con nuestros sistemas existentes fue perfecta y sin interrupciones.',
      avatar: 'CR'
    },
    {
      name: 'Ana Martínez',
      position: 'Gerente Administrativo',
      company: 'Laboratorio MedLab',
      rating: 5,
      text: 'La plataforma de gestión de inventario ha reducido nuestros costos en un 40% y eliminado errores humanos en el proceso.',
      avatar: 'AM'
    },
    {
      name: 'Jorge López',
      position: 'Propietario',
      company: 'Farmacia SaludVida',
      rating: 5,
      text: 'Inversión que se pagó sola en 3 meses. La automatización de facturación y control de stock ha sido fundamental para nuestro crecimiento.',
      avatar: 'JL'
    }
  ];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />);
      } else if (i === Math.floor(rating) + 1 && rating % 1 !== 0) {
        stars.push(<StarHalf key={i} className="w-5 h-5 text-yellow-400 fill-current" />);
      } else {
        stars.push(<Star key={i} className="w-5 h-5 text-slate-600" />);
      }
    }
    return stars;
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-navy-900 to-charcoal-900">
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
              Lo que dicen nuestros clientes
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Descubre cómo ASS Promesa ha transformado la operación de empresas líderes en el sector salud y pymes.
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-8">
            {testimonials.slice(currentTestimonial, currentTestimonial + 2).map((testimonial, index) => (
              <motion.div
                key={`${currentTestimonial}-${index}`}
                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-overlay rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm"
              >
                <div className="flex items-center mb-4">
                  <Quote className="w-6 h-6 text-blue-400 mr-2" />
                  <div className="flex space-x-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                
                <p className="text-slate-300 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-slate-400 text-sm">{testimonial.position}</div>
                    <div className="text-slate-500 text-xs">{testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
            >
              <span className="text-white">‹</span>
            </motion.button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-blue-400' : 'bg-slate-600'
                  }`}
                />
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
            >
              <span className="text-white">›</span>
            </motion.button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: '99.9%', label: 'Satisfacción Cliente' },
              { number: '500+', label: 'Empresas Automatizadas' },
              { number: '24/7', label: 'Soporte Técnico' },
              { number: '8+', label: 'Años de Experiencia' }
            ].map((stat, index) => (
              <div key={index} className="p-6 bg-slate-800/30 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                <div className="text-2xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
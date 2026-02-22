import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Handshake, Briefcase, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const iconMap = {
  Brain: Brain,
  Handshake: Handshake,
  Briefcase: Briefcase,
  Sparkles: Sparkles,
};

const ServiceCard = ({ service, index, isInView }) => {
  const IconComponent = iconMap[service.icon] || Sparkles;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`glass rounded-2xl p-8 card-hover group ${
        index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
      data-testid={`service-card-${index}`}
    >
      {/* Icon */}
      <div 
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${service.color}20` }}
      >
        <IconComponent 
          className="w-7 h-7 transition-colors duration-300" 
          style={{ color: service.color }}
        />
      </div>

      {/* Content */}
      <div>
        <span className="text-xs font-mono tracking-wider text-gray-500 uppercase block mb-2">
          {service.subtitle}
        </span>
        <h3 
          className="font-heading text-xl lg:text-2xl font-bold text-white mb-4 group-hover:text-brand-energy-orange transition-colors"
          data-testid={`service-title-${index}`}
        >
          {service.title}
        </h3>
        <p className="text-gray-400 mb-6 leading-relaxed">
          {service.description}
        </p>

        {/* Features (only on featured card) */}
        {index === 0 && service.features && (
          <ul className="space-y-2 mb-6">
            {service.features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-energy-orange" />
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* CTA */}
        <Button 
          asChild
          variant="ghost" 
          className="text-brand-transmuter-violet hover:text-white p-0 h-auto font-medium group/btn"
        >
          <a href={service.cta_link}>
            {service.cta_text}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </a>
        </Button>
      </div>
    </motion.div>
  );
};

const ServicesSection = ({ services }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const defaultServices = [
    {
      id: '1',
      title: 'Certificación Neurocoaching',
      subtitle: 'Mentor Program',
      description: 'Te acompañamos en un viaje de crecimiento profundo. Nuestra certificación te guía paso a paso para que desarrolles tu máximo potencial.',
      icon: 'Brain',
      color: '#6A4C93',
      features: ['Desarrollo de potencial', 'Transformación personal', 'Impacto en otros', 'Ingresos recurrentes'],
      cta_text: 'Saber más',
      cta_link: '#contacto'
    },
    {
      id: '2',
      title: 'Mentor & Partner Program',
      subtitle: 'Para Coaches',
      description: '¿Ya eres Coach? Transforma tu experiencia en ingresos recurrentes y expande tu alcance como mentor.',
      icon: 'Handshake',
      color: '#1A2B48',
      cta_text: 'Explorar',
      cta_link: '#contacto'
    },
    {
      id: '3',
      title: 'iProfesional',
      subtitle: 'Directorio SBS',
      description: 'Tu espacio, tu marca, tu impacto. Conecta, posiciona y potencia tu marca profesional.',
      icon: 'Briefcase',
      color: '#FF8C42',
      cta_text: 'Conocer más',
      cta_link: '#contacto'
    },
    {
      id: '4',
      title: 'InverSer Experience',
      subtitle: 'Tu Ecosistema',
      description: 'Lleva tu práctica de Coaching o Mentoring al siguiente nivel con tu propio ecosistema digital.',
      icon: 'Sparkles',
      color: '#43AA8B',
      cta_text: 'Descubrir',
      cta_link: '#contacto'
    }
  ];

  const serviceList = services?.length > 0 ? services : defaultServices;

  return (
    <section 
      id="servicios" 
      ref={ref}
      className="relative py-24 lg:py-32"
      data-testid="services-section"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 neural-bg opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono tracking-widest text-brand-transmuter-violet uppercase mb-4 block">
            — Qué hay para ti en Inverser SBS
          </span>
          <h2 
            className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6"
            data-testid="services-title"
          >
            Servicios & Programas
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Integro competencias, habilidades y experiencia para darte asesoría técnica y estratégica empresarial.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {serviceList.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Inverser Partnership Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 glass rounded-full px-6 py-3">
            <span className="text-xs font-mono tracking-wider text-gray-400">
              En alianza con
            </span>
            <span className="font-heading text-lg font-bold text-brand-energy-orange">
              INVERSER SBS, LLC (USA)
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

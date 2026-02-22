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

const ServiceCard = ({ service, index, isInView, styles }) => {
  const IconComponent = iconMap[service.icon] || Sparkles;
  const cardBg = styles?.card_bg_color || 'rgba(255,255,255,0.08)';
  const cardBorder = styles?.card_border_color || 'rgba(255,255,255,0.15)';
  const textColor = styles?.text_color || '#FFFFFF';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`rounded-2xl p-8 card-hover group backdrop-blur-xl ${
        index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
      style={{ 
        backgroundColor: cardBg,
        border: `1px solid ${cardBorder}`
      }}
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
        <span 
          className="text-xs tracking-wider uppercase block mb-2"
          style={{ color: `${textColor}66` }}
        >
          {service.subtitle}
        </span>
        <h3 
          className="text-xl lg:text-2xl font-bold mb-4 transition-colors group-hover:text-[#FF8C42]"
          style={{ color: textColor }}
          data-testid={`service-title-${index}`}
        >
          {service.title}
        </h3>
        <p 
          className="mb-6 leading-relaxed"
          style={{ color: `${textColor}99` }}
        >
          {service.description}
        </p>

        {/* Features (only on featured card) */}
        {index === 0 && service.features && (
          <ul className="space-y-2 mb-6">
            {service.features.map((feature, idx) => (
              <li 
                key={idx} 
                className="flex items-center gap-2 text-sm"
                style={{ color: `${textColor}CC` }}
              >
                <span 
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: '#FF8C42' }}
                />
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* CTA */}
        <Button 
          asChild
          variant="ghost" 
          className="p-0 h-auto font-medium group/btn hover:bg-transparent"
          style={{ color: styles?.accent_color || '#6A4C93' }}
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

const ServicesSection = ({ services, styles }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Estilos dinámicos
  const bgColor = styles?.bg_color || '#0F1419';
  const textColor = styles?.text_color || '#FFFFFF';
  const accentColor = styles?.accent_color || '#6A4C93';
  const fontTitle = styles?.font_title || 'Playfair Display';
  const fontBody = styles?.font_body || 'Manrope';

  const defaultServices = [
    {
      id: '1',
      title: 'Certificación Neurocoaching',
      subtitle: 'Mentor Program',
      description: 'Te acompañamos en un viaje de crecimiento profundo.',
      icon: 'Brain',
      color: '#6A4C93',
      features: ['Desarrollo de potencial', 'Transformación personal'],
      cta_text: 'Saber más',
      cta_link: '#contacto'
    }
  ];

  const serviceList = services?.length > 0 ? services : defaultServices;

  return (
    <section 
      id="servicios" 
      ref={ref}
      className="relative py-24 lg:py-32"
      style={{ backgroundColor: bgColor }}
      data-testid="services-section"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span 
            className="text-xs tracking-widest uppercase mb-4 block"
            style={{ fontFamily: fontBody, color: accentColor }}
          >
            — {styles?.section_subtitle || 'Qué hay para ti en Inverser SBS'}
          </span>
          <h2 
            className="text-4xl lg:text-5xl font-bold mb-6"
            style={{ fontFamily: fontTitle, color: textColor }}
            data-testid="services-title"
          >
            {styles?.section_title || 'Servicios & Programas'}
          </h2>
          <p 
            className="max-w-2xl mx-auto text-lg"
            style={{ fontFamily: fontBody, color: `${textColor}99` }}
          >
            {styles?.section_description || 'Integro competencias, habilidades y experiencia para darte asesoría técnica y estratégica empresarial.'}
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
              styles={styles}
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
          <div 
            className="inline-flex items-center gap-4 rounded-full px-6 py-3 backdrop-blur-xl"
            style={{ 
              backgroundColor: `${textColor}08`,
              border: `1px solid ${textColor}15`
            }}
          >
            <span 
              className="text-xs tracking-wider"
              style={{ fontFamily: fontBody, color: `${textColor}99` }}
            >
              En alianza con
            </span>
            <span 
              className="text-lg font-bold"
              style={{ fontFamily: fontTitle, color: '#FF8C42' }}
            >
              INVERSER SBS, LLC (USA)
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

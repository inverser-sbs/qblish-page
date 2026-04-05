import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Handshake, Briefcase, Sparkles, Target, Rocket, Users, Award, Lightbulb, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const iconMap = {
  Brain: Brain,
  Handshake: Handshake,
  Briefcase: Briefcase,
  Sparkles: Sparkles,
  Target: Target,
  Rocket: Rocket,
  Users: Users,
  Award: Award,
  Lightbulb: Lightbulb,
  TrendingUp: TrendingUp,
};

const ServiceCard = ({ service, index, isInView, styles }) => {
  const IconComponent = iconMap[service.icon] || Sparkles;
  const cardBg = styles?.card_bg_color || 'rgba(255,255,255,0.08)';
  const cardBorder = styles?.card_border_color || 'rgba(255,255,255,0.15)';
  const textColor = styles?.text_color || '#FFFFFF';
  
  // Layout based on service configuration
  const colSpan = service.col_span || 1;
  const rowSpan = service.row_span || 1;
  const isFeatured = colSpan === 2 && rowSpan === 2;
  const isLarge = colSpan === 2 || rowSpan === 2;
  const showImage = service.show_image && service.image_url;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`rounded-2xl overflow-hidden card-hover group backdrop-blur-xl relative`}
      style={{ 
        backgroundColor: cardBg,
        border: `1px solid ${cardBorder}`,
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}`,
      }}
      data-testid={`service-card-${index}`}
    >
      {/* Background Image */}
      {showImage && (
        <div className="absolute inset-0">
          <img 
            src={service.image_url} 
            alt={service.title}
            className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className={`relative h-full flex flex-col ${isFeatured ? 'p-10' : isLarge ? 'p-8' : 'p-6'}`}>
        {/* Icon */}
        {!showImage && (
          <div 
            className={`${isFeatured ? 'w-16 h-16' : 'w-12 h-12'} rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110`}
            style={{ backgroundColor: `${service.color}20` }}
          >
            <IconComponent 
              className={`${isFeatured ? 'w-8 h-8' : 'w-6 h-6'} transition-colors duration-300`}
              style={{ color: service.color }}
            />
          </div>
        )}

        {/* Text Content */}
        <div className={`flex-1 ${showImage ? 'mt-auto' : ''}`}>
          <span 
            className="text-xs tracking-wider uppercase block mb-2"
            style={{ color: showImage ? `${textColor}99` : `${textColor}66` }}
          >
            {service.subtitle}
          </span>
          <h3 
            className={`${isFeatured ? 'text-2xl lg:text-3xl' : isLarge ? 'text-xl lg:text-2xl' : 'text-lg lg:text-xl'} font-bold mb-3 transition-colors group-hover:text-[#FF8C42]`}
            style={{ color: textColor }}
            data-testid={`service-title-${index}`}
          >
            {service.title}
          </h3>
          <p 
            className={`${isFeatured ? 'text-base' : 'text-sm'} mb-4 leading-relaxed ${isFeatured ? '' : 'line-clamp-3'}`}
            style={{ color: `${textColor}99` }}
          >
            {service.description}
          </p>

          {/* Features (show on larger cards) */}
          {isLarge && service.features && service.features.length > 0 && (
            <ul className="space-y-2 mb-4">
              {service.features.slice(0, isFeatured ? 6 : 3).map((feature, idx) => (
                <li 
                  key={idx} 
                  className="flex items-center gap-2 text-sm"
                  style={{ color: `${textColor}CC` }}
                >
                  <span 
                    className="w-1.5 h-1.5 rounded-full shrink-0"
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
            className="p-0 h-auto font-medium group/btn hover:bg-transparent mt-auto"
            style={{ color: styles?.accent_color || '#6A4C93' }}
          >
            <a href={service.cta_link}>
              {service.cta_text}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </a>
          </Button>
        </div>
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
      cta_link: '#contacto',
      layout_size: 'small',
      col_span: 1,
      row_span: 1
    }
  ];

  // Sort services by order and filter active ones
  const serviceList = services?.length > 0 
    ? services.filter(s => s.is_active !== false).sort((a, b) => (a.order || 0) - (b.order || 0))
    : defaultServices;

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

        {/* Dynamic Bento Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 auto-rows-[minmax(200px,auto)]"
          style={{ gridAutoFlow: 'dense' }}
        >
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

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutSection = ({ data }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const about = data || {};

  // Estilos dinámicos
  const bgColor = about.bg_color || '#141B22';
  const textColor = about.text_color || '#FFFFFF';
  const subtitleColor = about.subtitle_color || '#FF8C42';
  const accentColor = about.accent_color || '#6A4C93';
  const statColor = about.stat_color || '#FF8C42';
  const fontTitle = about.font_title || 'Playfair Display';
  const fontBody = about.font_body || 'Manrope';

  // Timeline button config
  const timelineButtonText = about.timeline_button_text || 'Ver mi trayectoria';
  const timelineButtonEnabled = about.timeline_button_enabled !== false;

  const stats = about.stats || [
    { value: '18+', label: 'Años de Experiencia' },
    { value: 'PNL', label: 'Certificado' },
    { value: 'INVERSER', label: 'Mentor Partner' }
  ];

  const content = about.content || 'Tu historia aquí...';

  return (
    <section 
      id="sobre-mi" 
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: bgColor }}
      data-testid="about-section"
    >
      {/* Background accent */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full -skew-x-12 transform origin-top-right opacity-10"
        style={{ backgroundColor: accentColor }}
      />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src={about.image_url || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80'}
                alt="Noel Rivera"
                className="w-full h-full object-cover"
                data-testid="about-image"
              />
              <div 
                className="absolute inset-0"
                style={{ 
                  background: `linear-gradient(to top, ${accentColor}99 0%, transparent 50%, transparent 100%)` 
                }}
              />
            </div>
            
            {/* Decorative elements */}
            <div 
              className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl -z-10"
              style={{ border: `2px solid ${accentColor}4D` }}
            />
            <div 
              className="absolute -top-6 -left-6 w-32 h-32 rounded-full blur-3xl"
              style={{ backgroundColor: `${subtitleColor}1A` }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Section label */}
            <span 
              className="text-xs tracking-widest uppercase mb-4 block"
              style={{ fontFamily: fontBody, color: accentColor }}
            >
              — Sobre Mí
            </span>
            
            {/* Title */}
            <h2 
              className="text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: fontTitle, color: textColor }}
              data-testid="about-title"
            >
              {about.section_title || 'Mi Historia'}
            </h2>
            
            {/* Subtitle */}
            <p 
              className="text-lg mb-8"
              style={{ fontFamily: fontBody, color: subtitleColor }}
            >
              {about.subtitle || 'Del Ejecutivo Corporativo al Mentor Transformador'}
            </p>
            
            {/* Content */}
            <div 
              className="space-y-4 mb-8 leading-relaxed"
              style={{ fontFamily: fontBody, color: `${textColor}CC` }}
            >
              {content.split('\n\n').map((paragraph, index) => (
                <p key={index} data-testid={`about-paragraph-${index}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Timeline Button */}
            {timelineButtonEnabled && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mb-10"
              >
                <Button 
                  asChild
                  variant="outline"
                  className="group rounded-full px-6 py-5 border-2 transition-all duration-300 hover:scale-105"
                  style={{ 
                    borderColor: accentColor, 
                    color: accentColor,
                    backgroundColor: 'transparent'
                  }}
                  data-testid="timeline-button"
                >
                  <Link to="/trayectoria">
                    {timelineButtonText}
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </motion.div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="text-center lg:text-left"
                  data-testid={`about-stat-${index}`}
                >
                  <span 
                    className="block text-2xl lg:text-3xl font-bold mb-1"
                    style={{ color: statColor }}
                  >
                    {stat.value}
                  </span>
                  <span 
                    className="text-xs tracking-wider uppercase"
                    style={{ fontFamily: fontBody, color: `${textColor}66` }}
                  >
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <blockquote 
            className="rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto backdrop-blur-xl"
            style={{ 
              backgroundColor: `${textColor}08`,
              border: `1px solid ${textColor}15`
            }}
          >
            <p 
              className="text-xl lg:text-2xl italic mb-4"
              style={{ fontFamily: fontTitle, color: textColor }}
            >
              "No es mi voz, son mis acciones las que tocarán tu alma."
            </p>
            <cite 
              className="font-medium not-italic"
              style={{ color: accentColor }}
            >
              — Noel Rivera 922
            </cite>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

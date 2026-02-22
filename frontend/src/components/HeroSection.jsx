import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = ({ data }) => {
  const hero = data || {};
  
  // Estilos dinámicos desde el backend
  const bgColor = hero.bg_color || '#0A0F14';
  const textColor = hero.text_color || '#FFFFFF';
  const accentColor = hero.accent_color || '#6A4C93';
  const badgeBgColor = hero.badge_bg_color || 'rgba(255,255,255,0.1)';
  const badgeTextColor = hero.badge_text_color || '#FF8C42';
  const fontHeadline = hero.font_headline || 'Playfair Display';
  const fontBody = hero.font_body || 'Manrope';

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: bgColor }}
      data-testid="hero-section"
    >
      {/* Background gradient overlay */}
      <div 
        className="absolute inset-0 z-10" 
        style={{ 
          background: `linear-gradient(to right, ${bgColor} 0%, ${bgColor}E6 50%, transparent 100%)` 
        }}
      />
      
      {/* Hero Image */}
      <div className="absolute right-0 top-0 w-full lg:w-3/5 h-full z-0">
        <div className="relative h-full w-full">
          <img
            src={hero.hero_image_url || 'https://images.pexels.com/photos/32145232/pexels-photo-32145232.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'}
            alt="Noel Rivera - Agile Business Coach"
            className="h-full w-full object-cover object-center hero-image-mask opacity-60 lg:opacity-80"
            data-testid="hero-image"
          />
          <div 
            className="absolute inset-0" 
            style={{ 
              background: `linear-gradient(to left, transparent 0%, ${bgColor}80 50%, ${bgColor} 100%)` 
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-0">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span 
              className="text-xs tracking-widest uppercase"
              style={{ fontFamily: fontBody, color: `${textColor}99` }}
            >
              — Estrategia & Evolución
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-2"
            style={{ fontFamily: fontHeadline, color: textColor }}
            data-testid="hero-headline"
          >
            {(hero.headline || 'NOEL RIVERA').split(' ')[0]}
          </motion.h1>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4"
            style={{ fontFamily: fontHeadline, color: accentColor }}
          >
            {(hero.headline || 'NOEL RIVERA').split(' ').slice(1).join(' ') || 'RIVERA'}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg mb-6"
            style={{ fontFamily: fontBody, color: `${textColor}99` }}
            data-testid="hero-subheadline"
          >
            {hero.subheadline || 'Agile Business Coach'}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base lg:text-lg mb-8 leading-relaxed max-w-xl"
            style={{ fontFamily: fontBody, color: `${textColor}CC` }}
            data-testid="hero-description"
          >
            {hero.description || 'Transformo el caos operativo en Evolución Sostenida.'}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button 
              asChild
              size="lg"
              className="font-semibold px-8 py-6 rounded-full transition-all duration-300 group"
              style={{ 
                backgroundColor: textColor, 
                color: bgColor,
              }}
              data-testid="hero-cta-primary"
            >
              <a href={hero.cta_primary_link || '#contacto'}>
                {hero.cta_primary_text || 'Iniciar Transformación'}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 rounded-full transition-all duration-300"
              style={{ 
                borderColor: `${textColor}33`,
                color: textColor,
              }}
              data-testid="hero-cta-secondary"
            >
              <a href={hero.cta_secondary_link || '#sobre-mi'}>
                {hero.cta_secondary_text || 'Conocer mi Historia'}
              </a>
            </Button>
          </motion.div>

          {/* Keywords */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            {(hero.keywords || ['PNL', 'AGILE', 'BI', 'NEUROCOACHING™']).map((keyword, index, arr) => (
              <span 
                key={index}
                className="text-xs tracking-wider uppercase"
                style={{ fontFamily: fontBody, color: `${textColor}66` }}
              >
                {keyword}
                {index < arr.length - 1 && <span className="ml-3" style={{ color: accentColor }}>•</span>}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Badge floating */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute top-32 right-8 lg:right-32 z-20 hidden lg:block"
      >
        <div 
          className="rounded-xl p-6 text-center backdrop-blur-xl"
          style={{ 
            backgroundColor: badgeBgColor,
            border: `1px solid ${textColor}15`
          }}
        >
          <span 
            className="text-4xl font-bold block"
            style={{ color: badgeTextColor }}
          >
            18+
          </span>
          <span 
            className="text-xs tracking-wider uppercase"
            style={{ fontFamily: fontBody, color: `${textColor}99` }}
          >
            Años de Maestría<br/>Corporativa
          </span>
        </div>
      </motion.div>

      {/* Vertical accent bar */}
      <div 
        className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-48 hidden lg:block z-20"
        style={{ backgroundColor: badgeTextColor }}
      />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <a 
          href="#sobre-mi" 
          className="flex flex-col items-center gap-2 transition-colors"
          style={{ color: `${textColor}66` }}
        >
          <span className="text-xs tracking-wider uppercase" style={{ fontFamily: fontBody }}>Scroll</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;

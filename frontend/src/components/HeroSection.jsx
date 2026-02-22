import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = ({ data }) => {
  const defaultData = {
    badge_text: '18+ Años de Maestría Corporativa',
    headline: 'NOEL RIVERA',
    subheadline: 'Agile Business Coach',
    description: 'Transformo el caos operativo en Evolución Sostenida. 18 años decodificando el éxito corporativo a través de Agilidad, Neurocoaching y Tecnología.',
    cta_primary_text: 'Iniciar Transformación',
    cta_primary_link: '#contacto',
    cta_secondary_text: 'Conocer mi Historia',
    cta_secondary_link: '#sobre-mi',
    hero_image_url: 'https://images.pexels.com/photos/32145232/pexels-photo-32145232.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    keywords: ['PNL', 'AGILE', 'BI', 'NEUROCOACHING™']
  };

  const hero = { ...defaultData, ...data };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center overflow-hidden neural-bg"
      data-testid="hero-section"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10" />
      
      {/* Hero Image */}
      <div className="absolute right-0 top-0 w-full lg:w-3/5 h-full z-0">
        <div className="relative h-full w-full">
          <img
            src={hero.hero_image_url}
            alt="Noel Rivera - Agile Business Coach"
            className="h-full w-full object-cover object-center hero-image-mask opacity-60 lg:opacity-80"
            data-testid="hero-image"
          />
          {/* Image overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/50 to-background" />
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
            <span className="text-xs font-mono tracking-widest text-gray-400 uppercase">
              — Estrategia & Evolución
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-2"
            data-testid="hero-headline"
          >
            {hero.headline.split(' ')[0]}
          </motion.h1>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-transmuter-violet mb-4"
          >
            {hero.headline.split(' ').slice(1).join(' ') || 'RIVERA'}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-gray-400 mb-6"
            data-testid="hero-subheadline"
          >
            {hero.subheadline}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base lg:text-lg text-gray-300 mb-8 leading-relaxed max-w-xl"
            data-testid="hero-description"
          >
            {hero.description}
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
              className="bg-white text-brand-carbon-black hover:bg-brand-energy-orange font-semibold px-8 py-6 rounded-full transition-all duration-300 group"
              data-testid="hero-cta-primary"
            >
              <a href={hero.cta_primary_link}>
                {hero.cta_primary_text}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10 hover:border-white/50 px-8 py-6 rounded-full transition-all duration-300"
              data-testid="hero-cta-secondary"
            >
              <a href={hero.cta_secondary_link}>
                {hero.cta_secondary_text}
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
            {hero.keywords.map((keyword, index) => (
              <span 
                key={index}
                className="text-xs font-mono tracking-wider text-gray-500 uppercase"
              >
                {keyword}
                {index < hero.keywords.length - 1 && <span className="ml-3 text-brand-transmuter-violet">•</span>}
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
        <div className="glass rounded-xl p-6 text-center">
          <span className="text-4xl font-bold text-brand-energy-orange block">18+</span>
          <span className="text-xs font-mono tracking-wider text-gray-400 uppercase">
            Años de Maestría<br/>Corporativa
          </span>
        </div>
      </motion.div>

      {/* Vertical accent bar */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-48 bg-brand-energy-orange hidden lg:block z-20" />
      <div className="absolute right-1 top-1/2 -translate-y-1/2 transform rotate-90 origin-center text-xs font-mono tracking-widest text-white/60 hidden lg:block z-20 whitespace-nowrap">
        NEUROCOACHING™
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <a href="#sobre-mi" className="flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors">
          <span className="text-xs font-mono tracking-wider uppercase">Scroll</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;

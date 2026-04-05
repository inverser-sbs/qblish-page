import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquarePlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const TestimonialCard = ({ testimonial, isActive, styles }) => {
  const cardBg = styles?.card_bg_color || 'rgba(255,255,255,0.08)';
  const cardBorder = styles?.card_border_color || 'rgba(255,255,255,0.15)';
  const textColor = styles?.text_color || '#FFFFFF';
  const starColor = styles?.star_color || '#FF8C42';
  const accentColor = styles?.accent_color || '#FF8C42';

  return (
    <div 
      className={`rounded-2xl p-6 md:p-8 transition-all duration-500 backdrop-blur-xl h-full ${
        isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-50'
      }`}
      style={{ 
        backgroundColor: cardBg,
        border: `1px solid ${cardBorder}`
      }}
      data-testid={`testimonial-card-${testimonial.id}`}
    >
      {/* Quote Icon */}
      <Quote className="w-8 h-8 md:w-10 md:h-10 mb-4" style={{ color: `${accentColor}4D` }} />
      
      {/* Content */}
      <p 
        className="text-base md:text-lg leading-relaxed mb-6 italic"
        style={{ color: `${textColor}CC` }}
      >
        "{testimonial.content}"
      </p>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < testimonial.rating ? 'fill-current' : ''}`}
            style={{ color: i < testimonial.rating ? starColor : `${textColor}33` }}
          />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-4">
        {testimonial.avatar_url ? (
          <img 
            src={testimonial.avatar_url} 
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${accentColor}33` }}
          >
            <span className="font-bold text-lg" style={{ color: accentColor }}>
              {testimonial.name.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <p className="font-semibold" style={{ color: textColor }}>{testimonial.name}</p>
          <p className="text-sm" style={{ color: `${textColor}66` }}>
            {testimonial.role}{testimonial.company && `, ${testimonial.company}`}
          </p>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = ({ testimonials, styles }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const carouselRef = useRef(null);

  // Estilos dinámicos
  const bgColor = styles?.bg_color || '#1A2B48';
  const textColor = styles?.text_color || '#FFFFFF';
  const accentColor = styles?.accent_color || '#FF8C42';
  const fontTitle = styles?.font_title || 'Playfair Display';
  const fontBody = styles?.font_body || 'Manrope';

  const defaultTestimonials = [
    {
      id: '1',
      name: 'María González',
      role: 'CEO',
      company: 'TechStart Solutions',
      content: 'El acompañamiento de Noel transformó completamente mi visión del liderazgo.',
      rating: 5
    }
  ];

  const testimonialList = testimonials?.length > 0 ? testimonials : defaultTestimonials;

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialList.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialList.length) % testimonialList.length);
  };

  // Touch handlers for swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50; // Minimum swipe distance

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        // Swipe left - next
        nextTestimonial();
      } else {
        // Swipe right - previous
        prevTestimonial();
      }
    }
  };

  // Auto-advance on mobile every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (window.innerWidth < 1024) {
        nextTestimonial();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonialList.length]);

  return (
    <section 
      id="testimonios" 
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: bgColor }}
      data-testid="testimonials-section"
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
            — {styles?.section_subtitle || 'Testimonios'}
          </span>
          <h2 
            className="text-4xl lg:text-5xl font-bold mb-6"
            style={{ fontFamily: fontTitle, color: textColor }}
            data-testid="testimonials-title"
          >
            {styles?.section_title || 'Lo que dicen mis clientes'}
          </h2>
          <p 
            className="max-w-2xl mx-auto text-lg"
            style={{ fontFamily: fontBody, color: `${textColor}99` }}
          >
            {styles?.section_description || 'Historias reales de transformación y evolución sostenida.'}
          </p>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Desktop View */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-8">
            {testimonialList.slice(0, 6).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <TestimonialCard testimonial={testimonial} isActive={true} styles={styles} />
              </motion.div>
            ))}
          </div>

          {/* Mobile/Tablet Carousel with Touch Swipe */}
          <div className="lg:hidden">
            <div 
              ref={carouselRef}
              className="overflow-hidden touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div 
                className="flex transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonialList.map((testimonial) => (
                  <div key={testimonial.id} className="w-full flex-shrink-0 px-2">
                    <TestimonialCard testimonial={testimonial} isActive={true} styles={styles} />
                  </div>
                ))}
              </div>
            </div>

            {/* Swipe indicator */}
            <p className="text-center text-sm mt-4" style={{ color: `${textColor}66` }}>
              ← Desliza para ver más →
            </p>

            {/* Navigation Dots & Arrows */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full h-10 w-10"
                style={{ borderColor: `${textColor}33`, color: textColor }}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>

              <div className="flex gap-2">
                {testimonialList.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'w-8' : 'w-2'
                    }`}
                    style={{ 
                      backgroundColor: index === currentIndex ? accentColor : `${textColor}4D`
                    }}
                    aria-label={`Ir al testimonio ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full h-10 w-10"
                style={{ borderColor: `${textColor}33`, color: textColor }}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* CTA to submit testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            variant="outline"
            className="rounded-full px-8"
            style={{ borderColor: `${accentColor}4D`, color: accentColor }}
          >
            <Link to="/testimonio">
              <MessageSquarePlus className="w-4 h-4 mr-2" />
              Deja tu testimonio
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TestimonialCard = ({ testimonial, isActive }) => {
  return (
    <div 
      className={`glass rounded-2xl p-8 transition-all duration-500 ${
        isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-50'
      }`}
      data-testid={`testimonial-card-${testimonial.id}`}
    >
      {/* Quote Icon */}
      <Quote className="w-10 h-10 text-brand-transmuter-violet/30 mb-4" />
      
      {/* Content */}
      <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
        "{testimonial.content}"
      </p>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${
              i < testimonial.rating 
                ? 'text-brand-energy-orange fill-brand-energy-orange' 
                : 'text-gray-600'
            }`}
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
          <div className="w-12 h-12 rounded-full bg-brand-transmuter-violet/20 flex items-center justify-center">
            <span className="text-brand-transmuter-violet font-bold text-lg">
              {testimonial.name.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <p className="font-semibold text-white">{testimonial.name}</p>
          <p className="text-sm text-gray-500">
            {testimonial.role}{testimonial.company && `, ${testimonial.company}`}
          </p>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = ({ testimonials }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const defaultTestimonials = [
    {
      id: '1',
      name: 'María González',
      role: 'CEO',
      company: 'TechStart Solutions',
      content: 'El acompañamiento de Noel transformó completamente mi visión del liderazgo. Su metodología de Neurocoaching me permitió desbloquear patrones que limitaban mi crecimiento empresarial.',
      rating: 5
    },
    {
      id: '2',
      name: 'Carlos Mendoza',
      role: 'Director de Operaciones',
      company: 'Innovate Corp',
      content: 'La combinación de experiencia corporativa y herramientas de coaching que ofrece Noel es única. Logré implementar metodologías ágiles que triplicaron la productividad de mi equipo.',
      rating: 5
    },
    {
      id: '3',
      name: 'Ana Martínez',
      role: 'Coach Certificada',
      company: 'Mentor Academy',
      content: 'Gracias al programa de certificación, pude convertir mi pasión por ayudar a otros en un negocio rentable. El ecosistema de Inverser me dio todas las herramientas que necesitaba.',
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

  return (
    <section 
      id="testimonios" 
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      data-testid="testimonials-section"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-brand-authority-blue/20" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono tracking-widest text-brand-transmuter-violet uppercase mb-4 block">
            — Testimonios
          </span>
          <h2 
            className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6"
            data-testid="testimonials-title"
          >
            Lo que dicen mis clientes
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Historias reales de transformación y evolución sostenida.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Desktop View - Show all */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-8">
            {testimonialList.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <TestimonialCard testimonial={testimonial} isActive={true} />
              </motion.div>
            ))}
          </div>

          {/* Mobile View - Carousel */}
          <div className="lg:hidden">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonialList.map((testimonial) => (
                  <div key={testimonial.id} className="w-full flex-shrink-0 px-2">
                    <TestimonialCard testimonial={testimonial} isActive={true} />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full border-white/20 text-white hover:bg-white/10"
                data-testid="prev-testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonialList.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'w-8 bg-brand-energy-orange' 
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                    data-testid={`testimonial-dot-${index}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full border-white/20 text-white hover:bg-white/10"
                data-testid="next-testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

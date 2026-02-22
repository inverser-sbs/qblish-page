import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const AboutSection = ({ data }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const defaultData = {
    section_title: 'Mi Historia',
    subtitle: 'Del Ejecutivo Corporativo al Mentor Transformador',
    content: `Durante casi dos décadas, me oculté tras una armadura técnica. Construí procesos, diseñé estructuras y busqué la perfección. Pero a mis 54 años, bajo la frecuencia del 9 (el Sabio) y la vibración maestra del 22 (el Constructor), he decidido soltar el apodo para reclamar mi nombre.

Hoy no me presento ante ti como un cargo o un título. Soy Noel Rivera, y mi firma es 922. Represento la unión sagrada entre la sabiduría que da el servicio y la determinación inquebrantable de materializar realidades.

Mi existencia no se trata de lo que digo, sino de lo que mis acciones logran en ti. No quiero enseñarte teorías; quiero ser el canal para que tu propia música comience a sonar con una potencia imparable.`,
    image_url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    stats: [
      { value: '18+', label: 'Años de Experiencia' },
      { value: 'PNL', label: 'Certificado' },
      { value: 'INVERSER', label: 'Mentor Partner' }
    ]
  };

  const about = { ...defaultData, ...data };

  return (
    <section 
      id="sobre-mi" 
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      data-testid="about-section"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-authority-blue/10 -skew-x-12 transform origin-top-right" />
      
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
                src={about.image_url}
                alt="Noel Rivera"
                className="w-full h-full object-cover"
                data-testid="about-image"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-authority-blue/60 via-transparent to-transparent" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-brand-transmuter-violet/30 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-energy-orange/10 rounded-full blur-3xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Section label */}
            <span className="text-xs font-mono tracking-widest text-brand-transmuter-violet uppercase mb-4 block">
              — Sobre Mí
            </span>
            
            {/* Title */}
            <h2 
              className="font-heading text-4xl lg:text-5xl font-bold text-white mb-4"
              data-testid="about-title"
            >
              {about.section_title}
            </h2>
            
            {/* Subtitle */}
            <p className="text-lg text-brand-energy-orange mb-8">
              {about.subtitle}
            </p>
            
            {/* Content */}
            <div className="space-y-4 text-gray-300 leading-relaxed mb-10">
              {about.content.split('\n\n').map((paragraph, index) => (
                <p key={index} data-testid={`about-paragraph-${index}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {about.stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center lg:text-left"
                  data-testid={`about-stat-${index}`}
                >
                  <span className="block text-2xl lg:text-3xl font-bold text-brand-energy-orange mb-1">
                    {stat.value}
                  </span>
                  <span className="text-xs font-mono tracking-wider text-gray-500 uppercase">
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
          <blockquote className="glass rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto">
            <p className="font-heading text-xl lg:text-2xl text-white italic mb-4">
              "No es mi voz, son mis acciones las que tocarán tu alma."
            </p>
            <cite className="text-brand-transmuter-violet font-medium not-italic">
              — Noel Rivera 922
            </cite>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Briefcase, Brain, Rocket, Sparkles, Globe, Award, Target, Users, GraduationCap, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fetchTimeline, fetchSettings } from '@/lib/api';

const iconMap = {
  Briefcase, Brain, Rocket, Sparkles, Globe, Award, Target, Users, GraduationCap, Calendar
};

const TimelinePage = () => {
  const [events, setEvents] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [timelineRes, settingsRes] = await Promise.all([
          fetchTimeline(),
          fetchSettings()
        ]);
        setEvents(timelineRes.data);
        setSettings(settingsRes.data);
      } catch (error) {
        console.error('Error loading timeline:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F1419] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F1419]" data-testid="timeline-page">
      {/* Hero Header */}
      <div className="relative py-20 px-6 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-authority-blue/50 to-transparent" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          <Link 
            to="/#sobre-mi" 
            className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver
          </Link>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display' }}
          >
            Mi Trayectoria
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Un recorrido por las etapas que han definido mi camino como mentor y coach empresarial.
          </motion.p>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative max-w-4xl mx-auto px-6 pb-24">
        {/* Center line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-transmuter-violet via-brand-energy-orange to-brand-evolution-green hidden md:block" />
        
        {/* Mobile line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-transmuter-violet via-brand-energy-orange to-brand-evolution-green md:hidden" />

        <div className="space-y-12 md:space-y-24">
          {events.map((event, index) => {
            const IconComponent = iconMap[event.icon] || Briefcase;
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`relative flex items-start gap-6 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Mobile layout */}
                <div className="md:hidden flex items-start gap-4 w-full">
                  {/* Icon */}
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 z-10 shadow-lg"
                    style={{ 
                      backgroundColor: `${event.color}30`, 
                      borderColor: event.color, 
                      borderWidth: 3 
                    }}
                  >
                    <IconComponent className="w-7 h-7" style={{ color: event.color }} />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-sm font-bold mb-3"
                      style={{ backgroundColor: `${event.color}20`, color: event.color }}
                    >
                      {event.year}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                    {event.subtitle && (
                      <p className="text-brand-energy-orange font-medium mb-3">{event.subtitle}</p>
                    )}
                    <p className="text-gray-400 leading-relaxed">{event.description}</p>
                    
                    {event.image_url && (
                      <div className="mt-4 rounded-xl overflow-hidden">
                        <img 
                          src={event.image_url} 
                          alt={event.title}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Desktop layout */}
                <div className={`hidden md:flex md:w-1/2 ${isEven ? 'justify-end pr-12' : 'justify-start pl-12'}`}>
                  <div 
                    className={`max-w-md p-6 rounded-2xl backdrop-blur-xl ${
                      isEven ? 'text-right' : 'text-left'
                    }`}
                    style={{ 
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)'
                    }}
                  >
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-sm font-bold mb-3"
                      style={{ backgroundColor: `${event.color}20`, color: event.color }}
                    >
                      {event.year}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
                    {event.subtitle && (
                      <p className="text-brand-energy-orange font-medium mb-3">{event.subtitle}</p>
                    )}
                    <p className="text-gray-400 leading-relaxed">{event.description}</p>
                    
                    {event.image_url && (
                      <div className="mt-4 rounded-xl overflow-hidden">
                        <img 
                          src={event.image_url} 
                          alt={event.title}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Center icon (desktop) */}
                <div 
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full items-center justify-center z-10 shadow-lg"
                  style={{ 
                    backgroundColor: event.color,
                    boxShadow: `0 0 30px ${event.color}50`
                  }}
                >
                  <IconComponent className="w-7 h-7 text-white" />
                </div>

                {/* Empty space for the other side (desktop) */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            );
          })}
        </div>

        {/* End marker */}
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-transmuter-violet to-brand-energy-orange flex items-center justify-center shadow-2xl">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mt-6 text-lg"
        >
          Y la historia continúa...
        </motion.p>
      </div>

      {/* CTA */}
      <div className="bg-brand-authority-blue/30 py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display' }}>
            ¿Listo para escribir tu propia historia?
          </h2>
          <p className="text-gray-400 mb-8">
            Cada gran transformación comienza con una decisión. Da el primer paso hoy.
          </p>
          <Button 
            asChild
            className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white font-semibold px-8 py-6 text-lg rounded-full"
          >
            <Link to="/#contacto">Comenzar mi Transformación</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TimelinePage;

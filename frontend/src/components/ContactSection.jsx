import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, MapPin, Mail, Phone, Linkedin, Instagram, Facebook, Youtube, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { submitContact } from '@/lib/api';
import { toast } from 'sonner';

const ContactSection = ({ settings }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service_interest: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({
      ...prev,
      service_interest: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitContact(formData);
      setIsSubmitted(true);
      toast.success('¡Mensaje enviado correctamente!', {
        description: 'Me pondré en contacto contigo pronto.'
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service_interest: '',
        message: ''
      });
    } catch (error) {
      toast.error('Error al enviar el mensaje', {
        description: 'Por favor, intenta de nuevo más tarde.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: Linkedin, url: settings?.social_linkedin || 'https://linkedin.com/in/noelrivera922', label: 'LinkedIn' },
    { icon: Instagram, url: settings?.social_instagram || 'https://instagram.com/noelrivera922', label: 'Instagram' },
    { icon: Facebook, url: settings?.social_facebook || 'https://facebook.com/noelrivera922', label: 'Facebook' },
    { icon: Youtube, url: settings?.social_youtube || 'https://youtube.com/@noelrivera922', label: 'YouTube' },
  ];

  return (
    <section 
      id="contacto" 
      ref={ref}
      className="relative py-24 lg:py-32"
      data-testid="contact-section"
    >
      {/* Background */}
      <div className="absolute inset-0 neural-bg" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono tracking-widest text-brand-transmuter-violet uppercase mb-4 block">
              — Contacto
            </span>
            <h2 
              className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6"
              data-testid="contact-title"
            >
              Inicia tu<br />
              <span className="text-brand-energy-orange">Transformación</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              ¿Listo para dar el primer paso hacia tu evolución sostenida? 
              Completa el formulario y me pondré en contacto contigo para 
              explorar cómo puedo acompañarte en tu camino.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-authority-blue/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-brand-transmuter-violet" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Ubicación</p>
                  <p className="text-white">Galicia, España | Miami, USA</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-authority-blue/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-brand-transmuter-violet" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-white">contacto@noelrivera.com</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-gray-500 mb-4">Sígueme en redes</p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-brand-energy-orange hover:border-brand-energy-orange/50 transition-all duration-300"
                    data-testid={`social-${social.label.toLowerCase()}`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8 lg:p-10">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-brand-evolution-green/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-brand-evolution-green" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-4">
                    ¡Mensaje Enviado!
                  </h3>
                  <p className="text-gray-400 mb-6">
                    Gracias por contactarme. Te responderé lo antes posible.
                  </p>
                  <Button 
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Enviar otro mensaje
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-300">Nombre *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Tu nombre"
                        className="bg-white/5 border-white/10 focus:border-brand-transmuter-violet text-white placeholder:text-gray-500"
                        data-testid="contact-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="tu@email.com"
                        className="bg-white/5 border-white/10 focus:border-brand-transmuter-violet text-white placeholder:text-gray-500"
                        data-testid="contact-email"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-300">Teléfono</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+34 600 000 000"
                        className="bg-white/5 border-white/10 focus:border-brand-transmuter-violet text-white placeholder:text-gray-500"
                        data-testid="contact-phone"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-gray-300">Empresa</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Tu empresa"
                        className="bg-white/5 border-white/10 focus:border-brand-transmuter-violet text-white placeholder:text-gray-500"
                        data-testid="contact-company"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service_interest" className="text-gray-300">¿Qué servicio te interesa?</Label>
                    <Select onValueChange={handleSelectChange} value={formData.service_interest}>
                      <SelectTrigger className="bg-white/5 border-white/10 focus:border-brand-transmuter-violet text-white" data-testid="contact-service">
                        <SelectValue placeholder="Selecciona un servicio" />
                      </SelectTrigger>
                      <SelectContent className="bg-background-paper border-white/10">
                        <SelectItem value="certificacion">Certificación Neurocoaching</SelectItem>
                        <SelectItem value="mentor-partner">Mentor & Partner Program</SelectItem>
                        <SelectItem value="iprofesional">iProfesional</SelectItem>
                        <SelectItem value="inverser-experience">InverSer Experience</SelectItem>
                        <SelectItem value="otro">Otro / Consulta general</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-300">Mensaje *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Cuéntame sobre tu situación actual y qué tipo de transformación buscas..."
                      className="bg-white/5 border-white/10 focus:border-brand-transmuter-violet text-white placeholder:text-gray-500 resize-none"
                      data-testid="contact-message"
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-energy-orange text-brand-carbon-black hover:bg-white font-semibold py-6 rounded-full transition-all duration-300"
                    data-testid="contact-submit"
                  >
                    {isSubmitting ? (
                      'Enviando...'
                    ) : (
                      <>
                        Enviar Mensaje
                        <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

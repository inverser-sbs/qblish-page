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

const ContactSection = ({ settings, styles }) => {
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

  // Estilos dinámicos
  const bgColor = styles?.bg_color || '#141B22';
  const textColor = styles?.text_color || '#FFFFFF';
  const formBgColor = styles?.form_bg_color || 'rgba(255,255,255,0.08)';
  const inputBgColor = styles?.input_bg_color || 'rgba(255,255,255,0.05)';
  const inputBorderColor = styles?.input_border_color || 'rgba(255,255,255,0.1)';
  const buttonBgColor = styles?.button_bg_color || '#FF8C42';
  const buttonTextColor = styles?.button_text_color || '#0F1419';
  const accentColor = styles?.accent_color || '#6A4C93';
  const fontTitle = styles?.font_title || 'Playfair Display';
  const fontBody = styles?.font_body || 'Manrope';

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
      toast.success('¡Mensaje enviado correctamente!');
      setFormData({
        name: '', email: '', phone: '', company: '', service_interest: '', message: ''
      });
    } catch (error) {
      toast.error('Error al enviar el mensaje');
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: Linkedin, url: settings?.social_linkedin || '#', label: 'LinkedIn' },
    { icon: Instagram, url: settings?.social_instagram || '#', label: 'Instagram' },
    { icon: Facebook, url: settings?.social_facebook || '#', label: 'Facebook' },
    { icon: Youtube, url: settings?.social_youtube || '#', label: 'YouTube' },
  ];

  return (
    <section 
      id="contacto" 
      ref={ref}
      className="relative py-24 lg:py-32"
      style={{ backgroundColor: bgColor }}
      data-testid="contact-section"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span 
              className="text-xs tracking-widest uppercase mb-4 block"
              style={{ fontFamily: fontBody, color: accentColor }}
            >
              — {styles?.section_subtitle || 'Contacto'}
            </span>
            <h2 
              className="text-4xl lg:text-5xl font-bold mb-6"
              style={{ fontFamily: fontTitle, color: textColor }}
              data-testid="contact-title"
            >
              {(styles?.section_title || 'Inicia tu Transformación').split(' ').slice(0, 2).join(' ')}<br />
              <span style={{ color: buttonBgColor }}>
                {(styles?.section_title || 'Inicia tu Transformación').split(' ').slice(2).join(' ') || 'Transformación'}
              </span>
            </h2>
            <p 
              className="text-lg mb-10 leading-relaxed"
              style={{ fontFamily: fontBody, color: `${textColor}99` }}
            >
              {styles?.section_description || '¿Listo para dar el primer paso hacia tu evolución sostenida?'}
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${accentColor}4D` }}
                >
                  <MapPin className="w-5 h-5" style={{ color: accentColor }} />
                </div>
                <div>
                  <p className="text-sm" style={{ color: `${textColor}66` }}>Ubicación</p>
                  <p style={{ color: textColor }}>Galicia, España | Miami, USA</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${accentColor}4D` }}
                >
                  <Mail className="w-5 h-5" style={{ color: accentColor }} />
                </div>
                <div>
                  <p className="text-sm" style={{ color: `${textColor}66` }}>Email</p>
                  <p style={{ color: textColor }}>contacto@noelrivera.com</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm mb-4" style={{ color: `${textColor}66` }}>Sígueme en redes</p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 backdrop-blur-xl"
                    style={{ 
                      backgroundColor: `${textColor}08`,
                      border: `1px solid ${textColor}15`,
                      color: `${textColor}99`
                    }}
                    data-testid={`social-${social.label.toLowerCase()}`}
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
            <div 
              className="rounded-2xl p-8 lg:p-10 backdrop-blur-xl"
              style={{ 
                backgroundColor: formBgColor,
                border: `1px solid ${textColor}15`
              }}
            >
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ backgroundColor: '#43AA8B33' }}
                  >
                    <CheckCircle className="w-10 h-10" style={{ color: '#43AA8B' }} />
                  </div>
                  <h3 
                    className="text-2xl font-bold mb-4"
                    style={{ fontFamily: fontTitle, color: textColor }}
                  >
                    ¡Mensaje Enviado!
                  </h3>
                  <p className="mb-6" style={{ color: `${textColor}99` }}>
                    Gracias por contactarme. Te responderé lo antes posible.
                  </p>
                  <Button 
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    style={{ borderColor: `${textColor}33`, color: textColor }}
                  >
                    Enviar otro mensaje
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" style={{ color: `${textColor}CC` }}>Nombre *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Tu nombre"
                        style={{ 
                          backgroundColor: inputBgColor, 
                          borderColor: inputBorderColor,
                          color: textColor
                        }}
                        className="placeholder:text-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" style={{ color: `${textColor}CC` }}>Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="tu@email.com"
                        style={{ 
                          backgroundColor: inputBgColor, 
                          borderColor: inputBorderColor,
                          color: textColor
                        }}
                        className="placeholder:text-gray-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" style={{ color: `${textColor}CC` }}>Teléfono</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+34 600 000 000"
                        style={{ 
                          backgroundColor: inputBgColor, 
                          borderColor: inputBorderColor,
                          color: textColor
                        }}
                        className="placeholder:text-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" style={{ color: `${textColor}CC` }}>Empresa</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Tu empresa"
                        style={{ 
                          backgroundColor: inputBgColor, 
                          borderColor: inputBorderColor,
                          color: textColor
                        }}
                        className="placeholder:text-gray-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label style={{ color: `${textColor}CC` }}>¿Qué servicio te interesa?</Label>
                    <Select onValueChange={handleSelectChange} value={formData.service_interest}>
                      <SelectTrigger 
                        style={{ 
                          backgroundColor: inputBgColor, 
                          borderColor: inputBorderColor,
                          color: textColor
                        }}
                      >
                        <SelectValue placeholder="Selecciona un servicio" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1A2430] border-white/10">
                        <SelectItem value="certificacion">Certificación Neurocoaching</SelectItem>
                        <SelectItem value="mentor-partner">Mentor & Partner Program</SelectItem>
                        <SelectItem value="iprofesional">iProfesional</SelectItem>
                        <SelectItem value="inverser-experience">InverSer Experience</SelectItem>
                        <SelectItem value="otro">Otro / Consulta general</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" style={{ color: `${textColor}CC` }}>Mensaje *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Cuéntame sobre tu situación actual..."
                      style={{ 
                        backgroundColor: inputBgColor, 
                        borderColor: inputBorderColor,
                        color: textColor
                      }}
                      className="placeholder:text-gray-500 resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full font-semibold py-6 rounded-full transition-all duration-300"
                    style={{ 
                      backgroundColor: buttonBgColor, 
                      color: buttonTextColor 
                    }}
                    data-testid="contact-submit"
                  >
                    {isSubmitting ? 'Enviando...' : (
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

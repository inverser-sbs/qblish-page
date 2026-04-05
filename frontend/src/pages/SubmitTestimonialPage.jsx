import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Upload, Send, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { submitTestimonialWithPhoto } from '@/lib/api';
import { toast } from 'sonner';

const SubmitTestimonialPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    content: '',
    email: '',
    rating: 5
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.content) {
      toast.error('Por favor completa los campos requeridos');
      return;
    }

    setSubmitting(true);
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('role', formData.role);
      data.append('company', formData.company || '');
      data.append('content', formData.content);
      data.append('email', formData.email || '');
      data.append('rating', formData.rating.toString());
      if (photo) {
        data.append('photo', photo);
      }

      await submitTestimonialWithPhoto(data);
      setSubmitted(true);
      toast.success('¡Gracias por tu testimonio!');
    } catch (error) {
      console.error('Error submitting:', error);
      toast.error('Error al enviar el testimonio. Intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0F1419] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">¡Gracias!</h1>
          <p className="text-gray-400 mb-8">
            Tu testimonio ha sido enviado correctamente. Será revisado y publicado pronto.
          </p>
          <Button asChild className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al inicio
            </Link>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F1419] py-12 px-6" data-testid="submit-testimonial-page">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Link to="/" className="inline-flex items-center text-gray-400 hover:text-white mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Comparte tu Experiencia
          </h1>
          <p className="text-gray-400 text-lg">
            Tu testimonio ayuda a otros a conocer el impacto de nuestro trabajo juntos.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Photo Upload */}
                <div className="flex flex-col items-center mb-8">
                  <div 
                    className="w-24 h-24 rounded-full bg-white/10 border-2 border-dashed border-white/20 flex items-center justify-center overflow-hidden cursor-pointer hover:border-brand-energy-orange transition-colors"
                    onClick={() => document.getElementById('photo-input').click()}
                  >
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Upload className="w-8 h-8 text-gray-500" />
                    )}
                  </div>
                  <input
                    id="photo-input"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                  <p className="text-sm text-gray-500 mt-2">Sube tu foto (opcional)</p>
                </div>

                {/* Name & Role */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Nombre completo *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Tu nombre"
                      required
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300">Cargo / Profesión *</Label>
                    <Input
                      value={formData.role}
                      onChange={(e) => handleChange('role', e.target.value)}
                      placeholder="Ej: CEO, Coach, Emprendedor"
                      required
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>

                {/* Company & Email */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Empresa (opcional)</Label>
                    <Input
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Nombre de tu empresa"
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300">Email (opcional)</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="tu@email.com"
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>

                {/* Rating */}
                <div className="space-y-2">
                  <Label className="text-gray-300">Calificación</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleChange('rating', star)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= formData.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="space-y-2">
                  <Label className="text-gray-300">Tu testimonio *</Label>
                  <Textarea
                    value={formData.content}
                    onChange={(e) => handleChange('content', e.target.value)}
                    placeholder="Comparte tu experiencia trabajando conmigo. ¿Qué resultados obtuviste? ¿Cómo te ayudó?"
                    required
                    rows={5}
                    className="bg-white/5 border-white/10 text-white resize-none"
                  />
                  <p className="text-xs text-gray-500">Mínimo 50 caracteres</p>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={submitting || formData.content.length < 50}
                  className="w-full bg-brand-energy-orange text-brand-carbon-black hover:bg-white py-6 text-lg"
                >
                  {submitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Enviar Testimonio
                    </>
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  Al enviar, aceptas que tu testimonio sea publicado en nuestro sitio web.
                </p>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default SubmitTestimonialPage;

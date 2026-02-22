import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { fetchSettings, adminUpdateSettings } from '@/lib/api';
import { toast } from 'sonner';

const ColorInput = ({ id, label, value, onChange }) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="text-gray-300 text-sm">{label}</Label>
    <div className="flex gap-2">
      <Input
        type="color"
        id={id}
        name={id}
        value={value || '#121212'}
        onChange={onChange}
        className="w-12 h-10 p-1 bg-transparent border-white/10 cursor-pointer"
      />
      <Input
        value={value || '#121212'}
        name={id}
        onChange={onChange}
        className="flex-1 bg-white/5 border-white/10 text-white font-mono text-sm"
      />
    </div>
  </div>
);

const AdminSettings = ({ auth }) => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await fetchSettings();
        setSettings(response.data);
      } catch (error) {
        console.error('Error loading settings:', error);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleChange = (e) => {
    setSettings(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateSettings(settings, auth.username, auth.password);
      toast.success('Configuración guardada correctamente');
    } catch (error) {
      toast.error('Error al guardar la configuración');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="admin-settings">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Configuración General</h1>
          <p className="text-gray-400">Configura los ajustes generales de tu sitio web.</p>
        </div>
        <Button 
          onClick={handleSave}
          disabled={saving}
          className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
        >
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Guardando...' : 'Guardar'}
        </Button>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Brand Settings */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Marca</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="site_name" className="text-gray-300">Nombre del Sitio</Label>
              <Input
                id="site_name"
                name="site_name"
                value={settings?.site_name || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tagline" className="text-gray-300">Tagline</Label>
              <Input
                id="tagline"
                name="tagline"
                value={settings?.tagline || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="logo_url" className="text-gray-300">URL del Logo</Label>
              <Input
                id="logo_url"
                name="logo_url"
                value={settings?.logo_url || ''}
                onChange={handleChange}
                placeholder="https://..."
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Social Links */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Redes Sociales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="social_linkedin" className="text-gray-300">LinkedIn</Label>
              <Input
                id="social_linkedin"
                name="social_linkedin"
                value={settings?.social_linkedin || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="social_instagram" className="text-gray-300">Instagram</Label>
              <Input
                id="social_instagram"
                name="social_instagram"
                value={settings?.social_instagram || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="social_facebook" className="text-gray-300">Facebook</Label>
              <Input
                id="social_facebook"
                name="social_facebook"
                value={settings?.social_facebook || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="social_youtube" className="text-gray-300">YouTube</Label>
              <Input
                id="social_youtube"
                name="social_youtube"
                value={settings?.social_youtube || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Brand Colors */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Colores de Marca</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <ColorInput 
                id="primary_color" 
                label="Azul Autoridad" 
                value={settings?.primary_color} 
                onChange={handleChange}
              />
              <ColorInput 
                id="secondary_color" 
                label="Violeta Transmutador" 
                value={settings?.secondary_color} 
                onChange={handleChange}
              />
              <ColorInput 
                id="accent_color" 
                label="Anaranjado Energía" 
                value={settings?.accent_color} 
                onChange={handleChange}
              />
              <ColorInput 
                id="green_color" 
                label="Verde Evolutivo" 
                value={settings?.green_color} 
                onChange={handleChange}
              />
            </div>
          </CardContent>
        </Card>

        {/* Background Colors - NEW */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Colores de Fondo (Secciones)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <ColorInput 
                id="bg_main" 
                label="Fondo Principal" 
                value={settings?.bg_main} 
                onChange={handleChange}
              />
              <ColorInput 
                id="bg_hero" 
                label="Fondo Hero" 
                value={settings?.bg_hero} 
                onChange={handleChange}
              />
              <ColorInput 
                id="bg_about" 
                label="Fondo Sobre Mí" 
                value={settings?.bg_about} 
                onChange={handleChange}
              />
              <ColorInput 
                id="bg_services" 
                label="Fondo Servicios" 
                value={settings?.bg_services} 
                onChange={handleChange}
              />
              <ColorInput 
                id="bg_testimonials" 
                label="Fondo Testimonios" 
                value={settings?.bg_testimonials} 
                onChange={handleChange}
              />
              <ColorInput 
                id="bg_blog" 
                label="Fondo Blog" 
                value={settings?.bg_blog} 
                onChange={handleChange}
              />
              <ColorInput 
                id="bg_contact" 
                label="Fondo Contacto" 
                value={settings?.bg_contact} 
                onChange={handleChange}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Sugerencia: usa tonos más claros como #1E2832, #243442, o #2A3A4A para secciones más visibles
            </p>
          </CardContent>
        </Card>

        {/* Typography */}
        <Card className="bg-white/5 border-white/10 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Tipografía</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="font_heading" className="text-gray-300">Fuente de Títulos</Label>
                <Input
                  id="font_heading"
                  name="font_heading"
                  value={settings?.font_heading || 'Playfair Display'}
                  onChange={handleChange}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="font_body" className="text-gray-300">Fuente de Cuerpo</Label>
                <Input
                  id="font_body"
                  name="font_body"
                  value={settings?.font_body || 'Manrope'}
                  onChange={handleChange}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminSettings;

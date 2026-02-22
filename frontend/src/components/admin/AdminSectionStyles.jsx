import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Palette, Type, Layout } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  fetchServicesStyles, 
  fetchTestimonialsStyles, 
  fetchBlogStyles, 
  fetchContactStyles,
  adminUpdateServicesStyles,
  adminUpdateTestimonialsStyles,
  adminUpdateBlogStyles,
  adminUpdateContactStyles
} from '@/lib/api';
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

const SectionStyleEditor = ({ 
  title, 
  description, 
  styles, 
  setStyles, 
  onSave, 
  saving,
  colorFields,
  textFields 
}) => {
  const handleChange = (e) => {
    setStyles(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">{title}</h1>
          <p className="text-gray-400">{description}</p>
        </div>
        <Button 
          onClick={onSave}
          disabled={saving}
          className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
        >
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Guardando...' : 'Guardar Cambios'}
        </Button>
      </motion.div>

      <Tabs defaultValue="content" className="space-y-6">
        <TabsList className="bg-white/5 border border-white/10">
          <TabsTrigger value="content" className="data-[state=active]:bg-brand-transmuter-violet">
            <Layout className="w-4 h-4 mr-2" />
            Contenido
          </TabsTrigger>
          <TabsTrigger value="colors" className="data-[state=active]:bg-brand-transmuter-violet">
            <Palette className="w-4 h-4 mr-2" />
            Colores
          </TabsTrigger>
          <TabsTrigger value="typography" className="data-[state=active]:bg-brand-transmuter-violet">
            <Type className="w-4 h-4 mr-2" />
            Tipografía
          </TabsTrigger>
        </TabsList>

        {/* Content Tab */}
        <TabsContent value="content" className="space-y-6">
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Textos de la Sección</CardTitle>
              <CardDescription>Título y descripción que aparecen en la sección</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {textFields.map(field => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id} className="text-gray-300">{field.label}</Label>
                  {field.multiline ? (
                    <textarea
                      id={field.id}
                      name={field.id}
                      value={styles?.[field.id] || ''}
                      onChange={handleChange}
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-md px-3 py-2 resize-none"
                    />
                  ) : (
                    <Input
                      id={field.id}
                      name={field.id}
                      value={styles?.[field.id] || ''}
                      onChange={handleChange}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Colors Tab */}
        <TabsContent value="colors" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Colores de Fondo</CardTitle>
                <CardDescription>Fondos de la sección y tarjetas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {colorFields.filter(f => f.category === 'bg').map(field => (
                  <ColorInput 
                    key={field.id}
                    id={field.id} 
                    label={field.label} 
                    value={styles?.[field.id]} 
                    onChange={handleChange}
                  />
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Colores de Texto y Acentos</CardTitle>
                <CardDescription>Colores de textos y elementos destacados</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {colorFields.filter(f => f.category === 'text').map(field => (
                  <ColorInput 
                    key={field.id}
                    id={field.id} 
                    label={field.label} 
                    value={styles?.[field.id]} 
                    onChange={handleChange}
                  />
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Typography Tab */}
        <TabsContent value="typography" className="space-y-6">
          <Card className="bg-white/5 border-white/10 max-w-xl">
            <CardHeader>
              <CardTitle className="text-white">Fuentes</CardTitle>
              <CardDescription>Tipografía de esta sección</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="font_title" className="text-gray-300">Fuente de Títulos</Label>
                <Input
                  id="font_title"
                  name="font_title"
                  value={styles?.font_title || 'Playfair Display'}
                  onChange={handleChange}
                  className="bg-white/5 border-white/10 text-white"
                />
                <p className="text-xs text-gray-500">Ejemplos: Playfair Display, Montserrat, Poppins</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="font_body" className="text-gray-300">Fuente de Cuerpo</Label>
                <Input
                  id="font_body"
                  name="font_body"
                  value={styles?.font_body || 'Manrope'}
                  onChange={handleChange}
                  className="bg-white/5 border-white/10 text-white"
                />
                <p className="text-xs text-gray-500">Ejemplos: Manrope, Inter, Open Sans</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Services Styles Component
export const AdminServicesStyles = ({ auth }) => {
  const [styles, setStyles] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchServicesStyles();
        setStyles(response.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateServicesStyles(styles, auth.username, auth.password);
      toast.success('Estilos de Servicios actualizados');
    } catch (error) {
      toast.error('Error al actualizar');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center p-8"><div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <SectionStyleEditor
      title="Estilos de Servicios"
      description="Personaliza colores, fuentes y textos de la sección de servicios"
      styles={styles}
      setStyles={setStyles}
      onSave={handleSave}
      saving={saving}
      textFields={[
        { id: 'section_title', label: 'Título de Sección' },
        { id: 'section_subtitle', label: 'Subtítulo' },
        { id: 'section_description', label: 'Descripción', multiline: true },
      ]}
      colorFields={[
        { id: 'bg_color', label: 'Color de Fondo', category: 'bg' },
        { id: 'card_bg_color', label: 'Fondo de Tarjetas', category: 'bg' },
        { id: 'card_border_color', label: 'Borde de Tarjetas', category: 'bg' },
        { id: 'text_color', label: 'Color de Texto', category: 'text' },
        { id: 'accent_color', label: 'Color de Acento', category: 'text' },
      ]}
    />
  );
};

// Testimonials Styles Component
export const AdminTestimonialsStyles = ({ auth }) => {
  const [styles, setStyles] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchTestimonialsStyles();
        setStyles(response.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateTestimonialsStyles(styles, auth.username, auth.password);
      toast.success('Estilos de Testimonios actualizados');
    } catch (error) {
      toast.error('Error al actualizar');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center p-8"><div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <SectionStyleEditor
      title="Estilos de Testimonios"
      description="Personaliza colores, fuentes y textos de la sección de testimonios"
      styles={styles}
      setStyles={setStyles}
      onSave={handleSave}
      saving={saving}
      textFields={[
        { id: 'section_title', label: 'Título de Sección' },
        { id: 'section_subtitle', label: 'Subtítulo' },
        { id: 'section_description', label: 'Descripción', multiline: true },
      ]}
      colorFields={[
        { id: 'bg_color', label: 'Color de Fondo', category: 'bg' },
        { id: 'card_bg_color', label: 'Fondo de Tarjetas', category: 'bg' },
        { id: 'card_border_color', label: 'Borde de Tarjetas', category: 'bg' },
        { id: 'text_color', label: 'Color de Texto', category: 'text' },
        { id: 'accent_color', label: 'Color de Acento', category: 'text' },
        { id: 'star_color', label: 'Color de Estrellas', category: 'text' },
      ]}
    />
  );
};

// Blog Styles Component
export const AdminBlogStyles = ({ auth }) => {
  const [styles, setStyles] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchBlogStyles();
        setStyles(response.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateBlogStyles(styles, auth.username, auth.password);
      toast.success('Estilos de Blog actualizados');
    } catch (error) {
      toast.error('Error al actualizar');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center p-8"><div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <SectionStyleEditor
      title="Estilos de Blog"
      description="Personaliza colores, fuentes y textos de la sección de blog"
      styles={styles}
      setStyles={setStyles}
      onSave={handleSave}
      saving={saving}
      textFields={[
        { id: 'section_title', label: 'Título de Sección' },
        { id: 'section_subtitle', label: 'Subtítulo' },
        { id: 'section_description', label: 'Descripción', multiline: true },
      ]}
      colorFields={[
        { id: 'bg_color', label: 'Color de Fondo', category: 'bg' },
        { id: 'card_bg_color', label: 'Fondo de Tarjetas', category: 'bg' },
        { id: 'card_border_color', label: 'Borde de Tarjetas', category: 'bg' },
        { id: 'text_color', label: 'Color de Texto', category: 'text' },
        { id: 'accent_color', label: 'Color de Acento', category: 'text' },
        { id: 'category_bg_color', label: 'Fondo de Categorías', category: 'text' },
      ]}
    />
  );
};

// Contact Styles Component
export const AdminContactStyles = ({ auth }) => {
  const [styles, setStyles] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchContactStyles();
        setStyles(response.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateContactStyles(styles, auth.username, auth.password);
      toast.success('Estilos de Contacto actualizados');
    } catch (error) {
      toast.error('Error al actualizar');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center p-8"><div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <SectionStyleEditor
      title="Estilos de Contacto"
      description="Personaliza colores, fuentes y textos de la sección de contacto"
      styles={styles}
      setStyles={setStyles}
      onSave={handleSave}
      saving={saving}
      textFields={[
        { id: 'section_title', label: 'Título de Sección' },
        { id: 'section_subtitle', label: 'Subtítulo' },
        { id: 'section_description', label: 'Descripción', multiline: true },
      ]}
      colorFields={[
        { id: 'bg_color', label: 'Color de Fondo', category: 'bg' },
        { id: 'form_bg_color', label: 'Fondo del Formulario', category: 'bg' },
        { id: 'input_bg_color', label: 'Fondo de Inputs', category: 'bg' },
        { id: 'input_border_color', label: 'Borde de Inputs', category: 'bg' },
        { id: 'text_color', label: 'Color de Texto', category: 'text' },
        { id: 'accent_color', label: 'Color de Acento', category: 'text' },
        { id: 'button_bg_color', label: 'Color del Botón', category: 'text' },
        { id: 'button_text_color', label: 'Texto del Botón', category: 'text' },
      ]}
    />
  );
};

export default SectionStyleEditor;

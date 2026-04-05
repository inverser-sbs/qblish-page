import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Plus, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { fetchAbout, adminUpdateAbout } from '@/lib/api';
import { toast } from 'sonner';
import ImageInput from './ImageInput';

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

const AdminAbout = ({ auth }) => {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadAbout = async () => {
      try {
        const response = await fetchAbout();
        setAbout(response.data);
      } catch (error) {
        console.error('Error loading about:', error);
      } finally {
        setLoading(false);
      }
    };
    loadAbout();
  }, []);

  const handleChange = (e) => {
    setAbout(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleStatChange = (index, field, value) => {
    setAbout(prev => ({
      ...prev,
      stats: prev.stats.map((stat, i) => 
        i === index ? { ...stat, [field]: value } : stat
      )
    }));
  };

  const addStat = () => {
    setAbout(prev => ({
      ...prev,
      stats: [...(prev.stats || []), { value: '', label: '' }]
    }));
  };

  const removeStat = (index) => {
    setAbout(prev => ({
      ...prev,
      stats: prev.stats.filter((_, i) => i !== index)
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateAbout(about, auth.username, auth.password);
      toast.success('Sección "Sobre Mí" actualizada correctamente');
    } catch (error) {
      toast.error('Error al actualizar');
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
    <div data-testid="admin-about">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Sección Sobre Mí</h1>
          <p className="text-gray-400">Edita tu historia, imagen y estilos de presentación.</p>
        </div>
        <Button 
          onClick={handleSave}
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
            Contenido
          </TabsTrigger>
          <TabsTrigger value="styles" className="data-[state=active]:bg-brand-transmuter-violet">
            Estilos & Colores
          </TabsTrigger>
          <TabsTrigger value="typography" className="data-[state=active]:bg-brand-transmuter-violet">
            Tipografía
          </TabsTrigger>
        </TabsList>

        {/* Content Tab */}
        <TabsContent value="content" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="bg-white/5 border-white/10 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white">Contenido Principal</CardTitle>
                <CardDescription>Tu historia y descripción</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="section_title" className="text-gray-300">Título de Sección</Label>
                    <Input
                      id="section_title"
                      name="section_title"
                      value={about?.section_title || ''}
                      onChange={handleChange}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subtitle" className="text-gray-300">Subtítulo</Label>
                    <Input
                      id="subtitle"
                      name="subtitle"
                      value={about?.subtitle || ''}
                      onChange={handleChange}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content" className="text-gray-300">Contenido (usa doble salto de línea para párrafos)</Label>
                  <Textarea
                    id="content"
                    name="content"
                    value={about?.content || ''}
                    onChange={handleChange}
                    rows={10}
                    className="bg-white/5 border-white/10 text-white resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Imagen</CardTitle>
                <CardDescription>Tu foto de perfil</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ImageInput
                  id="image_url"
                  label="Foto de Perfil"
                  value={about?.image_url || ''}
                  onChange={handleChange}
                  auth={auth}
                />
              </CardContent>
            </Card>

            {/* Timeline Button Config */}
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Botón de Trayectoria</CardTitle>
                <CardDescription>Enlace a la línea de tiempo</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-gray-300">Mostrar botón</Label>
                    <p className="text-xs text-gray-500">Habilita el botón "Ver mi trayectoria"</p>
                  </div>
                  <input
                    type="checkbox"
                    id="timeline_button_enabled"
                    name="timeline_button_enabled"
                    checked={about?.timeline_button_enabled !== false}
                    onChange={(e) => handleChange({ target: { name: 'timeline_button_enabled', value: e.target.checked }})}
                    className="w-5 h-5 rounded border-white/20 bg-white/5"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timeline_button_text" className="text-gray-300">Texto del botón</Label>
                  <Input
                    id="timeline_button_text"
                    name="timeline_button_text"
                    value={about?.timeline_button_text || 'Ver mi trayectoria'}
                    onChange={handleChange}
                    placeholder="Ver mi trayectoria"
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white">Estadísticas</CardTitle>
                  <CardDescription>Números destacados</CardDescription>
                </div>
                <Button onClick={addStat} size="sm" variant="outline" className="border-white/20 text-white">
                  <Plus className="w-4 h-4 mr-1" /> Añadir
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {about?.stats?.map((stat, index) => (
                  <div key={index} className="flex items-end gap-2">
                    <div className="flex-1 space-y-2">
                      <Label className="text-gray-300">Valor</Label>
                      <Input
                        value={stat.value}
                        onChange={(e) => handleStatChange(index, 'value', e.target.value)}
                        placeholder="18+"
                        className="bg-white/5 border-white/10 text-white"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <Label className="text-gray-300">Etiqueta</Label>
                      <Input
                        value={stat.label}
                        onChange={(e) => handleStatChange(index, 'label', e.target.value)}
                        placeholder="Años de Experiencia"
                        className="bg-white/5 border-white/10 text-white"
                      />
                    </div>
                    <Button 
                      onClick={() => removeStat(index)} 
                      size="icon" 
                      variant="ghost" 
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Styles Tab */}
        <TabsContent value="styles" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Colores de Fondo</CardTitle>
                <CardDescription>Color del bloque Sobre Mí</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ColorInput 
                  id="bg_color" 
                  label="Color de Fondo" 
                  value={about?.bg_color} 
                  onChange={handleChange}
                />
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Colores de Texto</CardTitle>
                <CardDescription>Colores de títulos y textos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ColorInput 
                  id="text_color" 
                  label="Color de Texto Principal" 
                  value={about?.text_color} 
                  onChange={handleChange}
                />
                <ColorInput 
                  id="subtitle_color" 
                  label="Color del Subtítulo" 
                  value={about?.subtitle_color} 
                  onChange={handleChange}
                />
                <ColorInput 
                  id="accent_color" 
                  label="Color de Acento" 
                  value={about?.accent_color} 
                  onChange={handleChange}
                />
                <ColorInput 
                  id="stat_color" 
                  label="Color de Estadísticas" 
                  value={about?.stat_color} 
                  onChange={handleChange}
                />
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
                  value={about?.font_title || 'Playfair Display'}
                  onChange={handleChange}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="font_body" className="text-gray-300">Fuente de Cuerpo</Label>
                <Input
                  id="font_body"
                  name="font_body"
                  value={about?.font_body || 'Manrope'}
                  onChange={handleChange}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminAbout;

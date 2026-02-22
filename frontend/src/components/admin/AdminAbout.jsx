import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Plus, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { fetchAbout, adminUpdateAbout } from '@/lib/api';
import { toast } from 'sonner';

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
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Sobre Mí</h1>
          <p className="text-gray-400">Edita tu historia y presentación personal.</p>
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
        {/* Content */}
        <Card className="bg-white/5 border-white/10 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Contenido</CardTitle>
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

        {/* Image */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Imagen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="image_url" className="text-gray-300">URL de la Imagen</Label>
              <Input
                id="image_url"
                name="image_url"
                value={about?.image_url || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            {about?.image_url && (
              <div className="rounded-lg overflow-hidden">
                <img 
                  src={about.image_url} 
                  alt="Preview" 
                  className="w-full h-48 object-cover"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Estadísticas</CardTitle>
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
    </div>
  );
};

export default AdminAbout;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Plus, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { fetchHero, adminUpdateHero } from '@/lib/api';
import { toast } from 'sonner';

const AdminHero = ({ auth }) => {
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');

  useEffect(() => {
    const loadHero = async () => {
      try {
        const response = await fetchHero();
        setHero(response.data);
      } catch (error) {
        console.error('Error loading hero:', error);
      } finally {
        setLoading(false);
      }
    };
    loadHero();
  }, []);

  const handleChange = (e) => {
    setHero(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const addKeyword = () => {
    if (newKeyword.trim()) {
      setHero(prev => ({
        ...prev,
        keywords: [...(prev.keywords || []), newKeyword.trim()]
      }));
      setNewKeyword('');
    }
  };

  const removeKeyword = (index) => {
    setHero(prev => ({
      ...prev,
      keywords: prev.keywords.filter((_, i) => i !== index)
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateHero(hero, auth.username, auth.password);
      toast.success('Hero actualizado correctamente');
    } catch (error) {
      toast.error('Error al actualizar el hero');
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
    <div data-testid="admin-hero">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Sección Hero</h1>
          <p className="text-gray-400">Edita el contenido de la sección principal de tu sitio.</p>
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
        {/* Main Content */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Contenido Principal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="badge_text" className="text-gray-300">Texto del Badge</Label>
              <Input
                id="badge_text"
                name="badge_text"
                value={hero?.badge_text || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="headline" className="text-gray-300">Título Principal</Label>
              <Input
                id="headline"
                name="headline"
                value={hero?.headline || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subheadline" className="text-gray-300">Subtítulo</Label>
              <Input
                id="subheadline"
                name="subheadline"
                value={hero?.subheadline || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-gray-300">Descripción</Label>
              <Textarea
                id="description"
                name="description"
                value={hero?.description || ''}
                onChange={handleChange}
                rows={4}
                className="bg-white/5 border-white/10 text-white resize-none"
              />
            </div>
          </CardContent>
        </Card>

        {/* CTAs */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Llamadas a la Acción</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cta_primary_text" className="text-gray-300">Texto CTA Principal</Label>
              <Input
                id="cta_primary_text"
                name="cta_primary_text"
                value={hero?.cta_primary_text || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cta_primary_link" className="text-gray-300">Enlace CTA Principal</Label>
              <Input
                id="cta_primary_link"
                name="cta_primary_link"
                value={hero?.cta_primary_link || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cta_secondary_text" className="text-gray-300">Texto CTA Secundario</Label>
              <Input
                id="cta_secondary_text"
                name="cta_secondary_text"
                value={hero?.cta_secondary_text || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cta_secondary_link" className="text-gray-300">Enlace CTA Secundario</Label>
              <Input
                id="cta_secondary_link"
                name="cta_secondary_link"
                value={hero?.cta_secondary_link || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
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
              <Label htmlFor="hero_image_url" className="text-gray-300">URL de la Imagen</Label>
              <Input
                id="hero_image_url"
                name="hero_image_url"
                value={hero?.hero_image_url || ''}
                onChange={handleChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            {hero?.hero_image_url && (
              <div className="rounded-lg overflow-hidden">
                <img 
                  src={hero.hero_image_url} 
                  alt="Preview" 
                  className="w-full h-48 object-cover"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Keywords */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Palabras Clave</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                placeholder="Nueva palabra clave"
                className="bg-white/5 border-white/10 text-white"
                onKeyPress={(e) => e.key === 'Enter' && addKeyword()}
              />
              <Button onClick={addKeyword} variant="outline" className="border-white/20 text-white">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {hero?.keywords?.map((keyword, index) => (
                <span 
                  key={index}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-transmuter-violet/20 text-brand-transmuter-violet text-sm"
                >
                  {keyword}
                  <button onClick={() => removeKeyword(index)} className="hover:text-white">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminHero;

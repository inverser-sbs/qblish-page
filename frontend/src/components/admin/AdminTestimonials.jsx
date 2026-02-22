import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Star, Save } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { adminGetTestimonials, adminCreateTestimonial, adminUpdateTestimonial, adminDeleteTestimonial } from '@/lib/api';
import { toast } from 'sonner';

const AdminTestimonials = ({ auth }) => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [saving, setSaving] = useState(false);

  const emptyTestimonial = {
    name: '',
    role: '',
    company: '',
    content: '',
    avatar_url: '',
    rating: 5,
    is_active: true,
    order: 0
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      const response = await adminGetTestimonials(auth.username, auth.password);
      setTestimonials(response.data);
    } catch (error) {
      console.error('Error loading testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingTestimonial({ ...emptyTestimonial, order: testimonials.length });
    setDialogOpen(true);
  };

  const handleEdit = (testimonial) => {
    setEditingTestimonial(testimonial);
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este testimonio?')) return;
    
    try {
      await adminDeleteTestimonial(id, auth.username, auth.password);
      toast.success('Testimonio eliminado');
      loadTestimonials();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editingTestimonial.id) {
        await adminUpdateTestimonial(editingTestimonial.id, editingTestimonial, auth.username, auth.password);
        toast.success('Testimonio actualizado');
      } else {
        await adminCreateTestimonial(editingTestimonial, auth.username, auth.password);
        toast.success('Testimonio creado');
      }
      setDialogOpen(false);
      loadTestimonials();
    } catch (error) {
      toast.error('Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setEditingTestimonial(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="admin-testimonials">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Testimonios</h1>
          <p className="text-gray-400">Gestiona los testimonios de tus clientes.</p>
        </div>
        <Button 
          onClick={handleCreate}
          className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Testimonio
        </Button>
      </motion.div>

      {/* Testimonials Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/5 border-white/10 h-full">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {testimonial.avatar_url ? (
                      <img 
                        src={testimonial.avatar_url} 
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-brand-transmuter-violet/20 flex items-center justify-center">
                        <span className="text-brand-transmuter-violet font-bold">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-white text-sm">{testimonial.name}</h3>
                      <p className="text-xs text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    testimonial.is_active 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {testimonial.is_active ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
                
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${
                        i < testimonial.rating 
                          ? 'text-brand-energy-orange fill-brand-energy-orange' 
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">"{testimonial.content}"</p>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleEdit(testimonial)} 
                    size="sm" 
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <Edit className="w-4 h-4 mr-1" /> Editar
                  </Button>
                  <Button 
                    onClick={() => handleDelete(testimonial.id)} 
                    size="sm" 
                    variant="ghost"
                    className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background-paper border-white/10 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingTestimonial?.id ? 'Editar Testimonio' : 'Nuevo Testimonio'}
            </DialogTitle>
          </DialogHeader>
          
          {editingTestimonial && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Nombre</Label>
                  <Input
                    value={editingTestimonial.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Cargo</Label>
                  <Input
                    value={editingTestimonial.role}
                    onChange={(e) => handleChange('role', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Empresa</Label>
                <Input
                  value={editingTestimonial.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Testimonio</Label>
                <Textarea
                  value={editingTestimonial.content}
                  onChange={(e) => handleChange('content', e.target.value)}
                  rows={4}
                  className="bg-white/5 border-white/10 text-white resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">URL del Avatar</Label>
                <Input
                  value={editingTestimonial.avatar_url}
                  onChange={(e) => handleChange('avatar_url', e.target.value)}
                  placeholder="https://..."
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Valoración</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => handleChange('rating', rating)}
                      className="p-1"
                    >
                      <Star 
                        className={`w-6 h-6 ${
                          rating <= editingTestimonial.rating 
                            ? 'text-brand-energy-orange fill-brand-energy-orange' 
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={editingTestimonial.is_active}
                    onCheckedChange={(checked) => handleChange('is_active', checked)}
                  />
                  <Label className="text-gray-300">Testimonio activo</Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => setDialogOpen(false)} 
                    variant="outline"
                    className="border-white/20 text-white"
                  >
                    Cancelar
                  </Button>
                  <Button 
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {saving ? 'Guardando...' : 'Guardar'}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminTestimonials;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, X, Save, GripVertical } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { adminGetServices, adminCreateService, adminUpdateService, adminDeleteService } from '@/lib/api';
import { toast } from 'sonner';

const iconOptions = ['Brain', 'Handshake', 'Briefcase', 'Sparkles'];

const AdminServices = ({ auth }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [saving, setSaving] = useState(false);

  const emptyService = {
    title: '',
    subtitle: '',
    description: '',
    icon: 'Sparkles',
    color: '#6A4C93',
    features: [],
    cta_text: 'Saber más',
    cta_link: '#contacto',
    order: 0,
    is_active: true
  };

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await adminGetServices(auth.username, auth.password);
      setServices(response.data);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingService({ ...emptyService, order: services.length });
    setDialogOpen(true);
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este servicio?')) return;
    
    try {
      await adminDeleteService(id, auth.username, auth.password);
      toast.success('Servicio eliminado');
      loadServices();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editingService.id) {
        await adminUpdateService(editingService.id, editingService, auth.username, auth.password);
        toast.success('Servicio actualizado');
      } else {
        await adminCreateService(editingService, auth.username, auth.password);
        toast.success('Servicio creado');
      }
      setDialogOpen(false);
      loadServices();
    } catch (error) {
      toast.error('Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setEditingService(prev => ({ ...prev, [field]: value }));
  };

  const handleFeatureChange = (index, value) => {
    const features = [...(editingService.features || [])];
    features[index] = value;
    setEditingService(prev => ({ ...prev, features }));
  };

  const addFeature = () => {
    setEditingService(prev => ({
      ...prev,
      features: [...(prev.features || []), '']
    }));
  };

  const removeFeature = (index) => {
    setEditingService(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="admin-services">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Servicios</h1>
          <p className="text-gray-400">Gestiona los servicios que ofreces.</p>
        </div>
        <Button 
          onClick={handleCreate}
          className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Servicio
        </Button>
      </motion.div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${service.color}20` }}
                    >
                      <span style={{ color: service.color }}>{service.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{service.title}</h3>
                      <p className="text-sm text-gray-500">{service.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      service.is_active 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {service.is_active ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{service.description}</p>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleEdit(service)} 
                    size="sm" 
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <Edit className="w-4 h-4 mr-1" /> Editar
                  </Button>
                  <Button 
                    onClick={() => handleDelete(service.id)} 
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
        <DialogContent className="bg-background-paper border-white/10 max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingService?.id ? 'Editar Servicio' : 'Nuevo Servicio'}
            </DialogTitle>
          </DialogHeader>
          
          {editingService && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Título</Label>
                  <Input
                    value={editingService.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Subtítulo</Label>
                  <Input
                    value={editingService.subtitle}
                    onChange={(e) => handleChange('subtitle', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Descripción</Label>
                <Textarea
                  value={editingService.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={3}
                  className="bg-white/5 border-white/10 text-white resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Icono</Label>
                  <div className="flex gap-2">
                    {iconOptions.map((icon) => (
                      <Button
                        key={icon}
                        type="button"
                        variant={editingService.icon === icon ? 'default' : 'outline'}
                        onClick={() => handleChange('icon', icon)}
                        className={editingService.icon === icon 
                          ? 'bg-brand-transmuter-violet' 
                          : 'border-white/20 text-white'
                        }
                      >
                        {icon}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Color</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={editingService.color}
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="w-12 h-10 p-1 bg-transparent border-white/10"
                    />
                    <Input
                      value={editingService.color}
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="flex-1 bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-gray-300">Características</Label>
                  <Button onClick={addFeature} size="sm" variant="outline" className="border-white/20 text-white">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {editingService.features?.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={feature}
                      onChange={(e) => handleFeatureChange(index, e.target.value)}
                      placeholder={`Característica ${index + 1}`}
                      className="bg-white/5 border-white/10 text-white"
                    />
                    <Button 
                      onClick={() => removeFeature(index)} 
                      size="icon" 
                      variant="ghost"
                      className="text-red-400 hover:text-red-300"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Texto del CTA</Label>
                  <Input
                    value={editingService.cta_text}
                    onChange={(e) => handleChange('cta_text', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Enlace del CTA</Label>
                  <Input
                    value={editingService.cta_link}
                    onChange={(e) => handleChange('cta_link', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={editingService.is_active}
                    onCheckedChange={(checked) => handleChange('is_active', checked)}
                  />
                  <Label className="text-gray-300">Servicio activo</Label>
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

export default AdminServices;

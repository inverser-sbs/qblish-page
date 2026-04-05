import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, X, Save, GripVertical, Image, LayoutGrid, Move } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { adminGetServices, adminCreateService, adminUpdateService, adminDeleteService } from '@/lib/api';
import { toast } from 'sonner';
import ImageInput from './ImageInput';

const iconOptions = ['Brain', 'Handshake', 'Briefcase', 'Sparkles', 'Target', 'Rocket', 'Users', 'Award', 'Lightbulb', 'TrendingUp'];

const layoutSizes = [
  { value: 'small', label: 'Pequeño', colSpan: 1, rowSpan: 1, description: '1x1 - Compacto' },
  { value: 'medium', label: 'Mediano', colSpan: 1, rowSpan: 2, description: '1x2 - Alto' },
  { value: 'large', label: 'Grande', colSpan: 2, rowSpan: 1, description: '2x1 - Ancho' },
  { value: 'featured', label: 'Destacado', colSpan: 2, rowSpan: 2, description: '2x2 - Grande' },
];

const AdminServices = ({ auth }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('content');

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
    layout_size: 'small',
    col_span: 1,
    row_span: 1,
    image_url: null,
    show_image: false,
    is_active: true
  };

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await adminGetServices(auth.username, auth.password);
      setServices(response.data.sort((a, b) => a.order - b.order));
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingService({ ...emptyService, order: services.length });
    setActiveTab('content');
    setDialogOpen(true);
  };

  const handleEdit = (service) => {
    setEditingService({
      ...emptyService,
      ...service
    });
    setActiveTab('content');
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

  const handleLayoutChange = (size) => {
    const layout = layoutSizes.find(l => l.value === size);
    setEditingService(prev => ({
      ...prev,
      layout_size: size,
      col_span: layout?.colSpan || 1,
      row_span: layout?.rowSpan || 1
    }));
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

  const moveService = async (index, direction) => {
    const newServices = [...services];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex < 0 || newIndex >= newServices.length) return;
    
    [newServices[index], newServices[newIndex]] = [newServices[newIndex], newServices[index]];
    
    // Update order for both services
    try {
      await Promise.all([
        adminUpdateService(newServices[index].id, { ...newServices[index], order: index }, auth.username, auth.password),
        adminUpdateService(newServices[newIndex].id, { ...newServices[newIndex], order: newIndex }, auth.username, auth.password)
      ]);
      loadServices();
      toast.success('Orden actualizado');
    } catch (error) {
      toast.error('Error al reordenar');
    }
  };

  const getLayoutBadgeColor = (size) => {
    switch(size) {
      case 'featured': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'large': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'medium': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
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
    <div data-testid="admin-services">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Servicios</h1>
          <p className="text-gray-400">Gestiona los servicios y su disposición en la cuadrícula.</p>
        </div>
        <Button 
          onClick={handleCreate}
          className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Servicio
        </Button>
      </motion.div>

      {/* Layout Preview Info */}
      <Card className="bg-blue-500/10 border-blue-500/30 mb-6">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <LayoutGrid className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-blue-400 font-medium">Configuración de Layout Bento Grid</p>
              <p className="text-sm text-gray-400">
                Cada servicio puede tener diferente tamaño: Pequeño (1x1), Mediano (1x2), Grande (2x1) o Destacado (2x2).
                Usa las flechas para reordenar los servicios.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid Preview */}
      <div className="mb-8">
        <h3 className="text-white font-medium mb-4 flex items-center gap-2">
          <LayoutGrid className="w-4 h-4" /> Vista Previa del Grid
        </h3>
        <div className="grid grid-cols-4 gap-2 p-4 bg-white/5 rounded-xl border border-white/10">
          {services.filter(s => s.is_active).map((service) => (
            <div
              key={service.id}
              className="rounded-lg p-3 text-center text-sm transition-all"
              style={{
                gridColumn: `span ${service.col_span || 1}`,
                gridRow: `span ${service.row_span || 1}`,
                backgroundColor: `${service.color}30`,
                borderLeft: `3px solid ${service.color}`
              }}
            >
              <p className="text-white font-medium truncate">{service.title}</p>
              <p className="text-gray-400 text-xs">{service.layout_size || 'small'}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="space-y-3">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  {/* Order Controls */}
                  <div className="flex flex-col gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => moveService(index, 'up')}
                      disabled={index === 0}
                      className="h-6 w-6 text-gray-400 hover:text-white disabled:opacity-30"
                    >
                      <Move className="w-3 h-3 rotate-180" />
                    </Button>
                    <span className="text-center text-xs text-gray-500">{index + 1}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => moveService(index, 'down')}
                      disabled={index === services.length - 1}
                      className="h-6 w-6 text-gray-400 hover:text-white disabled:opacity-30"
                    >
                      <Move className="w-3 h-3" />
                    </Button>
                  </div>

                  {/* Service Info */}
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${service.color}20` }}
                  >
                    {service.image_url && service.show_image ? (
                      <img src={service.image_url} alt="" className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <span style={{ color: service.color }} className="text-lg">{service.icon}</span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-white truncate">{service.title}</h3>
                      <Badge variant="outline" className={getLayoutBadgeColor(service.layout_size)}>
                        {layoutSizes.find(l => l.value === service.layout_size)?.label || 'Pequeño'}
                      </Badge>
                      {!service.is_active && (
                        <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/30">
                          Inactivo
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 truncate">{service.subtitle}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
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
                      size="icon"
                      variant="ghost"
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {services.length === 0 && (
        <div className="text-center py-16">
          <LayoutGrid className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No hay servicios creados aún.</p>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background-paper border-white/10 max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingService?.id ? 'Editar Servicio' : 'Nuevo Servicio'}
            </DialogTitle>
          </DialogHeader>
          
          {editingService && (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white/5 border border-white/10 mb-6">
                <TabsTrigger value="content" className="data-[state=active]:bg-brand-transmuter-violet/50">
                  Contenido
                </TabsTrigger>
                <TabsTrigger value="layout" className="data-[state=active]:bg-brand-transmuter-violet/50">
                  Layout & Imagen
                </TabsTrigger>
                <TabsTrigger value="style" className="data-[state=active]:bg-brand-transmuter-violet/50">
                  Estilo & CTA
                </TabsTrigger>
              </TabsList>

              {/* Content Tab */}
              <TabsContent value="content" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Título *</Label>
                    <Input
                      value={editingService.title}
                      onChange={(e) => handleChange('title', e.target.value)}
                      placeholder="Nombre del servicio"
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300">Subtítulo</Label>
                    <Input
                      value={editingService.subtitle}
                      onChange={(e) => handleChange('subtitle', e.target.value)}
                      placeholder="Breve descripción"
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-300">Descripción</Label>
                  <Textarea
                    value={editingService.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    rows={4}
                    placeholder="Descripción detallada del servicio..."
                    className="bg-white/5 border-white/10 text-white resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-gray-300">Características</Label>
                    <Button onClick={addFeature} size="sm" variant="outline" className="border-white/20 text-white">
                      <Plus className="w-4 h-4 mr-1" /> Agregar
                    </Button>
                  </div>
                  <div className="space-y-2">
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
                          className="text-red-400 hover:text-red-300 shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Layout Tab */}
              <TabsContent value="layout" className="space-y-6">
                <div className="space-y-4">
                  <Label className="text-gray-300">Tamaño en la Cuadrícula</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {layoutSizes.map((layout) => (
                      <div
                        key={layout.value}
                        onClick={() => handleLayoutChange(layout.value)}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          editingService.layout_size === layout.value
                            ? 'border-brand-energy-orange bg-brand-energy-orange/10'
                            : 'border-white/10 hover:border-white/30 bg-white/5'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-white">{layout.label}</span>
                          <Badge variant="outline" className="border-white/20 text-gray-400">
                            {layout.colSpan}x{layout.rowSpan}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-500">{layout.description}</p>
                        {/* Mini preview */}
                        <div className="mt-3 grid grid-cols-2 gap-1 w-16">
                          <div 
                            className={`bg-brand-transmuter-violet/50 rounded ${
                              layout.colSpan === 2 ? 'col-span-2' : ''
                            } ${
                              layout.rowSpan === 2 ? 'row-span-2 h-8' : 'h-4'
                            }`}
                          />
                          {layout.colSpan === 1 && <div className="bg-white/10 rounded h-4" />}
                          {layout.rowSpan === 1 && layout.colSpan === 1 && (
                            <>
                              <div className="bg-white/10 rounded h-4" />
                              <div className="bg-white/10 rounded h-4" />
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-gray-300">Mostrar Imagen</Label>
                      <p className="text-sm text-gray-500">Usar imagen en lugar de icono</p>
                    </div>
                    <Switch
                      checked={editingService.show_image}
                      onCheckedChange={(checked) => handleChange('show_image', checked)}
                    />
                  </div>

                  {editingService.show_image && (
                    <ImageInput
                      id="image_url"
                      label="Imagen del Servicio"
                      value={editingService.image_url || ''}
                      onChange={(e) => handleChange('image_url', e.target.value)}
                      auth={auth}
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-300">Orden Manual</Label>
                  <Input
                    type="number"
                    value={editingService.order}
                    onChange={(e) => handleChange('order', parseInt(e.target.value) || 0)}
                    className="bg-white/5 border-white/10 text-white w-24"
                  />
                  <p className="text-xs text-gray-500">Menor número = aparece primero</p>
                </div>
              </TabsContent>

              {/* Style Tab */}
              <TabsContent value="style" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Icono</Label>
                    <Select value={editingService.icon} onValueChange={(v) => handleChange('icon', v)}>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background-paper border-white/10">
                        {iconOptions.map((icon) => (
                          <SelectItem key={icon} value={icon}>{icon}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300">Color del Servicio</Label>
                    <div className="flex gap-2">
                      <Input
                        type="color"
                        value={editingService.color}
                        onChange={(e) => handleChange('color', e.target.value)}
                        className="w-12 h-10 p-1 bg-transparent border-white/10 cursor-pointer"
                      />
                      <Input
                        value={editingService.color}
                        onChange={(e) => handleChange('color', e.target.value)}
                        className="flex-1 bg-white/5 border-white/10 text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Texto del Botón</Label>
                    <Input
                      value={editingService.cta_text}
                      onChange={(e) => handleChange('cta_text', e.target.value)}
                      placeholder="Saber más"
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300">Enlace del Botón</Label>
                    <Input
                      value={editingService.cta_link}
                      onChange={(e) => handleChange('cta_link', e.target.value)}
                      placeholder="#contacto"
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <Switch
                    checked={editingService.is_active}
                    onCheckedChange={(checked) => handleChange('is_active', checked)}
                  />
                  <Label className="text-gray-300">Servicio activo (visible en el sitio)</Label>
                </div>
              </TabsContent>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-6 border-t border-white/10 mt-6">
                <Button 
                  onClick={() => setDialogOpen(false)} 
                  variant="outline"
                  className="border-white/20 text-white"
                >
                  Cancelar
                </Button>
                <Button 
                  onClick={handleSave}
                  disabled={saving || !editingService.title}
                  className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Guardando...' : 'Guardar Servicio'}
                </Button>
              </div>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminServices;

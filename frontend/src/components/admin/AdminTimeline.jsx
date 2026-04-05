import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Save, Move, Calendar, Briefcase, Brain, Rocket, Sparkles, Globe, Award, Target, Users, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { adminGetTimeline, adminCreateTimelineEvent, adminUpdateTimelineEvent, adminDeleteTimelineEvent } from '@/lib/api';
import { toast } from 'sonner';
import ImageInput from './ImageInput';

const iconOptions = [
  { value: 'Briefcase', label: 'Maletín', icon: Briefcase },
  { value: 'Brain', label: 'Cerebro', icon: Brain },
  { value: 'Rocket', label: 'Cohete', icon: Rocket },
  { value: 'Sparkles', label: 'Estrellas', icon: Sparkles },
  { value: 'Globe', label: 'Globo', icon: Globe },
  { value: 'Award', label: 'Premio', icon: Award },
  { value: 'Target', label: 'Objetivo', icon: Target },
  { value: 'Users', label: 'Usuarios', icon: Users },
  { value: 'GraduationCap', label: 'Graduación', icon: GraduationCap },
  { value: 'Calendar', label: 'Calendario', icon: Calendar },
];

const iconMap = {
  Briefcase, Brain, Rocket, Sparkles, Globe, Award, Target, Users, GraduationCap, Calendar
};

const AdminTimeline = ({ auth }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [saving, setSaving] = useState(false);

  const emptyEvent = {
    title: '',
    subtitle: '',
    description: '',
    year: '',
    image_url: '',
    icon: 'Briefcase',
    color: '#6A4C93',
    is_active: true,
    order: 0
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const response = await adminGetTimeline(auth.username, auth.password);
      setEvents(response.data.sort((a, b) => a.order - b.order));
    } catch (error) {
      console.error('Error loading timeline:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingEvent({ ...emptyEvent, order: events.length });
    setDialogOpen(true);
  };

  const handleEdit = (event) => {
    setEditingEvent({ ...emptyEvent, ...event });
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este evento?')) return;
    
    try {
      await adminDeleteTimelineEvent(id, auth.username, auth.password);
      toast.success('Evento eliminado');
      loadEvents();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const handleSave = async () => {
    if (!editingEvent.title || !editingEvent.year) {
      toast.error('El título y año son requeridos');
      return;
    }

    setSaving(true);
    try {
      if (editingEvent.id) {
        await adminUpdateTimelineEvent(editingEvent.id, editingEvent, auth.username, auth.password);
        toast.success('Evento actualizado');
      } else {
        await adminCreateTimelineEvent(editingEvent, auth.username, auth.password);
        toast.success('Evento creado');
      }
      setDialogOpen(false);
      loadEvents();
    } catch (error) {
      toast.error('Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setEditingEvent(prev => ({ ...prev, [field]: value }));
  };

  const moveEvent = async (index, direction) => {
    const newEvents = [...events];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex < 0 || newIndex >= newEvents.length) return;
    
    try {
      await Promise.all([
        adminUpdateTimelineEvent(newEvents[index].id, { ...newEvents[index], order: newIndex }, auth.username, auth.password),
        adminUpdateTimelineEvent(newEvents[newIndex].id, { ...newEvents[newIndex], order: index }, auth.username, auth.password)
      ]);
      loadEvents();
      toast.success('Orden actualizado');
    } catch (error) {
      toast.error('Error al reordenar');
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
    <div data-testid="admin-timeline">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Línea de Tiempo</h1>
          <p className="text-gray-400">Gestiona las etapas de tu trayectoria profesional.</p>
        </div>
        <Button 
          onClick={handleCreate}
          className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nueva Etapa
        </Button>
      </motion.div>

      {/* Info Card */}
      <Card className="bg-blue-500/10 border-blue-500/30 mb-6">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-blue-400 font-medium">Cronología de tu Trayectoria</p>
              <p className="text-sm text-gray-400">
                Los eventos se mostrarán ordenados en la página pública. Puedes asignar una imagen a cada etapa para hacerla más visual.
                El enlace "Ver mi trayectoria" aparecerá en la sección Sobre Mí.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline Preview */}
      <div className="mb-8">
        <h3 className="text-white font-medium mb-4">Vista Previa de la Línea</h3>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-white/20" />
          
          <div className="space-y-4">
            {events.filter(e => e.is_active).map((event, index) => {
              const IconComponent = iconMap[event.icon] || Briefcase;
              return (
                <div key={event.id} className="flex items-start gap-4 relative">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 z-10"
                    style={{ backgroundColor: `${event.color}30`, borderColor: event.color, borderWidth: 2 }}
                  >
                    <IconComponent className="w-6 h-6" style={{ color: event.color }} />
                  </div>
                  <div className="pt-3">
                    <Badge variant="outline" className="mb-1" style={{ borderColor: event.color, color: event.color }}>
                      {event.year}
                    </Badge>
                    <h4 className="text-white font-semibold">{event.title}</h4>
                    <p className="text-gray-500 text-sm">{event.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        {events.map((event, index) => {
          const IconComponent = iconMap[event.icon] || Briefcase;
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className={`bg-white/5 border-white/10 ${!event.is_active ? 'opacity-50' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {/* Order Controls */}
                    <div className="flex flex-col gap-1 shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => moveEvent(index, 'up')}
                        disabled={index === 0}
                        className="h-6 w-6 text-gray-400 hover:text-white disabled:opacity-30"
                      >
                        <Move className="w-3 h-3 rotate-180" />
                      </Button>
                      <span className="text-center text-xs text-gray-500">{index + 1}</span>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => moveEvent(index, 'down')}
                        disabled={index === events.length - 1}
                        className="h-6 w-6 text-gray-400 hover:text-white disabled:opacity-30"
                      >
                        <Move className="w-3 h-3" />
                      </Button>
                    </div>

                    {/* Icon */}
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${event.color}20` }}
                    >
                      <IconComponent className="w-6 h-6" style={{ color: event.color }} />
                    </div>

                    {/* Event Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="shrink-0" style={{ borderColor: event.color, color: event.color }}>
                          {event.year}
                        </Badge>
                        <h3 className="font-semibold text-white truncate">{event.title}</h3>
                        {!event.is_active && (
                          <Badge variant="outline" className="border-red-500/30 text-red-400">
                            Oculto
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 truncate">{event.subtitle}</p>
                    </div>

                    {/* Image indicator */}
                    {event.image_url && (
                      <img 
                        src={event.image_url} 
                        alt="" 
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                      />
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                      <Button 
                        onClick={() => handleEdit(event)} 
                        size="sm" 
                        variant="outline"
                        className="border-white/20 text-white hover:bg-white/10"
                      >
                        <Edit className="w-4 h-4 mr-1" /> Editar
                      </Button>
                      <Button 
                        onClick={() => handleDelete(event.id)} 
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
          );
        })}
      </div>

      {events.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No hay eventos en la línea de tiempo.</p>
          <p className="text-gray-500 text-sm mt-2">Crea el primer evento para comenzar.</p>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background-paper border-white/10 max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingEvent?.id ? 'Editar Etapa' : 'Nueva Etapa'}
            </DialogTitle>
          </DialogHeader>
          
          {editingEvent && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label className="text-gray-300">Título *</Label>
                  <Input
                    value={editingEvent.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="Ej: Certificación en PNL"
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Año *</Label>
                  <Input
                    value={editingEvent.year}
                    onChange={(e) => handleChange('year', e.target.value)}
                    placeholder="2020"
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Subtítulo</Label>
                <Input
                  value={editingEvent.subtitle}
                  onChange={(e) => handleChange('subtitle', e.target.value)}
                  placeholder="Breve descripción"
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Descripción</Label>
                <Textarea
                  value={editingEvent.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={3}
                  placeholder="Describe esta etapa de tu trayectoria..."
                  className="bg-white/5 border-white/10 text-white resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Icono</Label>
                  <Select value={editingEvent.icon} onValueChange={(v) => handleChange('icon', v)}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-background-paper border-white/10">
                      {iconOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          <span className="flex items-center gap-2">
                            <option.icon className="w-4 h-4" />
                            {option.label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Color</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={editingEvent.color}
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="w-12 h-10 p-1 bg-transparent border-white/10 cursor-pointer"
                    />
                    <Input
                      value={editingEvent.color}
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="flex-1 bg-white/5 border-white/10 text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <ImageInput
                id="image_url"
                label="Imagen de la Etapa (opcional)"
                value={editingEvent.image_url || ''}
                onChange={(e) => handleChange('image_url', e.target.value)}
                auth={auth}
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Orden</Label>
                  <Input
                    type="number"
                    value={editingEvent.order}
                    onChange={(e) => handleChange('order', parseInt(e.target.value) || 0)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="flex items-center justify-between pt-8">
                  <Label className="text-gray-300">Visible</Label>
                  <Switch
                    checked={editingEvent.is_active}
                    onCheckedChange={(checked) => handleChange('is_active', checked)}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button 
                  onClick={() => setDialogOpen(false)} 
                  variant="outline"
                  className="border-white/20 text-white"
                >
                  Cancelar
                </Button>
                <Button 
                  onClick={handleSave}
                  disabled={saving || !editingEvent.title || !editingEvent.year}
                  className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Guardando...' : 'Guardar'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminTimeline;

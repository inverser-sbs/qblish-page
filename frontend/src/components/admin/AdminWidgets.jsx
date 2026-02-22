import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Plus, Save, Trash2, Eye, EyeOff } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { adminGetWidgets, adminCreateWidget, adminUpdateWidget, adminDeleteWidget } from '@/lib/api';
import { toast } from 'sonner';

const locationOptions = [
  { value: 'header', label: 'Cabecera' },
  { value: 'footer', label: 'Pie de página' },
  { value: 'before_contact', label: 'Antes de Contacto' },
  { value: 'after_hero', label: 'Después del Hero' },
  { value: 'sidebar', label: 'Barra lateral' },
];

const emptyWidget = {
  name: '',
  location: 'footer',
  html_content: '',
  is_active: true,
  order: 0
};

const AdminWidgets = ({ auth }) => {
  const [widgets, setWidgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingWidget, setEditingWidget] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewHtml, setPreviewHtml] = useState('');

  useEffect(() => {
    loadWidgets();
  }, []);

  const loadWidgets = async () => {
    try {
      const response = await adminGetWidgets(auth.username, auth.password);
      setWidgets(response.data);
    } catch (error) {
      console.error('Error loading widgets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingWidget({ ...emptyWidget });
    setIsDialogOpen(true);
  };

  const handleEdit = (widget) => {
    setEditingWidget({ ...widget });
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    if (!editingWidget.name || !editingWidget.html_content) {
      toast.error('Nombre y contenido HTML son requeridos');
      return;
    }

    setSaving(true);
    try {
      if (editingWidget.id) {
        await adminUpdateWidget(editingWidget.id, editingWidget, auth.username, auth.password);
        toast.success('Widget actualizado');
      } else {
        await adminCreateWidget(editingWidget, auth.username, auth.password);
        toast.success('Widget creado');
      }
      setIsDialogOpen(false);
      setEditingWidget(null);
      loadWidgets();
    } catch (error) {
      toast.error('Error al guardar el widget');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este widget?')) return;
    
    try {
      await adminDeleteWidget(id, auth.username, auth.password);
      toast.success('Widget eliminado');
      loadWidgets();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const handleChange = (field, value) => {
    setEditingWidget(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="admin-widgets">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Widgets HTML</h1>
          <p className="text-gray-400">Agrega código HTML personalizado a diferentes secciones del sitio.</p>
        </div>
        <Button onClick={handleCreate} className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Widget
        </Button>
      </motion.div>

      {/* Info Card */}
      <Card className="bg-blue-500/10 border-blue-500/30 mb-8">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Code className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-blue-400 font-medium">Sobre los Widgets HTML</p>
              <p className="text-sm text-gray-400">
                Los widgets permiten incrustar código HTML personalizado como formularios de terceros, 
                scripts de análisis, badges, botones de redes sociales, etc.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Widgets List */}
      <div className="grid gap-4">
        {widgets.map((widget, index) => (
          <motion.div
            key={widget.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      widget.is_active ? 'bg-green-500/20' : 'bg-gray-500/20'
                    }`}>
                      <Code className={`w-5 h-5 ${widget.is_active ? 'text-green-400' : 'text-gray-400'}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white">{widget.name}</h3>
                        <Badge variant="outline" className="border-white/20 text-gray-400">
                          {locationOptions.find(l => l.value === widget.location)?.label || widget.location}
                        </Badge>
                        {!widget.is_active && (
                          <Badge variant="outline" className="border-gray-500/50 text-gray-500">
                            Inactivo
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Orden: {widget.order} | {widget.html_content.length} caracteres
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => setPreviewHtml(widget.html_content)}
                          className="text-gray-400 hover:text-white"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-background-paper border-white/10 max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-white">Vista Previa: {widget.name}</DialogTitle>
                        </DialogHeader>
                        <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10 overflow-auto max-h-96">
                          <div dangerouslySetInnerHTML={{ __html: widget.html_content }} />
                        </div>
                        <div className="mt-4">
                          <Label className="text-gray-400">Código HTML:</Label>
                          <pre className="mt-2 p-4 bg-black/50 rounded-lg text-xs text-gray-300 overflow-auto max-h-48">
                            {widget.html_content}
                          </pre>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button 
                      onClick={() => handleEdit(widget)} 
                      variant="ghost" 
                      size="sm"
                      className="text-gray-400 hover:text-white"
                    >
                      Editar
                    </Button>
                    <Button 
                      onClick={() => handleDelete(widget.id)} 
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

      {widgets.length === 0 && (
        <div className="text-center py-16">
          <Code className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No hay widgets creados aún.</p>
          <p className="text-gray-500 text-sm mt-2">Crea tu primer widget para agregar código HTML personalizado.</p>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-background-paper border-white/10 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingWidget?.id ? 'Editar Widget' : 'Nuevo Widget'}
            </DialogTitle>
          </DialogHeader>
          
          {editingWidget && (
            <div className="space-y-6 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-300">Nombre del Widget *</Label>
                  <Input
                    id="name"
                    value={editingWidget.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Ej: Badge de WhatsApp"
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-gray-300">Ubicación</Label>
                  <Select 
                    value={editingWidget.location} 
                    onValueChange={(value) => handleChange('location', value)}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-background-paper border-white/10">
                      {locationOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="order" className="text-gray-300">Orden</Label>
                  <Input
                    id="order"
                    type="number"
                    value={editingWidget.order}
                    onChange={(e) => handleChange('order', parseInt(e.target.value) || 0)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-300">Estado</Label>
                  <div className="flex items-center gap-3 h-10">
                    <Switch
                      checked={editingWidget.is_active}
                      onCheckedChange={(checked) => handleChange('is_active', checked)}
                    />
                    <span className={editingWidget.is_active ? 'text-green-400' : 'text-gray-500'}>
                      {editingWidget.is_active ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="html_content" className="text-gray-300">Código HTML *</Label>
                <Textarea
                  id="html_content"
                  value={editingWidget.html_content}
                  onChange={(e) => handleChange('html_content', e.target.value)}
                  placeholder="<div>Tu código HTML aquí...</div>"
                  rows={10}
                  className="bg-white/5 border-white/10 text-white font-mono text-sm resize-none"
                />
                <p className="text-xs text-gray-500">
                  Puedes incluir scripts, estilos inline, iframes, etc.
                </p>
              </div>

              <div className="flex justify-end gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                  className="border-white/20 text-gray-400"
                >
                  Cancelar
                </Button>
                <Button 
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Guardando...' : 'Guardar Widget'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminWidgets;

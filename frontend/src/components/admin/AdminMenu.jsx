import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Save, Move, ExternalLink, Link, Eye, EyeOff, Menu } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { adminGetMenu, adminCreateMenuItem, adminUpdateMenuItem, adminDeleteMenuItem } from '@/lib/api';
import { toast } from 'sonner';

const locationOptions = [
  { value: 'header', label: 'Menú Principal (Header)' },
  { value: 'footer', label: 'Menú Footer' },
  { value: 'mobile', label: 'Menú Móvil' },
];

const iconOptions = [
  { value: 'none', label: 'Sin icono' },
  { value: 'Home', label: 'Inicio' },
  { value: 'User', label: 'Usuario' },
  { value: 'Briefcase', label: 'Servicios' },
  { value: 'MessageSquare', label: 'Testimonios' },
  { value: 'BookOpen', label: 'Blog' },
  { value: 'Mail', label: 'Contacto' },
  { value: 'Phone', label: 'Teléfono' },
  { value: 'Calendar', label: 'Calendario' },
  { value: 'Info', label: 'Info' },
];

const AdminMenu = ({ auth }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [activeLocation, setActiveLocation] = useState('header');

  const emptyItem = {
    label: '',
    link: '',
    icon: '',
    is_external: false,
    is_active: true,
    order: 0,
    parent_id: null,
    menu_location: 'header'
  };

  useEffect(() => {
    loadMenuItems();
  }, []);

  const loadMenuItems = async () => {
    try {
      const response = await adminGetMenu(auth.username, auth.password);
      setMenuItems(response.data);
    } catch (error) {
      console.error('Error loading menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = menuItems
    .filter(item => item.menu_location === activeLocation)
    .sort((a, b) => a.order - b.order);

  const handleCreate = () => {
    setEditingItem({ 
      ...emptyItem, 
      menu_location: activeLocation,
      order: filteredItems.length 
    });
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem({ ...emptyItem, ...item });
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este item del menú?')) return;
    
    try {
      await adminDeleteMenuItem(id, auth.username, auth.password);
      toast.success('Item eliminado');
      loadMenuItems();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const handleSave = async () => {
    if (!editingItem.label || !editingItem.link) {
      toast.error('El nombre y enlace son requeridos');
      return;
    }

    setSaving(true);
    try {
      if (editingItem.id) {
        await adminUpdateMenuItem(editingItem.id, editingItem, auth.username, auth.password);
        toast.success('Item actualizado');
      } else {
        await adminCreateMenuItem(editingItem, auth.username, auth.password);
        toast.success('Item creado');
      }
      setDialogOpen(false);
      loadMenuItems();
    } catch (error) {
      toast.error('Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setEditingItem(prev => ({ ...prev, [field]: value }));
  };

  const moveItem = async (index, direction) => {
    const items = [...filteredItems];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex < 0 || newIndex >= items.length) return;
    
    try {
      await Promise.all([
        adminUpdateMenuItem(items[index].id, { ...items[index], order: newIndex }, auth.username, auth.password),
        adminUpdateMenuItem(items[newIndex].id, { ...items[newIndex], order: index }, auth.username, auth.password)
      ]);
      loadMenuItems();
      toast.success('Orden actualizado');
    } catch (error) {
      toast.error('Error al reordenar');
    }
  };

  const toggleActive = async (item) => {
    try {
      await adminUpdateMenuItem(item.id, { ...item, is_active: !item.is_active }, auth.username, auth.password);
      loadMenuItems();
      toast.success(item.is_active ? 'Item desactivado' : 'Item activado');
    } catch (error) {
      toast.error('Error al cambiar estado');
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
    <div data-testid="admin-menu">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Gestión de Menús</h1>
          <p className="text-gray-400">Administra los items de navegación del sitio.</p>
        </div>
        <Button 
          onClick={handleCreate}
          className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Item
        </Button>
      </motion.div>

      {/* Info Card */}
      <Card className="bg-blue-500/10 border-blue-500/30 mb-6">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Menu className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-blue-400 font-medium">Configuración de Menús</p>
              <p className="text-sm text-gray-400">
                Los enlaces internos deben comenzar con # (ej: #servicios) o / (ej: /blog). 
                Los enlaces externos se abrirán en una nueva pestaña.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Tabs */}
      <Tabs value={activeLocation} onValueChange={setActiveLocation} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-white/5 border border-white/10 mb-6">
          {locationOptions.map(loc => (
            <TabsTrigger 
              key={loc.value} 
              value={loc.value}
              className="data-[state=active]:bg-brand-transmuter-violet/50"
            >
              {loc.label}
              <Badge variant="outline" className="ml-2 border-white/20 text-gray-400">
                {menuItems.filter(i => i.menu_location === loc.value).length}
              </Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        {locationOptions.map(loc => (
          <TabsContent key={loc.value} value={loc.value}>
            {/* Menu Items List */}
            <div className="space-y-3">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`bg-white/5 border-white/10 ${!item.is_active ? 'opacity-50' : ''}`}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        {/* Order Controls */}
                        <div className="flex flex-col gap-1 shrink-0">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => moveItem(index, 'up')}
                            disabled={index === 0}
                            className="h-6 w-6 text-gray-400 hover:text-white disabled:opacity-30"
                          >
                            <Move className="w-3 h-3 rotate-180" />
                          </Button>
                          <span className="text-center text-xs text-gray-500">{index + 1}</span>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => moveItem(index, 'down')}
                            disabled={index === filteredItems.length - 1}
                            className="h-6 w-6 text-gray-400 hover:text-white disabled:opacity-30"
                          >
                            <Move className="w-3 h-3" />
                          </Button>
                        </div>

                        {/* Item Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-white">{item.label}</h3>
                            {item.is_external && (
                              <Badge variant="outline" className="border-blue-500/30 text-blue-400">
                                <ExternalLink className="w-3 h-3 mr-1" />
                                Externo
                              </Badge>
                            )}
                            {!item.is_active && (
                              <Badge variant="outline" className="border-red-500/30 text-red-400">
                                Oculto
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Link className="w-3 h-3" />
                            {item.link}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => toggleActive(item)}
                            className="text-gray-400 hover:text-white"
                            title={item.is_active ? 'Ocultar' : 'Mostrar'}
                          >
                            {item.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                          </Button>
                          <Button 
                            onClick={() => handleEdit(item)} 
                            size="sm" 
                            variant="outline"
                            className="border-white/20 text-white hover:bg-white/10"
                          >
                            <Edit className="w-4 h-4 mr-1" /> Editar
                          </Button>
                          <Button 
                            onClick={() => handleDelete(item.id)} 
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

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <Menu className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No hay items en este menú.</p>
                <p className="text-gray-500 text-sm mt-2">Crea el primer item para comenzar.</p>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background-paper border-white/10 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingItem?.id ? 'Editar Item de Menú' : 'Nuevo Item de Menú'}
            </DialogTitle>
          </DialogHeader>
          
          {editingItem && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Nombre del Item *</Label>
                <Input
                  value={editingItem.label}
                  onChange={(e) => handleChange('label', e.target.value)}
                  placeholder="Ej: Servicios"
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Enlace *</Label>
                <Input
                  value={editingItem.link}
                  onChange={(e) => handleChange('link', e.target.value)}
                  placeholder="Ej: #servicios o /blog o https://..."
                  className="bg-white/5 border-white/10 text-white"
                />
                <p className="text-xs text-gray-500">
                  Interno: #seccion o /pagina | Externo: https://...
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Ubicación</Label>
                  <Select 
                    value={editingItem.menu_location} 
                    onValueChange={(v) => handleChange('menu_location', v)}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-background-paper border-white/10">
                      {locationOptions.map(loc => (
                        <SelectItem key={loc.value} value={loc.value}>{loc.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-300">Icono (opcional)</Label>
                  <Select 
                    value={editingItem.icon || 'none'} 
                    onValueChange={(v) => handleChange('icon', v === 'none' ? '' : v)}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue placeholder="Sin icono" />
                    </SelectTrigger>
                    <SelectContent className="bg-background-paper border-white/10">
                      {iconOptions.map(icon => (
                        <SelectItem key={icon.value} value={icon.value}>{icon.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Orden</Label>
                <Input
                  type="number"
                  value={editingItem.order}
                  onChange={(e) => handleChange('order', parseInt(e.target.value) || 0)}
                  className="bg-white/5 border-white/10 text-white w-24"
                />
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-gray-300">Enlace externo</Label>
                    <p className="text-xs text-gray-500">Se abrirá en nueva pestaña</p>
                  </div>
                  <Switch
                    checked={editingItem.is_external}
                    onCheckedChange={(checked) => handleChange('is_external', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-gray-300">Visible</Label>
                    <p className="text-xs text-gray-500">Mostrar en el menú</p>
                  </div>
                  <Switch
                    checked={editingItem.is_active}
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
                  disabled={saving || !editingItem.label || !editingItem.link}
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

export default AdminMenu;

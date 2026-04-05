import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Star, Save, Check, X, Move, Clock, CheckCircle, Link2, Copy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  adminGetTestimonials, 
  adminCreateTestimonial, 
  adminUpdateTestimonial, 
  adminDeleteTestimonial,
  adminApproveTestimonial,
  adminRejectTestimonial 
} from '@/lib/api';
import { toast } from 'sonner';
import ImageInput from './ImageInput';

const AdminTestimonials = ({ auth }) => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('approved');
  const [linkCopied, setLinkCopied] = useState(false);

  const emptyTestimonial = {
    name: '',
    role: '',
    company: '',
    content: '',
    avatar_url: '',
    rating: 5,
    is_active: true,
    is_approved: true,
    order: 0,
    email: '',
    source: 'admin'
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

  const approvedTestimonials = testimonials.filter(t => t.is_approved);
  const pendingTestimonials = testimonials.filter(t => !t.is_approved);

  const handleCreate = () => {
    setEditingTestimonial({ ...emptyTestimonial, order: testimonials.length });
    setDialogOpen(true);
  };

  const handleEdit = (testimonial) => {
    setEditingTestimonial({ ...emptyTestimonial, ...testimonial });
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

  const handleApprove = async (id) => {
    try {
      await adminApproveTestimonial(id, auth.username, auth.password);
      toast.success('Testimonio aprobado y publicado');
      loadTestimonials();
    } catch (error) {
      toast.error('Error al aprobar');
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm('¿Estás seguro de rechazar este testimonio? Se eliminará permanentemente.')) return;
    
    try {
      await adminRejectTestimonial(id, auth.username, auth.password);
      toast.success('Testimonio rechazado');
      loadTestimonials();
    } catch (error) {
      toast.error('Error al rechazar');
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

  const moveTestimonial = async (index, direction) => {
    const approved = approvedTestimonials.sort((a, b) => a.order - b.order);
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex < 0 || newIndex >= approved.length) return;
    
    try {
      await Promise.all([
        adminUpdateTestimonial(approved[index].id, { ...approved[index], order: newIndex }, auth.username, auth.password),
        adminUpdateTestimonial(approved[newIndex].id, { ...approved[newIndex], order: index }, auth.username, auth.password)
      ]);
      loadTestimonials();
      toast.success('Orden actualizado');
    } catch (error) {
      toast.error('Error al reordenar');
    }
  };

  const copyPublicLink = async () => {
    const link = `${window.location.origin}/testimonio`;
    await navigator.clipboard.writeText(link);
    setLinkCopied(true);
    toast.success('Enlace copiado al portapapeles');
    setTimeout(() => setLinkCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const TestimonialCard = ({ testimonial, showActions = true, isPending = false }) => (
    <Card className={`bg-white/5 border-white/10 h-full ${isPending ? 'border-l-4 border-l-yellow-500' : ''}`}>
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
          <div className="flex flex-col items-end gap-1">
            {isPending ? (
              <Badge variant="outline" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                <Clock className="w-3 h-3 mr-1" /> Pendiente
              </Badge>
            ) : (
              <span className={`text-xs px-2 py-1 rounded-full ${
                testimonial.is_active 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {testimonial.is_active ? 'Activo' : 'Inactivo'}
              </span>
            )}
            {testimonial.source === 'public' && (
              <Badge variant="outline" className="text-xs border-blue-500/30 text-blue-400">
                Público
              </Badge>
            )}
          </div>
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
        
        {testimonial.email && (
          <p className="text-xs text-gray-500 mb-3">Email: {testimonial.email}</p>
        )}
        
        {showActions && (
          <div className="flex gap-2 flex-wrap">
            {isPending ? (
              <>
                <Button 
                  onClick={() => handleApprove(testimonial.id)} 
                  size="sm"
                  className="bg-green-600 hover:bg-green-500 text-white"
                >
                  <Check className="w-4 h-4 mr-1" /> Aprobar
                </Button>
                <Button 
                  onClick={() => handleEdit(testimonial)} 
                  size="sm" 
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Edit className="w-4 h-4 mr-1" /> Editar
                </Button>
                <Button 
                  onClick={() => handleReject(testimonial.id)} 
                  size="sm" 
                  variant="ghost"
                  className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                >
                  <X className="w-4 h-4" /> Rechazar
                </Button>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );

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

      {/* Public Link Card */}
      <Card className="bg-blue-500/10 border-blue-500/30 mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-3">
              <Link2 className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-blue-400 font-medium">Enlace Público para Testimonios</p>
                <p className="text-sm text-gray-400">
                  Comparte este enlace con tus clientes para que puedan dejar testimonios.
                </p>
                <code className="text-xs text-blue-300 bg-blue-500/10 px-2 py-1 rounded mt-2 inline-block">
                  {window.location.origin}/testimonio
                </code>
              </div>
            </div>
            <Button onClick={copyPublicLink} variant="outline" className="border-blue-500/30 text-blue-400">
              {linkCopied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
              {linkCopied ? 'Copiado' : 'Copiar'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-white/5 border border-white/10 mb-6">
          <TabsTrigger value="approved" className="data-[state=active]:bg-brand-transmuter-violet/50">
            <CheckCircle className="w-4 h-4 mr-2" />
            Aprobados ({approvedTestimonials.length})
          </TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:bg-yellow-500/50">
            <Clock className="w-4 h-4 mr-2" />
            Pendientes ({pendingTestimonials.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="approved">
          {/* Approved testimonials with ordering */}
          <div className="space-y-3">
            {approvedTestimonials.sort((a, b) => a.order - b.order).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4"
              >
                {/* Order Controls */}
                <div className="flex flex-col gap-1 shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => moveTestimonial(index, 'up')}
                    disabled={index === 0}
                    className="h-6 w-6 text-gray-400 hover:text-white disabled:opacity-30"
                  >
                    <Move className="w-3 h-3 rotate-180" />
                  </Button>
                  <span className="text-center text-xs text-gray-500">{index + 1}</span>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => moveTestimonial(index, 'down')}
                    disabled={index === approvedTestimonials.length - 1}
                    className="h-6 w-6 text-gray-400 hover:text-white disabled:opacity-30"
                  >
                    <Move className="w-3 h-3" />
                  </Button>
                </div>
                <div className="flex-1">
                  <TestimonialCard testimonial={testimonial} />
                </div>
              </motion.div>
            ))}
          </div>

          {approvedTestimonials.length === 0 && (
            <div className="text-center py-12">
              <CheckCircle className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No hay testimonios aprobados.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="pending">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <TestimonialCard testimonial={testimonial} isPending />
              </motion.div>
            ))}
          </div>

          {pendingTestimonials.length === 0 && (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No hay testimonios pendientes de aprobación.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background-paper border-white/10 max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingTestimonial?.id ? 'Editar Testimonio' : 'Nuevo Testimonio'}
            </DialogTitle>
          </DialogHeader>
          
          {editingTestimonial && (
            <div className="space-y-4 py-4">
              {/* Avatar/Photo */}
              <ImageInput
                id="avatar_url"
                label="Foto del Cliente"
                value={editingTestimonial.avatar_url || ''}
                onChange={(e) => handleChange('avatar_url', e.target.value)}
                auth={auth}
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Nombre *</Label>
                  <Input
                    value={editingTestimonial.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Cargo *</Label>
                  <Input
                    value={editingTestimonial.role}
                    onChange={(e) => handleChange('role', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Empresa</Label>
                  <Input
                    value={editingTestimonial.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Email</Label>
                  <Input
                    type="email"
                    value={editingTestimonial.email || ''}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Testimonio *</Label>
                <Textarea
                  value={editingTestimonial.content}
                  onChange={(e) => handleChange('content', e.target.value)}
                  rows={4}
                  className="bg-white/5 border-white/10 text-white resize-none"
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
                      className="p-1 focus:outline-none"
                    >
                      <Star 
                        className={`w-7 h-7 transition-transform hover:scale-110 ${
                          rating <= editingTestimonial.rating 
                            ? 'text-brand-energy-orange fill-brand-energy-orange' 
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Orden</Label>
                  <Input
                    type="number"
                    value={editingTestimonial.order}
                    onChange={(e) => handleChange('order', parseInt(e.target.value) || 0)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <Label className="text-gray-300">Testimonio activo</Label>
                  <Switch
                    checked={editingTestimonial.is_active}
                    onCheckedChange={(checked) => handleChange('is_active', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-gray-300">Aprobado (visible al público)</Label>
                  <Switch
                    checked={editingTestimonial.is_approved}
                    onCheckedChange={(checked) => handleChange('is_approved', checked)}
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
                  disabled={saving || !editingTestimonial.name || !editingTestimonial.content}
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

export default AdminTestimonials;

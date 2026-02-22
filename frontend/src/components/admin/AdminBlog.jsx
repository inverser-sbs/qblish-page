import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Eye, Save } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { adminGetBlogPosts, adminCreateBlogPost, adminUpdateBlogPost, adminDeleteBlogPost } from '@/lib/api';
import { toast } from 'sonner';

const AdminBlog = ({ auth }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [saving, setSaving] = useState(false);

  const emptyPost = {
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    cover_image: '',
    category: 'General',
    tags: [],
    author: 'Noel Rivera',
    is_published: false
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const response = await adminGetBlogPosts(auth.username, auth.password);
      setPosts(response.data);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingPost({ ...emptyPost });
    setDialogOpen(true);
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este artículo?')) return;
    
    try {
      await adminDeleteBlogPost(id, auth.username, auth.password);
      toast.success('Artículo eliminado');
      loadPosts();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editingPost.id) {
        await adminUpdateBlogPost(editingPost.id, editingPost, auth.username, auth.password);
        toast.success('Artículo actualizado');
      } else {
        await adminCreateBlogPost(editingPost, auth.username, auth.password);
        toast.success('Artículo creado');
      }
      setDialogOpen(false);
      loadPosts();
    } catch (error) {
      toast.error('Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setEditingPost(prev => ({ ...prev, [field]: value }));
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="admin-blog">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Blog</h1>
          <p className="text-gray-400">Gestiona tus artículos y publicaciones.</p>
        </div>
        <Button 
          onClick={handleCreate}
          className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Artículo
        </Button>
      </motion.div>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  {post.cover_image && (
                    <img 
                      src={post.cover_image} 
                      alt={post.title}
                      className="w-24 h-16 rounded-lg object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-white">{post.title}</h3>
                      <Badge className={post.is_published 
                        ? 'bg-green-500/20 text-green-400 border-0' 
                        : 'bg-yellow-500/20 text-yellow-400 border-0'
                      }>
                        {post.is_published ? 'Publicado' : 'Borrador'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">{post.category}</p>
                    <p className="text-sm text-gray-400 line-clamp-1">{post.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {post.views}
                    </span>
                    <span>{new Date(post.created_at).toLocaleDateString('es-ES')}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => handleEdit(post)} 
                      size="sm" 
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                      onClick={() => handleDelete(post.id)} 
                      size="sm" 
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

      {posts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400 mb-4">No hay artículos aún.</p>
          <Button onClick={handleCreate} className="bg-brand-energy-orange text-brand-carbon-black">
            <Plus className="w-4 h-4 mr-2" />
            Crear primer artículo
          </Button>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background-paper border-white/10 max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingPost?.id ? 'Editar Artículo' : 'Nuevo Artículo'}
            </DialogTitle>
          </DialogHeader>
          
          {editingPost && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Título</Label>
                <Input
                  value={editingPost.title}
                  onChange={(e) => {
                    handleChange('title', e.target.value);
                    if (!editingPost.id) {
                      handleChange('slug', generateSlug(e.target.value));
                    }
                  }}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Slug (URL)</Label>
                  <Input
                    value={editingPost.slug}
                    onChange={(e) => handleChange('slug', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Categoría</Label>
                  <Input
                    value={editingPost.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Imagen de Portada (URL)</Label>
                <Input
                  value={editingPost.cover_image}
                  onChange={(e) => handleChange('cover_image', e.target.value)}
                  placeholder="https://..."
                  className="bg-white/5 border-white/10 text-white"
                />
                {editingPost.cover_image && (
                  <img 
                    src={editingPost.cover_image} 
                    alt="Preview" 
                    className="w-full h-32 object-cover rounded-lg mt-2"
                  />
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Extracto</Label>
                <Textarea
                  value={editingPost.excerpt}
                  onChange={(e) => handleChange('excerpt', e.target.value)}
                  rows={2}
                  className="bg-white/5 border-white/10 text-white resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Contenido</Label>
                <Textarea
                  value={editingPost.content}
                  onChange={(e) => handleChange('content', e.target.value)}
                  rows={10}
                  className="bg-white/5 border-white/10 text-white resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Tags (separados por coma)</Label>
                <Input
                  value={(editingPost.tags || []).join(', ')}
                  onChange={(e) => handleChange('tags', e.target.value.split(',').map(t => t.trim()).filter(Boolean))}
                  placeholder="liderazgo, coaching, neurocoaching"
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={editingPost.is_published}
                    onCheckedChange={(checked) => handleChange('is_published', checked)}
                  />
                  <Label className="text-gray-300">Publicar artículo</Label>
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

export default AdminBlog;

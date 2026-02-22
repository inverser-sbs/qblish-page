import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Image, Trash2, Copy, Check, FolderOpen, Link2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { adminUploadFile, adminGetUploads, adminDeleteUpload, API_BASE } from '@/lib/api';
import { toast } from 'sonner';

const AdminMedia = ({ auth }) => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      const response = await adminGetUploads(auth.username, auth.password);
      setFiles(response.data.files || []);
    } catch (error) {
      console.error('Error loading files:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = async (event) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setUploading(true);
    
    for (const file of selectedFiles) {
      try {
        await adminUploadFile(file, auth.username, auth.password);
        toast.success(`${file.name} subido correctamente`);
      } catch (error) {
        toast.error(`Error al subir ${file.name}: ${error.response?.data?.detail || 'Error desconocido'}`);
      }
    }
    
    setUploading(false);
    loadFiles();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (filename) => {
    if (!window.confirm(`¿Estás seguro de eliminar ${filename}?`)) return;
    
    try {
      await adminDeleteUpload(filename, auth.username, auth.password);
      toast.success('Archivo eliminado');
      loadFiles();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const copyToClipboard = async (url) => {
    const fullUrl = `${window.location.origin}${url}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedUrl(url);
      toast.success('URL copiada al portapapeles');
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch (error) {
      toast.error('Error al copiar');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const isImage = (filename) => {
    const ext = filename.toLowerCase().split('.').pop();
    return ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="admin-media">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Biblioteca de Medios</h1>
          <p className="text-gray-400">Sube y gestiona imágenes para tu sitio web.</p>
        </div>
        <div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.gif,.webp,.svg"
            onChange={handleFileSelect}
            className="hidden"
          />
          <Button 
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white"
          >
            <Upload className="w-4 h-4 mr-2" />
            {uploading ? 'Subiendo...' : 'Subir Imágenes'}
          </Button>
        </div>
      </motion.div>

      {/* Upload Info */}
      <Card className="bg-blue-500/10 border-blue-500/30 mb-8">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Image className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-blue-400 font-medium">Formatos soportados</p>
              <p className="text-sm text-gray-400">
                JPG, JPEG, PNG, GIF, WebP, SVG • Tamaño máximo: 10MB por archivo
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Files Grid */}
      {files.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {files.map((file, index) => (
            <motion.div
              key={file.filename}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="bg-white/5 border-white/10 overflow-hidden group">
                <div className="aspect-square relative bg-black/50">
                  {isImage(file.filename) ? (
                    <img
                      src={file.url}
                      alt={file.filename}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FolderOpen className="w-12 h-12 text-gray-600" />
                    </div>
                  )}
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                          <Image className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-background-paper border-white/10 max-w-4xl">
                        <DialogHeader>
                          <DialogTitle className="text-white">{file.filename}</DialogTitle>
                        </DialogHeader>
                        <div className="mt-4">
                          {isImage(file.filename) ? (
                            <img
                              src={file.url}
                              alt={file.filename}
                              className="w-full max-h-[70vh] object-contain rounded-lg"
                            />
                          ) : (
                            <div className="text-center py-12">
                              <FolderOpen className="w-16 h-16 text-gray-600 mx-auto" />
                              <p className="text-gray-400 mt-4">Vista previa no disponible</p>
                            </div>
                          )}
                        </div>
                        <div className="mt-4 flex items-center gap-2">
                          <Input
                            value={`${window.location.origin}${file.url}`}
                            readOnly
                            className="bg-white/5 border-white/10 text-white font-mono text-sm"
                          />
                          <Button 
                            onClick={() => copyToClipboard(file.url)}
                            variant="outline"
                            className="border-white/20 text-white shrink-0"
                          >
                            {copiedUrl === file.url ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="text-white hover:bg-white/20"
                      onClick={() => copyToClipboard(file.url)}
                    >
                      {copiedUrl === file.url ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Link2 className="w-4 h-4" />
                      )}
                    </Button>
                    
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="text-red-400 hover:bg-red-400/20"
                      onClick={() => handleDelete(file.filename)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <CardContent className="p-3">
                  <p className="text-sm text-white truncate" title={file.filename}>
                    {file.filename}
                  </p>
                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Upload className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No hay archivos subidos aún.</p>
          <p className="text-gray-500 text-sm mt-2">Sube imágenes para usarlas en tu sitio web.</p>
        </div>
      )}
    </div>
  );
};

export default AdminMedia;

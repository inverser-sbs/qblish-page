import { useState, useRef } from 'react';
import { Upload, Link2, X, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { adminUploadFile } from '@/lib/api';
import { toast } from 'sonner';

const ImageInput = ({ id, label, value, onChange, auth }) => {
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState('url');
  const fileInputRef = useRef(null);

  const handleFileSelect = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const response = await adminUploadFile(file, auth.username, auth.password);
      const fullUrl = `${window.location.origin}${response.data.url}`;
      onChange({ target: { name: id, value: fullUrl } });
      toast.success('Imagen subida correctamente');
    } catch (error) {
      toast.error('Error al subir la imagen: ' + (error.response?.data?.detail || 'Error desconocido'));
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleClear = () => {
    onChange({ target: { name: id, value: '' } });
  };

  return (
    <div className="space-y-3">
      <Label className="text-gray-300">{label}</Label>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-white/5 border border-white/10">
          <TabsTrigger value="url" className="data-[state=active]:bg-brand-transmuter-violet/50">
            <Link2 className="w-4 h-4 mr-2" />
            URL
          </TabsTrigger>
          <TabsTrigger value="upload" className="data-[state=active]:bg-brand-transmuter-violet/50">
            <Upload className="w-4 h-4 mr-2" />
            Subir
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="url" className="mt-3">
          <Input
            id={id}
            name={id}
            value={value || ''}
            onChange={onChange}
            placeholder="https://ejemplo.com/imagen.webp"
            className="bg-white/5 border-white/10 text-white"
          />
        </TabsContent>
        
        <TabsContent value="upload" className="mt-3">
          <div className="flex gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.gif,.webp,.svg"
              onChange={handleFileSelect}
              className="hidden"
            />
            <Button 
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              variant="outline"
              className="flex-1 border-white/20 text-gray-400 hover:text-white"
            >
              <Upload className="w-4 h-4 mr-2" />
              {uploading ? 'Subiendo...' : 'Seleccionar archivo'}
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Formatos: JPG, PNG, GIF, WebP, SVG (máx. 10MB)
          </p>
        </TabsContent>
      </Tabs>

      {/* Preview */}
      {value && (
        <div className="relative rounded-lg overflow-hidden border border-white/10">
          <img 
            src={value} 
            alt="Preview" 
            className="w-full h-40 object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <Button
            type="button"
            onClick={handleClear}
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImageInput;

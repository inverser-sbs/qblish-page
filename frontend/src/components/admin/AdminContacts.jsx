import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Building, Trash2, MessageSquare, CheckCircle, Archive, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { adminGetContacts, adminUpdateContactStatus, adminDeleteContact } from '@/lib/api';
import { toast } from 'sonner';

const statusConfig = {
  new: { label: 'Nuevo', color: 'bg-blue-500/20 text-blue-400', icon: Clock },
  contacted: { label: 'Contactado', color: 'bg-yellow-500/20 text-yellow-400', icon: MessageSquare },
  converted: { label: 'Convertido', color: 'bg-green-500/20 text-green-400', icon: CheckCircle },
  archived: { label: 'Archivado', color: 'bg-gray-500/20 text-gray-400', icon: Archive },
};

const AdminContacts = ({ auth }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const response = await adminGetContacts(auth.username, auth.password);
      setContacts(response.data);
    } catch (error) {
      console.error('Error loading contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (contactId, newStatus) => {
    try {
      await adminUpdateContactStatus(contactId, { status: newStatus, notes: '' }, auth.username, auth.password);
      toast.success('Estado actualizado');
      loadContacts();
    } catch (error) {
      toast.error('Error al actualizar');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este contacto?')) return;
    
    try {
      await adminDeleteContact(id, auth.username, auth.password);
      toast.success('Contacto eliminado');
      loadContacts();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const filteredContacts = filter === 'all' 
    ? contacts 
    : contacts.filter(c => c.status === filter);

  const stats = {
    total: contacts.length,
    new: contacts.filter(c => c.status === 'new').length,
    contacted: contacts.filter(c => c.status === 'contacted').length,
    converted: contacts.filter(c => c.status === 'converted').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="admin-contacts">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-heading text-3xl font-bold text-white mb-2">Contactos / Leads</h1>
        <p className="text-gray-400">Gestiona los mensajes recibidos desde el formulario de contacto.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total', value: stats.total, color: 'text-white' },
          { label: 'Nuevos', value: stats.new, color: 'text-blue-400' },
          { label: 'Contactados', value: stats.contacted, color: 'text-yellow-400' },
          { label: 'Convertidos', value: stats.converted, color: 'text-green-400' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-4 text-center">
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-4 mb-6">
        <span className="text-gray-400">Filtrar:</span>
        <div className="flex gap-2">
          {['all', 'new', 'contacted', 'converted', 'archived'].map((status) => (
            <Button
              key={status}
              variant={filter === status ? 'default' : 'outline'}
              onClick={() => setFilter(status)}
              className={filter === status 
                ? 'bg-brand-transmuter-violet' 
                : 'border-white/20 text-gray-400 hover:text-white hover:bg-white/10'
              }
              size="sm"
            >
              {status === 'all' ? 'Todos' : statusConfig[status]?.label || status}
            </Button>
          ))}
        </div>
      </div>

      {/* Contacts List */}
      <div className="space-y-4">
        {filteredContacts.map((contact, index) => {
          const StatusIcon = statusConfig[contact.status]?.icon || Clock;
          
          return (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Contact Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-white">{contact.name}</h3>
                        <Badge className={`${statusConfig[contact.status]?.color || ''} border-0`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusConfig[contact.status]?.label || contact.status}
                        </Badge>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          {contact.email}
                        </span>
                        {contact.phone && (
                          <span className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {contact.phone}
                          </span>
                        )}
                        {contact.company && (
                          <span className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            {contact.company}
                          </span>
                        )}
                      </div>
                      
                      {contact.service_interest && (
                        <Badge variant="outline" className="border-brand-transmuter-violet/50 text-brand-transmuter-violet mb-2">
                          {contact.service_interest}
                        </Badge>
                      )}
                      
                      <p className="text-gray-300 text-sm">{contact.message}</p>
                      
                      <p className="text-xs text-gray-500 mt-2">
                        Recibido: {new Date(contact.created_at).toLocaleString('es-ES')}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Select 
                        value={contact.status} 
                        onValueChange={(value) => handleStatusChange(contact.id, value)}
                      >
                        <SelectTrigger className="w-40 bg-white/5 border-white/10 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-background-paper border-white/10">
                          <SelectItem value="new">Nuevo</SelectItem>
                          <SelectItem value="contacted">Contactado</SelectItem>
                          <SelectItem value="converted">Convertido</SelectItem>
                          <SelectItem value="archived">Archivado</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Button 
                        onClick={() => handleDelete(contact.id)} 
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

      {filteredContacts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400">No hay contactos{filter !== 'all' ? ' con este estado' : ''}.</p>
        </div>
      )}
    </div>
  );
};

export default AdminContacts;

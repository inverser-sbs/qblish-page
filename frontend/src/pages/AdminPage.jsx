import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Settings, 
  FileText, 
  MessageSquare, 
  Users, 
  Star,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Palette,
  Home,
  Briefcase,
  Quote,
  BookOpen,
  Mail,
  Image,
  Code,
  Navigation,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { adminAuthCheck } from '@/lib/api';
import { toast } from 'sonner';

// Admin Components
import AdminDashboard from '@/components/admin/AdminDashboard';
import AdminSettings from '@/components/admin/AdminSettings';
import AdminHero from '@/components/admin/AdminHero';
import AdminAbout from '@/components/admin/AdminAbout';
import AdminServices from '@/components/admin/AdminServices';
import AdminTestimonials from '@/components/admin/AdminTestimonials';
import AdminBlog from '@/components/admin/AdminBlog';
import AdminContacts from '@/components/admin/AdminContacts';
import AdminWidgets from '@/components/admin/AdminWidgets';
import AdminMedia from '@/components/admin/AdminMedia';
import AdminMenu from '@/components/admin/AdminMenu';
import AdminTimeline from '@/components/admin/AdminTimeline';
import { 
  AdminServicesStyles, 
  AdminTestimonialsStyles, 
  AdminBlogStyles, 
  AdminContactStyles 
} from '@/components/admin/AdminSectionStyles';

const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await adminAuthCheck(username, password);
      onLogin(username, password);
      toast.success('¡Bienvenido al panel de administración!');
    } catch (error) {
      toast.error('Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6" data-testid="admin-login">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass rounded-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl font-bold text-white mb-2">Admin Panel</h1>
            <p className="text-gray-400">Noel Rivera - Agile Business Coach</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-300">Usuario</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="admin"
                className="bg-white/5 border-white/10 text-white"
                data-testid="admin-username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="bg-white/5 border-white/10 text-white"
                data-testid="admin-password"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-energy-orange text-brand-carbon-black hover:bg-white font-semibold"
              data-testid="admin-submit"
            >
              {loading ? 'Verificando...' : 'Iniciar Sesión'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10">
            <Button asChild variant="ghost" className="w-full text-gray-400 hover:text-white">
              <a href="/">Volver al sitio</a>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const AdminSidebar = ({ isOpen, onClose, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Settings, label: 'General', path: '/admin/settings' },
    { type: 'divider', label: 'Secciones' },
    { icon: Home, label: 'Hero', path: '/admin/hero' },
    { icon: Users, label: 'Sobre Mí', path: '/admin/about' },
    { icon: Briefcase, label: 'Servicios', path: '/admin/services' },
    { icon: Palette, label: 'Estilos Servicios', path: '/admin/services-styles', indent: true },
    { icon: Quote, label: 'Testimonios', path: '/admin/testimonials' },
    { icon: Palette, label: 'Estilos Testimonios', path: '/admin/testimonials-styles', indent: true },
    { icon: BookOpen, label: 'Blog', path: '/admin/blog' },
    { icon: Palette, label: 'Estilos Blog', path: '/admin/blog-styles', indent: true },
    { icon: Mail, label: 'Contacto Estilos', path: '/admin/contact-styles' },
    { type: 'divider', label: 'Gestión' },
    { icon: Clock, label: 'Línea de Tiempo', path: '/admin/timeline' },
    { icon: Navigation, label: 'Menús', path: '/admin/menu' },
    { icon: MessageSquare, label: 'Leads / Contactos', path: '/admin/contacts' },
    { icon: Image, label: 'Biblioteca Medios', path: '/admin/media' },
    { icon: Code, label: 'Widgets HTML', path: '/admin/widgets' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-background-paper border-r border-white/10 z-50
        transform transition-transform duration-300 flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="p-6 flex-shrink-0">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <a href="/" className="font-heading text-xl font-bold text-white">
              NOEL RIVERA
            </a>
            <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 pb-4">
          <nav className="space-y-1">
            {menuItems.map((item, idx) => {
              if (item.type === 'divider') {
                return (
                  <div key={idx} className="pt-4 pb-2">
                    <span className="text-xs font-mono tracking-wider text-gray-500 uppercase">
                      {item.label}
                    </span>
                  </div>
                );
              }
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    onClose();
                  }}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
                    ${item.indent ? 'pl-6 text-sm' : ''}
                    ${isActive(item.path) 
                      ? 'bg-brand-transmuter-violet/20 text-brand-transmuter-violet' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <item.icon className={`${item.indent ? 'w-4 h-4' : 'w-5 h-5'} flex-shrink-0`} />
                  <span className="font-medium truncate">{item.label}</span>
                  {isActive(item.path) && (
                    <ChevronRight className="w-4 h-4 ml-auto flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Logout - Fixed at bottom */}
        <div className="p-6 border-t border-white/10 flex-shrink-0">
          <Button
            onClick={onLogout}
            variant="outline"
            className="w-full border-white/20 text-gray-400 hover:text-white hover:bg-white/10"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>
    </>
  );
};

const AdminPage = () => {
  const [auth, setAuth] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Check if auth is stored in localStorage
    const storedAuth = localStorage.getItem('adminAuth');
    if (storedAuth) {
      setAuth(JSON.parse(storedAuth));
    }
  }, []);

  const handleLogin = (username, password) => {
    const authData = { username, password };
    setAuth(authData);
    localStorage.setItem('adminAuth', JSON.stringify(authData));
  };

  const handleLogout = () => {
    setAuth(null);
    localStorage.removeItem('adminAuth');
  };

  if (!auth) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background" data-testid="admin-panel">
      <AdminSidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">
                Conectado como <span className="text-white font-medium">{auth.username}</span>
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6 lg:p-8">
          <Routes>
            <Route index element={<AdminDashboard auth={auth} />} />
            <Route path="settings" element={<AdminSettings auth={auth} />} />
            <Route path="hero" element={<AdminHero auth={auth} />} />
            <Route path="about" element={<AdminAbout auth={auth} />} />
            <Route path="services" element={<AdminServices auth={auth} />} />
            <Route path="services-styles" element={<AdminServicesStyles auth={auth} />} />
            <Route path="testimonials" element={<AdminTestimonials auth={auth} />} />
            <Route path="testimonials-styles" element={<AdminTestimonialsStyles auth={auth} />} />
            <Route path="blog" element={<AdminBlog auth={auth} />} />
            <Route path="blog-styles" element={<AdminBlogStyles auth={auth} />} />
            <Route path="contact-styles" element={<AdminContactStyles auth={auth} />} />
            <Route path="contacts" element={<AdminContacts auth={auth} />} />
            <Route path="media" element={<AdminMedia auth={auth} />} />
            <Route path="widgets" element={<AdminWidgets auth={auth} />} />
            <Route path="menu" element={<AdminMenu auth={auth} />} />
            <Route path="timeline" element={<AdminTimeline auth={auth} />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminPage;

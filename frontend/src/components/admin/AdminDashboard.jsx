import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Eye, MessageSquare, TrendingUp, FileText, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { adminGetAnalytics } from '@/lib/api';

const StatCard = ({ title, value, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
  >
    <Card className="bg-white/5 border-white/10">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 mb-1">{title}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center`} style={{ backgroundColor: `${color}20` }}>
            <Icon className="w-6 h-6" style={{ color }} />
          </div>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

const AdminDashboard = ({ auth }) => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const response = await adminGetAnalytics(auth.username, auth.password);
        setAnalytics(response.data);
      } catch (error) {
        console.error('Error loading analytics:', error);
      } finally {
        setLoading(false);
      }
    };
    loadAnalytics();
  }, [auth]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const stats = [
    { title: 'Total Contactos', value: analytics?.total_contacts || 0, icon: Users, color: '#6A4C93' },
    { title: 'Nuevos Contactos', value: analytics?.new_contacts || 0, icon: MessageSquare, color: '#FF8C42' },
    { title: 'Contactados', value: analytics?.contacted || 0, icon: TrendingUp, color: '#1A2B48' },
    { title: 'Convertidos', value: analytics?.converted || 0, icon: TrendingUp, color: '#43AA8B' },
    { title: 'Vistas del Blog', value: analytics?.total_blog_views || 0, icon: Eye, color: '#6A4C93' },
    { title: 'Servicios Activos', value: analytics?.total_services || 0, icon: FileText, color: '#FF8C42' },
  ];

  return (
    <div data-testid="admin-dashboard">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-heading text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Bienvenido al panel de administración de tu sitio web.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Acciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a 
                href="/admin/hero"
                className="glass rounded-lg p-4 text-center hover:border-brand-transmuter-violet/50 transition-all"
              >
                <FileText className="w-8 h-8 mx-auto mb-2 text-brand-transmuter-violet" />
                <span className="text-white font-medium">Editar Hero</span>
              </a>
              <a 
                href="/admin/services"
                className="glass rounded-lg p-4 text-center hover:border-brand-transmuter-violet/50 transition-all"
              >
                <FileText className="w-8 h-8 mx-auto mb-2 text-brand-energy-orange" />
                <span className="text-white font-medium">Servicios</span>
              </a>
              <a 
                href="/admin/blog"
                className="glass rounded-lg p-4 text-center hover:border-brand-transmuter-violet/50 transition-all"
              >
                <FileText className="w-8 h-8 mx-auto mb-2 text-brand-evolution-green" />
                <span className="text-white font-medium">Nuevo Artículo</span>
              </a>
              <a 
                href="/admin/contacts"
                className="glass rounded-lg p-4 text-center hover:border-brand-transmuter-violet/50 transition-all"
              >
                <MessageSquare className="w-8 h-8 mx-auto mb-2 text-brand-authority-blue" />
                <span className="text-white font-medium">Ver Leads</span>
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mt-8"
      >
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Resumen</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-brand-energy-orange" />
                  <span className="text-white">Testimonios activos</span>
                </div>
                <span className="text-2xl font-bold text-white">{analytics?.total_testimonials || 0}</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-brand-transmuter-violet" />
                  <span className="text-white">Vistas totales del blog</span>
                </div>
                <span className="text-2xl font-bold text-white">{analytics?.total_blog_views || 0}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;

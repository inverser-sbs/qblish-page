import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Eye, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { fetchBlogPosts, fetchSettings } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [postsRes, settingsRes] = await Promise.all([
          fetchBlogPosts(),
          fetchSettings()
        ]);
        setPosts(postsRes.data);
        setSettings(settingsRes.data);
      } catch (error) {
        console.error('Error loading blog:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const categories = ['all', ...new Set(posts.map(post => post.category))];

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="blog-page">
      <Header settings={settings} />
      
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <Button 
              asChild
              variant="ghost" 
              className="text-gray-400 hover:text-white mb-6 -ml-4"
            >
              <a href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al inicio
              </a>
            </Button>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-mono tracking-widest text-brand-transmuter-violet uppercase mb-4 block">
                — Blog
              </span>
              <h1 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6">
                Artículos & Recursos
              </h1>
              <p className="text-gray-400 text-lg max-w-2xl">
                Reflexiones, estrategias y herramientas para tu evolución personal y profesional.
              </p>
            </motion.div>
          </div>

          {/* Categories Filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full ${
                  selectedCategory === category 
                    ? 'bg-brand-transmuter-violet text-white' 
                    : 'border-white/20 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {category === 'all' ? 'Todos' : category}
              </Button>
            ))}
          </motion.div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden card-hover group"
              >
                <a href={`/blog/${post.slug}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.cover_image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-brand-transmuter-violet/80 text-white border-0">
                      {post.category}
                    </Badge>
                  </div>
                  
                  <div className="p-6">
                    <h2 className="font-heading text-xl font-bold text-white mb-3 group-hover:text-brand-energy-orange transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.created_at).toLocaleDateString('es-ES')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {post.views}
                      </span>
                    </div>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-400">No hay artículos en esta categoría.</p>
            </div>
          )}
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
};

export default BlogPage;

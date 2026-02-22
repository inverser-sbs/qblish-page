import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Eye, Tag, Share2, Linkedin, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { fetchBlogPost, fetchSettings } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const BlogPostPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [postRes, settingsRes] = await Promise.all([
          fetchBlogPost(slug),
          fetchSettings()
        ]);
        setPost(postRes.data);
        setSettings(settingsRes.data);
      } catch (error) {
        console.error('Error loading post:', error);
        setError('Artículo no encontrado');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background" data-testid="blog-post-error">
        <Header settings={settings} />
        <main className="pt-32 pb-24">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h1 className="font-heading text-4xl font-bold text-white mb-4">
              Artículo no encontrado
            </h1>
            <p className="text-gray-400 mb-8">
              El artículo que buscas no existe o ha sido eliminado.
            </p>
            <Button asChild>
              <a href="/blog">Volver al blog</a>
            </Button>
          </div>
        </main>
        <Footer settings={settings} />
      </div>
    );
  }

  const shareUrl = window.location.href;

  return (
    <div className="min-h-screen bg-background" data-testid="blog-post-page">
      <Header settings={settings} />
      
      <main className="pt-32 pb-24">
        <article className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Back Button */}
          <Button 
            asChild
            variant="ghost" 
            className="text-gray-400 hover:text-white mb-8 -ml-4"
          >
            <a href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al blog
            </a>
          </Button>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <Badge className="mb-4 bg-brand-transmuter-violet/20 text-brand-transmuter-violet border-0">
              {post.category}
            </Badge>
            
            <h1 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-8">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.created_at).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
              <span className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                {post.views} vistas
              </span>
              <span className="text-gray-400">Por {post.author}</span>
            </div>

            {/* Cover Image */}
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <img
                src={post.cover_image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
            </div>
          </motion.header>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-invert prose-lg max-w-none mb-12"
          >
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              {post.excerpt}
            </p>
            
            <div className="text-gray-300 leading-relaxed whitespace-pre-line">
              {post.content}
            </div>
          </motion.div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 mb-12"
            >
              <Tag className="w-4 h-4 text-gray-500" />
              {post.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="border-white/20 text-gray-400">
                  {tag}
                </Badge>
              ))}
            </motion.div>
          )}

          {/* Share */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Share2 className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">Compartir artículo</span>
              </div>
              <div className="flex gap-3">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-brand-energy-orange hover:bg-white/20 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-brand-energy-orange hover:bg-white/20 transition-all"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </article>
      </main>

      <Footer settings={settings} />
    </div>
  );
};

export default BlogPostPage;

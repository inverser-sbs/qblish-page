import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Calendar, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const BlogCard = ({ post, index, isInView, featured = false }) => {
  const formattedDate = new Date(post.created_at).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="glass rounded-2xl overflow-hidden card-hover group lg:col-span-2 lg:row-span-2"
        data-testid={`blog-card-featured`}
      >
        <div className="grid lg:grid-cols-2 h-full">
          {/* Image */}
          <div className="relative h-64 lg:h-full overflow-hidden">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          
          {/* Content */}
          <div className="p-8 flex flex-col justify-center">
            <Badge className="w-fit mb-4 bg-brand-transmuter-violet/20 text-brand-transmuter-violet border-0">
              {post.category}
            </Badge>
            <h3 className="font-heading text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-brand-energy-orange transition-colors">
              {post.title}
            </h3>
            <p className="text-gray-400 mb-6 line-clamp-3">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {post.views} vistas
              </span>
            </div>
            <Button 
              asChild
              variant="ghost" 
              className="text-brand-transmuter-violet hover:text-white p-0 h-auto font-medium group/btn w-fit"
            >
              <a href={`/blog/${post.slug}`}>
                Leer artículo
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass rounded-2xl overflow-hidden card-hover group"
      data-testid={`blog-card-${index}`}
    >
      {/* Image */}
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
      
      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading text-lg font-bold text-white mb-3 group-hover:text-brand-energy-orange transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
          <Button 
            asChild
            variant="ghost" 
            className="text-brand-transmuter-violet hover:text-white p-0 h-auto text-xs font-medium group/btn"
          >
            <a href={`/blog/${post.slug}`}>
              Leer más
              <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover/btn:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </motion.article>
  );
};

const BlogSection = ({ posts }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const defaultPosts = [
    {
      id: '1',
      title: 'La Transformación del Liderazgo en la Era Digital',
      slug: 'transformacion-liderazgo-era-digital',
      excerpt: 'Descubre cómo los líderes modernos están adaptando sus habilidades para navegar en un mundo empresarial cada vez más ágil y tecnológico.',
      cover_image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      category: 'Liderazgo',
      views: 234,
      created_at: '2024-01-15'
    },
    {
      id: '2',
      title: 'Neurocoaching: La Ciencia detrás del Cambio',
      slug: 'neurocoaching-ciencia-cambio',
      excerpt: 'Explora cómo las neurociencias están revolucionando las metodologías de coaching y desarrollo personal.',
      cover_image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80',
      category: 'Neurocoaching',
      views: 189,
      created_at: '2024-01-10'
    },
    {
      id: '3',
      title: 'Metodologías Ágiles para el Éxito Empresarial',
      slug: 'metodologias-agiles-exito-empresarial',
      excerpt: 'Aprende a implementar frameworks ágiles que transformarán la manera en que tu empresa opera y crece.',
      cover_image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
      category: 'Agile',
      views: 156,
      created_at: '2024-01-05'
    }
  ];

  const postList = posts?.length > 0 ? posts : defaultPosts;

  return (
    <section 
      id="blog" 
      ref={ref}
      className="relative py-24 lg:py-32"
      data-testid="blog-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16"
        >
          <div>
            <span className="text-xs font-mono tracking-widest text-brand-transmuter-violet uppercase mb-4 block">
              — Blog & Recursos
            </span>
            <h2 
              className="font-heading text-4xl lg:text-5xl font-bold text-white mb-4"
              data-testid="blog-title"
            >
              Artículos & Insights
            </h2>
            <p className="text-gray-400 max-w-xl text-lg">
              Reflexiones sobre liderazgo, transformación y evolución empresarial.
            </p>
          </div>
          <Button 
            asChild
            variant="outline"
            className="mt-6 lg:mt-0 border-white/20 text-white hover:bg-white/10 rounded-full"
            data-testid="blog-view-all"
          >
            <a href="/blog">
              Ver todos los artículos
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {postList.slice(0, 1).map((post, index) => (
            <BlogCard 
              key={post.id} 
              post={post} 
              index={index}
              isInView={isInView}
              featured={true}
            />
          ))}
          {postList.slice(1, 3).map((post, index) => (
            <BlogCard 
              key={post.id} 
              post={post} 
              index={index + 1}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;

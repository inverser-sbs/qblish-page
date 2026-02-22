import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Calendar, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const BlogCard = ({ post, index, isInView, featured = false, styles }) => {
  const cardBg = styles?.card_bg_color || 'rgba(255,255,255,0.08)';
  const cardBorder = styles?.card_border_color || 'rgba(255,255,255,0.15)';
  const textColor = styles?.text_color || '#FFFFFF';
  const accentColor = styles?.accent_color || '#6A4C93';
  const categoryBg = styles?.category_bg_color || 'rgba(106,76,147,0.8)';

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
        className="rounded-2xl overflow-hidden card-hover group lg:col-span-2 lg:row-span-2 backdrop-blur-xl"
        style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
        data-testid={`blog-card-featured`}
      >
        <div className="grid lg:grid-cols-2 h-full">
          <div className="relative h-64 lg:h-full overflow-hidden">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          
          <div className="p-8 flex flex-col justify-center">
            <Badge 
              className="w-fit mb-4 border-0"
              style={{ backgroundColor: `${accentColor}33`, color: accentColor }}
            >
              {post.category}
            </Badge>
            <h3 
              className="text-2xl lg:text-3xl font-bold mb-4 transition-colors group-hover:text-[#FF8C42]"
              style={{ color: textColor }}
            >
              {post.title}
            </h3>
            <p className="mb-6 line-clamp-3" style={{ color: `${textColor}99` }}>
              {post.excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm mb-6" style={{ color: `${textColor}66` }}>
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
              className="p-0 h-auto font-medium group/btn w-fit hover:bg-transparent"
              style={{ color: accentColor }}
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
      className="rounded-2xl overflow-hidden card-hover group backdrop-blur-xl"
      style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
      data-testid={`blog-card-${index}`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={post.cover_image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <Badge 
          className="absolute top-4 left-4 border-0"
          style={{ backgroundColor: categoryBg, color: '#FFFFFF' }}
        >
          {post.category}
        </Badge>
      </div>
      
      <div className="p-6">
        <h3 
          className="text-lg font-bold mb-3 transition-colors line-clamp-2 group-hover:text-[#FF8C42]"
          style={{ color: textColor }}
        >
          {post.title}
        </h3>
        <p className="text-sm mb-4 line-clamp-2" style={{ color: `${textColor}99` }}>
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs" style={{ color: `${textColor}66` }}>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
          <Button 
            asChild
            variant="ghost" 
            className="p-0 h-auto text-xs font-medium group/btn hover:bg-transparent"
            style={{ color: accentColor }}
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

const BlogSection = ({ posts, styles }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Estilos dinámicos
  const bgColor = styles?.bg_color || '#0F1419';
  const textColor = styles?.text_color || '#FFFFFF';
  const accentColor = styles?.accent_color || '#6A4C93';
  const fontTitle = styles?.font_title || 'Playfair Display';
  const fontBody = styles?.font_body || 'Manrope';

  const postList = posts || [];

  return (
    <section 
      id="blog" 
      ref={ref}
      className="relative py-24 lg:py-32"
      style={{ backgroundColor: bgColor }}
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
            <span 
              className="text-xs tracking-widest uppercase mb-4 block"
              style={{ fontFamily: fontBody, color: accentColor }}
            >
              — {styles?.section_subtitle || 'Blog & Recursos'}
            </span>
            <h2 
              className="text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: fontTitle, color: textColor }}
              data-testid="blog-title"
            >
              {styles?.section_title || 'Artículos & Insights'}
            </h2>
            <p 
              className="max-w-xl text-lg"
              style={{ fontFamily: fontBody, color: `${textColor}99` }}
            >
              {styles?.section_description || 'Reflexiones sobre liderazgo, transformación y evolución empresarial.'}
            </p>
          </div>
          <Button 
            asChild
            variant="outline"
            className="mt-6 lg:mt-0 rounded-full"
            style={{ borderColor: `${textColor}33`, color: textColor }}
            data-testid="blog-view-all"
          >
            <a href="/blog">
              Ver todos los artículos
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </motion.div>

        {/* Blog Grid */}
        {postList.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-8">
            {postList.slice(0, 1).map((post, index) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                index={index}
                isInView={isInView}
                featured={true}
                styles={styles}
              />
            ))}
            {postList.slice(1, 3).map((post, index) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                index={index + 1}
                isInView={isInView}
                styles={styles}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p style={{ color: `${textColor}66` }}>No hay artículos publicados aún.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;

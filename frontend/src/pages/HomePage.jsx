import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BlogSection from '@/components/BlogSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { 
  fetchSettings, 
  fetchHero, 
  fetchAbout, 
  fetchServices, 
  fetchTestimonials, 
  fetchBlogPosts 
} from '@/lib/api';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState(null);
  const [hero, setHero] = useState(null);
  const [about, setAbout] = useState(null);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [
          settingsRes,
          heroRes,
          aboutRes,
          servicesRes,
          testimonialsRes,
          blogRes
        ] = await Promise.all([
          fetchSettings(),
          fetchHero(),
          fetchAbout(),
          fetchServices(),
          fetchTestimonials(),
          fetchBlogPosts()
        ]);

        setSettings(settingsRes.data);
        setHero(heroRes.data);
        setAbout(aboutRes.data);
        setServices(servicesRes.data);
        setTestimonials(testimonialsRes.data);
        setBlogPosts(blogRes.data);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Apply dynamic CSS variables from settings
  useEffect(() => {
    if (settings) {
      const root = document.documentElement;
      root.style.setProperty('--bg-main', settings.bg_main || '#0F1419');
      root.style.setProperty('--bg-hero', settings.bg_hero || '#0A0F14');
      root.style.setProperty('--bg-about', settings.bg_about || '#141B22');
      root.style.setProperty('--bg-services', settings.bg_services || '#0F1419');
      root.style.setProperty('--bg-testimonials', settings.bg_testimonials || '#1A2B48');
      root.style.setProperty('--bg-blog', settings.bg_blog || '#0F1419');
      root.style.setProperty('--bg-contact', settings.bg_contact || '#141B22');
      root.style.setProperty('--brand-primary', settings.primary_color || '#1A2B48');
      root.style.setProperty('--brand-secondary', settings.secondary_color || '#6A4C93');
      root.style.setProperty('--brand-accent', settings.accent_color || '#FF8C42');
      root.style.setProperty('--brand-green', settings.green_color || '#43AA8B');
    }
  }, [settings]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-brand-transmuter-violet border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400 font-mono text-sm">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: settings?.bg_main || '#0F1419' }} data-testid="home-page">
      <Header settings={settings} />
      <main>
        <div style={{ backgroundColor: settings?.bg_hero || '#0A0F14' }}>
          <HeroSection data={hero} settings={settings} />
        </div>
        <div className="section-divider" />
        <div style={{ backgroundColor: settings?.bg_about || '#141B22' }}>
          <AboutSection data={about} settings={settings} />
        </div>
        <div className="section-divider" />
        <div style={{ backgroundColor: settings?.bg_services || '#0F1419' }}>
          <ServicesSection services={services} settings={settings} />
        </div>
        <div className="section-divider" />
        <div style={{ backgroundColor: settings?.bg_testimonials || '#1A2B48' }}>
          <TestimonialsSection testimonials={testimonials} settings={settings} />
        </div>
        <div className="section-divider" />
        <div style={{ backgroundColor: settings?.bg_blog || '#0F1419' }}>
          <BlogSection posts={blogPosts} settings={settings} />
        </div>
        <div className="section-divider" />
        <div style={{ backgroundColor: settings?.bg_contact || '#141B22' }}>
          <ContactSection settings={settings} />
        </div>
      </main>
      <Footer settings={settings} />
    </div>
  );
};

export default HomePage;

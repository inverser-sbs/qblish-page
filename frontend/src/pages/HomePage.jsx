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
    <div className="min-h-screen bg-background" data-testid="home-page">
      <Header settings={settings} />
      <main>
        <HeroSection data={hero} />
        <div className="section-divider" />
        <AboutSection data={about} />
        <div className="section-divider" />
        <ServicesSection services={services} />
        <div className="section-divider" />
        <TestimonialsSection testimonials={testimonials} />
        <div className="section-divider" />
        <BlogSection posts={blogPosts} />
        <div className="section-divider" />
        <ContactSection settings={settings} />
      </main>
      <Footer settings={settings} />
    </div>
  );
};

export default HomePage;

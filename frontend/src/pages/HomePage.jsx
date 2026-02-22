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
  fetchBlogPosts,
  fetchServicesStyles,
  fetchTestimonialsStyles,
  fetchBlogStyles,
  fetchContactStyles,
  fetchWidgets
} from '@/lib/api';

// Widget component to render HTML widgets
const HtmlWidgetRenderer = ({ widgets, location }) => {
  const locationWidgets = widgets.filter(w => w.location === location);
  if (locationWidgets.length === 0) return null;
  
  return (
    <div className="widget-container" data-testid={`widgets-${location}`}>
      {locationWidgets.map(widget => (
        <div 
          key={widget.id} 
          className="widget-item"
          dangerouslySetInnerHTML={{ __html: widget.html_content }}
        />
      ))}
    </div>
  );
};

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState(null);
  const [hero, setHero] = useState(null);
  const [about, setAbout] = useState(null);
  const [services, setServices] = useState([]);
  const [servicesStyles, setServicesStyles] = useState(null);
  const [testimonials, setTestimonials] = useState([]);
  const [testimonialsStyles, setTestimonialsStyles] = useState(null);
  const [blogPosts, setBlogPosts] = useState([]);
  const [blogStyles, setBlogStyles] = useState(null);
  const [contactStyles, setContactStyles] = useState(null);
  const [widgets, setWidgets] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [
          settingsRes,
          heroRes,
          aboutRes,
          servicesRes,
          servicesStylesRes,
          testimonialsRes,
          testimonialsStylesRes,
          blogRes,
          blogStylesRes,
          contactStylesRes,
          widgetsRes
        ] = await Promise.all([
          fetchSettings(),
          fetchHero(),
          fetchAbout(),
          fetchServices(),
          fetchServicesStyles(),
          fetchTestimonials(),
          fetchTestimonialsStyles(),
          fetchBlogPosts(),
          fetchBlogStyles(),
          fetchContactStyles(),
          fetchWidgets()
        ]);

        setSettings(settingsRes.data);
        setHero(heroRes.data);
        setAbout(aboutRes.data);
        setServices(servicesRes.data);
        setServicesStyles(servicesStylesRes.data);
        setTestimonials(testimonialsRes.data);
        setTestimonialsStyles(testimonialsStylesRes.data);
        setBlogPosts(blogRes.data);
        setBlogStyles(blogStylesRes.data);
        setContactStyles(contactStylesRes.data);
        setWidgets(widgetsRes.data || []);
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
    <div className="min-h-screen bg-[#0F1419]" data-testid="home-page">
      <Header settings={settings} />
      <HtmlWidgetRenderer widgets={widgets} location="header" />
      <main>
        <HeroSection data={hero} />
        <HtmlWidgetRenderer widgets={widgets} location="after_hero" />
        <div className="section-divider" />
        <AboutSection data={about} />
        <div className="section-divider" />
        <ServicesSection services={services} styles={servicesStyles} />
        <div className="section-divider" />
        <TestimonialsSection testimonials={testimonials} styles={testimonialsStyles} />
        <div className="section-divider" />
        <BlogSection posts={blogPosts} styles={blogStyles} />
        <div className="section-divider" />
        <HtmlWidgetRenderer widgets={widgets} location="before_contact" />
        <ContactSection settings={settings} styles={contactStyles} />
      </main>
      <HtmlWidgetRenderer widgets={widgets} location="footer" />
      <Footer settings={settings} />
    </div>
  );
};

export default HomePage;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fetchMenu } from '@/lib/api';

const Header = ({ settings }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const response = await fetchMenu('header');
        if (response.data && response.data.length > 0) {
          setMenuItems(response.data);
        } else {
          // Fallback default menu
          setMenuItems([
            { id: '1', label: 'Inicio', link: '#hero' },
            { id: '2', label: 'Sobre Mí', link: '#sobre-mi' },
            { id: '3', label: 'Servicios', link: '#servicios' },
            { id: '4', label: 'Testimonios', link: '#testimonios' },
            { id: '5', label: 'Blog', link: '/blog' },
            { id: '6', label: 'Contacto', link: '#contacto' },
          ]);
        }
      } catch (error) {
        console.error('Error loading menu:', error);
        // Fallback
        setMenuItems([
          { id: '1', label: 'Inicio', link: '#hero' },
          { id: '2', label: 'Sobre Mí', link: '#sobre-mi' },
          { id: '3', label: 'Servicios', link: '#servicios' },
          { id: '4', label: 'Testimonios', link: '#testimonios' },
          { id: '5', label: 'Blog', link: '/blog' },
          { id: '6', label: 'Contacto', link: '#contacto' },
        ]);
      }
    };
    loadMenu();
  }, []);

  const handleNavClick = (item, e) => {
    // Close mobile menu
    setIsMobileMenuOpen(false);
    
    // If it's a hash link on the same page, scroll smoothly
    if (item.link.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(item.link);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-xl border-b border-white/10' 
          : 'bg-transparent'
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a 
            href="#hero" 
            className="font-heading text-2xl font-bold text-white hover:text-brand-energy-orange transition-colors"
            data-testid="logo"
          >
            {settings?.site_name || 'NOEL RIVERA'}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" data-testid="desktop-nav">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.link}
                onClick={(e) => handleNavClick(item, e)}
                target={item.is_external ? '_blank' : undefined}
                rel={item.is_external ? 'noopener noreferrer' : undefined}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-energy-orange transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button 
              asChild
              className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white font-semibold px-6 py-2 rounded-full transition-all duration-300"
              data-testid="header-cta"
            >
              <a href="#contacto">Iniciar</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white"
            data-testid="mobile-menu-button"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-white/10"
          data-testid="mobile-menu"
        >
          <nav className="px-6 py-6 flex flex-col gap-4">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.link}
                onClick={(e) => handleNavClick(item, e)}
                target={item.is_external ? '_blank' : undefined}
                rel={item.is_external ? 'noopener noreferrer' : undefined}
                className="text-lg font-medium text-gray-300 hover:text-white transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
            <Button 
              asChild
              className="bg-brand-energy-orange text-brand-carbon-black hover:bg-white font-semibold mt-4 rounded-full"
            >
              <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)}>Iniciar Transformación</a>
            </Button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;

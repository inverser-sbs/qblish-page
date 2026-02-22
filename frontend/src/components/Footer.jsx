import { Linkedin, Instagram, Facebook, Youtube, Heart } from 'lucide-react';

const Footer = ({ settings }) => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Sobre Mí', href: '#sobre-mi' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const socialLinks = [
    { icon: Linkedin, url: settings?.social_linkedin || 'https://linkedin.com/in/noelrivera922', label: 'LinkedIn' },
    { icon: Instagram, url: settings?.social_instagram || 'https://instagram.com/noelrivera922', label: 'Instagram' },
    { icon: Facebook, url: settings?.social_facebook || 'https://facebook.com/noelrivera922', label: 'Facebook' },
    { icon: Youtube, url: settings?.social_youtube || 'https://youtube.com/@noelrivera922', label: 'YouTube' },
  ];

  return (
    <footer className="relative py-16 border-t border-white/10" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hero" className="font-heading text-3xl font-bold text-white mb-4 block">
              {settings?.site_name || 'NOEL RIVERA'}
            </a>
            <p className="text-gray-400 max-w-md mb-6">
              Agile Business Coach | Mentor Partner & Trainer Neurocoach | 
              Transformando el caos operativo en evolución sostenida.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-brand-energy-orange hover:border-brand-energy-orange/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Enlaces</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Alliance */}
          <div>
            <h4 className="font-semibold text-white mb-4">Alianza</h4>
            <div className="glass rounded-xl p-4">
              <p className="text-brand-energy-orange font-semibold mb-1">INVERSER SBS, LLC</p>
              <p className="text-xs text-gray-500">
                407 Lincoln Road, Suite 708<br />
                Miami Beach, FL 33139<br />
                USA
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} {settings?.site_name || 'Noel Rivera'}. Todos los derechos reservados.
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            Hecho con <Heart className="w-4 h-4 text-brand-energy-orange" /> en Galicia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

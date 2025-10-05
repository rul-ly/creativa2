import React from 'react';
import { Instagram, Youtube, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      icon: Instagram,
      label: 'Instagram',
      link: 'https://instagram.com/creativa.id'
    },
    {
      icon: Youtube,
      label: 'YouTube',
      link: 'https://youtube.com/@creativa'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      link: 'https://linkedin.com/company/creativa'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo and description */}
          <div>
            <button 
              onClick={scrollToTop}
              className="text-3xl font-bold mb-4 hover:text-gray-300 transition-colors duration-200"
            >
              Creativa
            </button>
            <p className="text-gray-400 leading-relaxed">
              Menciptakan karya visual yang berkesan dan bermakna untuk setiap momen berharga Anda.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="md:text-center">
            <h3 className="text-lg font-semibold mb-4">Layanan Kami</h3>
            <div className="space-y-2 text-gray-400">
              <div>Fotografi</div>
              <div>Videografi</div>
              <div>Editing Video</div>
            </div>
          </div>
          
          {/* Social Media and Copyright */}
          <div className="md:text-right">
            <h3 className="text-lg font-semibold mb-4">Ikuti Kami</h3>
            
            <div className="flex space-x-4 mb-6 md:justify-end">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-200"
                    aria-label={social.label}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <span>© {currentYear} Creativa. Dibuat dengan</span>
            <Heart size={16} className="text-red-500 animate-pulse" />
            <span>di Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
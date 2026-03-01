import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 50);
  };

  const navLinks = [
    { name: 'Início', id: 'hero' },
    { name: 'Serviços', id: 'services' },
    { name: 'Sobre Tom', id: 'about' },
    { name: 'Depoimentos', id: 'testimonials' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }} 
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-beauty-50/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="text-2xl font-serif font-bold text-beauty-900 tracking-wider">
              TOM DOMINGUES
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-beauty-800 hover:text-accent-600 transition-colors font-medium text-sm uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/5511969093624?text=Olá,%20gostaria%20de%20agendar%20um%20horário."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-beauty-900 text-beauty-50 px-6 py-2.5 rounded-full hover:bg-beauty-800 transition-colors shadow-lg shadow-beauty-900/20 font-medium"
            >
              Agendar Agora
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-beauty-900 hover:text-accent-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-beauty-50 border-t border-beauty-200"
        >
          <div className="px-4 pt-2 pb-6 space-y-1 shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="block px-3 py-4 text-base font-medium text-beauty-800 hover:text-accent-600 hover:bg-beauty-100 rounded-xl transition-colors text-center"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex justify-center">
              <a
                href="https://wa.me/5511969093624?text=Olá,%20gostaria%20de%20agendar%20um%20horário."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-beauty-900 text-beauty-50 px-6 py-3 rounded-full hover:bg-beauty-800 transition-colors shadow-lg shadow-beauty-900/20 font-medium"
              >
                Agendar Agora
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
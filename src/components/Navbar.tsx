import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Academy', href: '/academy' },
    { name: 'Services', href: '/#services' },
    { name: '2026 Offer', href: '/#offer' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('/#')) {
      const id = href.substring(2);
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 bg-brand-cream/95 backdrop-blur-md border-b border-black/5 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
    >
      <nav className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center overflow-hidden border border-black/10 group-hover:scale-110 transition-transform relative">
            <img 
              src="https://i.ibb.co/Ndz12Cf1/464676781-1740688160080191-5274370580317505912-n.jpg" 
              alt="Uchetech Studiosng Logo" 
              className="w-full h-full object-cover relative z-10 grayscale group-hover:grayscale-0 transition-all"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-white font-black text-[8px]">US</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black uppercase tracking-tighter leading-none text-brand-dark">
              Uchetech<span className="text-brand-blue">.</span>
            </span>
            <span className="font-mono text-[7px] uppercase tracking-[0.4em] text-brand-dark/40">Studiosng_Engineered</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-black/5 border border-black/10 mr-2">
            <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
            <span className="font-mono text-[8px] uppercase tracking-widest text-brand-dark/60">System_Active</span>
          </div>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-mono text-[9px] uppercase tracking-[0.15em] text-brand-dark/70 hover:text-brand-dark transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-blue transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <Link 
            to="/#contact" 
            onClick={() => handleNavClick('/#contact')}
            className="bg-brand-dark text-white px-6 py-2 rounded-full font-mono text-[9px] uppercase tracking-[0.15em] font-bold hover:bg-brand-blue hover:text-white transition-all shadow-xl"
          >
            Initiate
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-brand-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-brand-cream z-40 lg:hidden flex flex-col p-10"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-brand-dark/40">Navigation_Core</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-brand-dark">
                <X size={28} />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <Link 
                  key={link.name} 
                  to={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-2xl font-black uppercase tracking-tighter text-brand-dark hover:text-brand-blue transition-colors"
                >
                  <span className="font-mono text-[10px] opacity-20 mr-3">0{index + 1}</span>
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto">
              <Link 
                to="/#contact"
                onClick={() => handleNavClick('/#contact')}
                className="block w-full bg-brand-dark text-white text-center py-5 rounded-full font-black text-lg"
              >
                Initiate_Discovery
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

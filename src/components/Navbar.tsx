import React, { useState, useEffect } from 'react';
import { Menu, X, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useStudioStats } from '../hooks/useStudioStats';

import { useAnalytics } from '../hooks/useAnalytics';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { activeUsers } = useStudioStats();
  const { trackEvent } = useAnalytics();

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
    { name: 'Jobs', href: '/jobs' },
    { name: 'Services', href: '/services' },
    { name: 'Blog', href: '/blog' },
    { name: '2026 Offer', href: '/2026-offer' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
  };

  const handleDiscoveryCallClick = () => {
    trackEvent('Engagement', 'Click', 'Book Discovery Call');
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen 
          ? 'bg-brand-light/80 backdrop-blur-md py-3 shadow-sm max-lg:bg-brand-light max-lg:shadow-md' 
          : 'bg-transparent py-5 max-lg:bg-brand-light max-lg:py-3 max-lg:shadow-sm'
      }`}
    >
      <nav className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand-deep rounded-lg flex items-center justify-center overflow-hidden border border-white/10 group-hover:scale-110 transition-transform relative">
            <img 
              src="https://i.ibb.co/Ndz12Cf1/464676781-1740688160080191-5274370580317505912-n.jpg" 
              alt="Uchetech Studiosng Logo" 
              className="w-full h-full object-cover relative z-10"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-white font-black text-xs">US</span>
          </div>
          <span className="text-2xl font-extrabold tracking-tighter">
            Uchetech<span className="text-brand-primary"> Studiosng</span>.
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-brand-primary/5 rounded-full border border-brand-primary/10">
            <Activity size={14} className="text-brand-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-deep/60">
              Studio Live: <span className="text-brand-primary">{activeUsers} Active</span>
            </span>
          </div>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm font-semibold text-brand-deep hover:text-brand-primary transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <Link 
            to="/contact" 
            onClick={handleDiscoveryCallClick}
            className="bg-brand-deep text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-brand-primary hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-brand-primary/40 active:scale-95"
          >
            Book Discovery Call
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-light shadow-xl border-t border-brand-primary/10 lg:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-lg font-semibold py-2 border-b border-brand-primary/5 text-brand-deep"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/contact"
                onClick={handleDiscoveryCallClick}
                className="bg-brand-primary text-white text-center py-4 rounded-xl font-bold mt-4 hover:bg-brand-deep hover:scale-[1.02] transition-all active:scale-95 shadow-lg"
              >
                Book Discovery Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

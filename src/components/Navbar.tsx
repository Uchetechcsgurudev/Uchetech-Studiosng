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
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Industries', href: '/industries' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Academy', href: '/academy' },
    { name: 'Blog', href: '/blog' },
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
    <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-7xl z-50 pointer-events-none">
      <motion.div
        layout
        initial={false}
        animate={{
          backgroundColor: isMobileMenuOpen || isScrolled ? 'rgba(10, 26, 18, 0.9)' : 'rgba(10, 26, 18, 0.4)',
          borderRadius: isMobileMenuOpen ? '2rem' : '3rem',
        }}
        transition={{ duration: 0.3 }}
        className="w-full pointer-events-auto backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3 md:px-6 md:py-3 flex justify-between items-center">
          {/* Branding Slot: Profile-style Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10 group-hover:scale-105 transition-transform">
              <img 
                src="https://i.ibb.co/Ndz12Cf1/464676781-1740688160080191-5274370580317505912-n.jpg" 
                alt="UCHE" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-sm md:text-md tracking-tighter leading-tight">
                Uchetech<span className="text-brand-primary"> Studiosng.</span>
              </span>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
                <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest">{activeUsers} Online</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href}
                className={`text-sm font-bold transition-all hover:text-brand-primary ${
                  location.pathname === link.href ? 'text-brand-primary' : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Link 
              to="/contact" 
              onClick={handleDiscoveryCallClick}
              className="bg-brand-primary text-brand-dark px-6 py-2.5 rounded-full text-sm font-black hover:bg-white hover:scale-105 transition-all active:scale-95 shadow-lg shadow-brand-primary/20"
            >
              Start Project
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden w-10 h-10 flex items-center justify-center text-white bg-white/5 rounded-full border border-white/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Vertical Expansion (Accordion Menu) */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden border-t border-white/5"
            >
              <div className="p-6 flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    to={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="text-white/70 text-xl font-bold hover:text-brand-primary transition-colors flex items-center justify-between group"
                  >
                    {link.name}
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="text-brand-primary"
                    >
                      →
                    </motion.span>
                  </Link>
                ))}
                <Link 
                  to="/contact"
                  onClick={handleDiscoveryCallClick}
                  className="mt-4 bg-brand-primary text-brand-dark text-center py-4 rounded-2xl font-black text-lg hover:bg-white transition-all active:scale-95"
                >
                  Book Discovery Call
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

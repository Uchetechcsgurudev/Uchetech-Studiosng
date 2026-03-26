import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ExitIntentPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
        localStorage.setItem('exit-intent-shown', 'true');
      }
    };

    const shownBefore = localStorage.getItem('exit-intent-shown');
    if (!shownBefore) {
      document.addEventListener('mouseleave', handleMouseLeave);
      return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }
  }, [hasShown]);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVisible(false)}
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white rounded-[40px] p-10 md:p-16 max-w-2xl w-full shadow-2xl overflow-hidden"
          >
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 blur-[100px] -z-10" />
            
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-brand-dark transition-all"
            >
              <X size={20} />
            </button>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-blue/10 rounded-3xl text-brand-blue mb-8 animate-bounce">
                <Gift size={40} />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black uppercase mb-6 leading-tight">
                Wait! Don't Leave <br />
                <span className="text-brand-blue">Empty-Handed.</span>
              </h2>
              
              <p className="text-xl text-gray-500 mb-10 leading-relaxed">
                Get our <span className="text-brand-dark font-bold">"2026 SME Growth Blueprint"</span> (Worth ₦150,000) for FREE. It's our gift to help you scale.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link 
                  to="/contact" 
                  onClick={() => setIsVisible(false)}
                  className="w-full sm:w-auto bg-brand-dark text-white px-12 py-5 rounded-full font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-brand-blue transition-all shadow-xl hover:shadow-brand-blue/30 group"
                >
                  Claim My Free Blueprint
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
                <button 
                  onClick={() => setIsVisible(false)}
                  className="w-full sm:w-auto text-gray-400 font-bold uppercase tracking-widest text-sm hover:text-brand-dark transition-colors"
                >
                  No thanks, I'm good.
                </button>
              </div>
              
              <div className="mt-12 flex items-center justify-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <div className="flex items-center gap-1">
                  <Zap size={14} className="text-brand-gold" />
                  <span>Limited Time Offer</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-gray-200" />
                <span>No Credit Card Required</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

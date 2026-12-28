import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-4 left-4 right-24 md:left-6 md:right-auto md:w-96 z-[60]"
        >
          <div className="bg-white rounded-3xl p-6 shadow-2xl border border-gray-100 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="w-10 h-10 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                <Shield size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-brand-dark">Cookie Policy</h4>
                <p className="text-xs text-gray-500 leading-relaxed mt-1">
                  We use cookies to enhance your experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
                </p>
              </div>
              <button onClick={accept} aria-label="Dismiss cookie notice" className="text-gray-400 hover:text-brand-dark transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={accept}
                className="flex-1 bg-brand-dark text-white py-3 rounded-xl text-sm font-bold hover:bg-brand-blue transition-all"
              >
                Accept All
              </button>
              <Link 
                to="/privacy" 
                className="text-xs font-bold text-gray-400 hover:text-brand-dark transition-colors px-2"
              >
                Settings
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

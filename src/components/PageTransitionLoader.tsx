import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { LogoSymbol } from './Logo';

export const PageTransitionLoader: React.FC = () => {
  const location = useLocation();
  const [isNavigating, setIsNavigating] = useState(false);
  const isFirstRender = useRef(true);
  const prevPathname = useRef(location.pathname);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      prevPathname.current = location.pathname;
      return;
    }

    if (prevPathname.current !== location.pathname) {
      prevPathname.current = location.pathname;
      setIsNavigating(true);

      const timer = setTimeout(() => {
        setIsNavigating(false);
      }, 480);

      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {isNavigating && (
        <motion.div
          key="page-loader-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-brand-deep/95 backdrop-blur-md"
        >
          {/* Top Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/5 overflow-hidden">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 0.48, ease: "easeInOut" }}
              className="h-full w-full bg-gradient-to-r from-transparent via-brand-primary to-brand-primary"
            />
          </div>

          <div className="relative flex flex-col items-center">
            {/* Ambient Background Aura */}
            <div className="absolute -inset-10 bg-brand-primary/25 rounded-full blur-3xl animate-pulse" />

            {/* Logo Emblem Container */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-brand-dark border border-white/15 shadow-2xl flex items-center justify-center p-3 backdrop-blur-xl overflow-hidden"
            >
              <LogoSymbol size={64} className="drop-shadow-[0_0_16px_rgba(255,255,255,0.35)] animate-pulse" />
            </motion.div>

            {/* Studio Identity Subtitle */}
            <motion.div 
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.2 }}
              className="mt-5 text-center relative z-10"
            >
              <span className="text-white font-extrabold text-sm sm:text-base tracking-tight">
                Uchetech<span className="text-brand-red"> Studios</span>
              </span>
              <div className="flex items-center justify-center gap-1.5 mt-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-ping" />
                <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">
                  Loading Page...
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

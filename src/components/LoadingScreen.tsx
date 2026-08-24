import React from 'react';
import { motion } from 'motion/react';
import { LogoSymbol } from './Logo';

interface LoadingScreenProps {
  message?: string;
  fullScreen?: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ 
  message = "Loading experience...",
  fullScreen = true 
}) => {
  return (
    <div 
      className={`flex flex-col items-center justify-center bg-brand-deep ${
        fullScreen ? 'fixed inset-0 z-50 min-h-screen w-full' : 'py-20 w-full'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Ambient Glow Aura */}
        <div className="absolute -inset-8 bg-brand-primary/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

        {/* Animated Brand Emblem */}
        <motion.div
          animate={{
            scale: [1, 1.06, 1],
            opacity: [0.9, 1, 0.9],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-brand-dark border border-white/10 shadow-2xl flex items-center justify-center p-3 backdrop-blur-xl overflow-hidden"
        >
          <LogoSymbol size={80} className="drop-shadow-[0_0_16px_rgba(255,255,255,0.3)]" />
        </motion.div>

        {/* Brand Text */}
        <div className="mt-8 text-center relative z-10">
          <div className="text-white font-extrabold text-lg sm:text-xl tracking-tight">
            Uchetech<span className="text-brand-red"> Studios</span>
          </div>
          
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-primary animate-ping" />
            <p className="text-xs font-semibold text-white/60 tracking-wider uppercase">
              {message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Magnetic } from './Magnetic';

const words = [
  "Digital Assets",
  "Landing Pages",
  "Brand Identities",
  "Websites",
  
];

import { useAnalytics } from '../hooks/useAnalytics';

export const Hero = () => {
  const [index, setIndex] = useState(0);
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative pt-40 pb-20 overflow-hidden bg-[#0a0a0a] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920" alt="" className="h-full w-full object-cover opacity-[0.15] grayscale blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-[#0a0a0a]" />
      </div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 mb-12"
        >
          <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-red">Available for 2026 Projects</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight [word-spacing:0.12em] leading-[0.95] mb-8 text-balance uppercase"
        >
          We Build <br className="md:hidden" />
          <div className="inline-block relative h-[1.1em] align-top overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[index]}
                initial={{ y: 24, opacity: 0.35 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0.35 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="inline-block text-[#FF4D4D] [word-spacing:0.12em]"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </div>
          <br />
          <span className="text-white [word-spacing:0.12em]">That Scale.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0.35, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto mb-16 text-balance font-medium leading-relaxed"
        >
          I help founders and businesses launch professional websites and brands that turn visitors into customers. 50+ paid projects delivered since 2022 from Abuja, working with clients worldwide.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center gap-8 mb-24 items-center"
        >
          <Magnetic>
            <Link 
              to="/portfolio" 
              onClick={() => trackEvent('Engagement', 'Click', 'View Our Work')}
              className="border border-white/40 text-white px-12 py-5 min-w-[220px] text-center rounded-full font-black uppercase tracking-widest text-xs hover:bg-white hover:text-brand-dark transition-all block"
            >
              View Portfolio
            </Link>
          </Magnetic>
          <Magnetic>
            <Link to="/contact" className="bg-brand-red text-white px-12 py-5 min-w-[220px] text-center rounded-full font-black uppercase tracking-widest text-xs hover:bg-white hover:text-brand-dark transition-all shadow-2xl shadow-brand-red/20 block block">
              Get Started
            </Link>
          </Magnetic>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative max-w-6xl mx-auto rounded-[48px] overflow-hidden shadow-2xl border border-white/5 bg-white/5 p-4"
        >
          <div className="rounded-[32px] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" 
              alt="Uchetech Studiosng Work" 
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              loading="eager"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

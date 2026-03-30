import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Magnetic } from './Magnetic';

const words = [
  "Digital Assets",
  "SaaS Projects",
  "Brand Identity",
  "Websites",
  "Business Strategy"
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
    <section id="home" className="pt-40 pb-20 overflow-hidden bg-white">
      <div className="container mx-auto px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.9] mb-8 text-balance"
        >
          We Build <br className="md:hidden" />
          <div className="inline-block relative h-[1.1em] align-top overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[index]}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="inline-block text-brand-blue"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </div>
          <br />
          <span className="text-brand-dark">That Scale Business.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12 text-balance"
        >
          Engineering growth for SMEs. We help Wedding/Event Planners, Fashion Brands, and Educational Platforms start, grow, and scale with precision.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center gap-6 mb-20 items-center"
        >
          <Magnetic>
            <Link 
              to="/portfolio" 
              onClick={() => trackEvent('Engagement', 'Click', 'View Our Work')}
              className="bg-brand-dark text-white px-10 py-4 rounded-full font-bold hover:bg-brand-blue transition-all shadow-xl hover:shadow-brand-blue/30 block"
            >
              View Our Work
            </Link>
          </Magnetic>
          <Magnetic>
            <Link to="/contact" className="border-2 border-brand-dark text-brand-dark px-10 py-4 rounded-full font-bold hover:bg-brand-dark hover:text-white transition-all block">
              Get Started
            </Link>
          </Magnetic>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-100"
        >
          <img 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=60&w=1200" 
            alt="Uchetech Studiosng Work" 
            className="w-full h-auto"
            referrerPolicy="no-referrer"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        </motion.div>
      </div>
    </section>
  );
};

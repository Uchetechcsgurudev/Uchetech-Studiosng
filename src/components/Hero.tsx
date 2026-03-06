import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-cream text-brand-dark">
      {/* Warm Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-blue mb-8 block">
              Uchetech_Studiosng // Digital_Engineering_Firm
            </span>
            <h1 className="text-[14vw] md:text-[10vw] font-black uppercase leading-[0.82] tracking-[-0.04em] mb-12 transform -skew-x-6">
              Build<br />
              <span className="italic font-serif font-light lowercase text-brand-blue">Legacy.</span>
            </h1>
            <p className="text-xl md:text-3xl font-serif italic text-brand-dark/60 leading-tight mb-12 max-w-2xl">
              "We engineer high-performance digital assets that transform businesses into market leaders."
            </p>
            
            <div className="flex flex-wrap gap-8 items-center">
              <a 
                href="#contact" 
                className="bg-brand-dark text-white px-12 py-6 rounded-full font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-brand-blue transition-all shadow-2xl shadow-black/10"
              >
                Initiate_Discovery
              </a>
              <a 
                href="#portfolio" 
                className="group flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-dark/60 hover:text-brand-dark transition-all"
              >
                View_Selected_Works <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Rail Text */}
      <div className="absolute right-12 bottom-12 hidden lg:block">
        <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-brand-dark/10 vertical-rl transform rotate-180">
          Precision // Performance // Prestige
        </div>
      </div>
    </section>
  );
};

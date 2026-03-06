import React from 'react';
import { motion } from 'motion/react';
import { Founder } from '../components/Founder';
import { Ecosystem } from '../components/Ecosystem';

export const About = () => {
  return (
    <div className="pt-32 bg-brand-cream text-brand-dark min-h-screen selection:bg-brand-dark selection:text-brand-cream">
      <section className="min-h-[80vh] grid lg:grid-cols-2 border-b border-brand-dark/10">
        <div className="p-12 md:p-24 flex flex-col justify-center border-r border-brand-dark/10">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] mb-8 opacity-50">
            Genesis // Uchetech_Studiosng
          </span>
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[10vw] lg:text-[7vw] font-black uppercase leading-[0.88] tracking-[-0.02em] mb-12"
          >
            Engineered <br />
            <span className="italic font-serif font-light lowercase text-brand-blue">for_Growth.</span>
          </motion.h1>
          <p className="text-xl md:text-2xl font-serif italic leading-relaxed opacity-70 max-w-lg">
            "We believe that digital presence should be more than just aesthetic. It should be robust, scalable, and engineered for measurable business results."
          </p>
        </div>
        <div className="relative bg-brand-dark overflow-hidden flex items-center justify-center p-12">
          <div className="absolute inset-0 opacity-30">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
              alt="Team" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 text-white text-center">
            <div className="w-32 h-32 border border-white rounded-full flex items-center justify-center mx-auto mb-8 animate-spin-slow">
              <span className="font-mono text-[10px] uppercase tracking-widest">Est. 2024</span>
            </div>
            <h2 className="text-4xl font-serif italic">The_Uchetech_Standard</h2>
          </div>
          <div className="absolute bottom-12 left-12 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40 vertical-rl transform rotate-180">
            Precision_Engineering // Creative_Soul
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-4 border-b border-brand-dark/10">
        <div className="p-12 border-r border-brand-dark/10 hover:bg-brand-dark hover:text-white transition-all group">
          <div className="text-6xl font-black mb-4">150+</div>
          <div className="font-mono text-[10px] uppercase tracking-widest opacity-50 group-hover:opacity-100">Projects_Executed</div>
        </div>
        <div className="p-12 border-r border-brand-dark/10 hover:bg-brand-dark hover:text-white transition-all group">
          <div className="text-6xl font-black mb-4">98%</div>
          <div className="font-mono text-[10px] uppercase tracking-widest opacity-50 group-hover:opacity-100">Client_Retention</div>
        </div>
        <div className="p-12 border-r border-brand-dark/10 hover:bg-brand-dark hover:text-white transition-all group">
          <div className="text-6xl font-black mb-4">10M+</div>
          <div className="font-mono text-[10px] uppercase tracking-widest opacity-50 group-hover:opacity-100">Revenue_Impact</div>
        </div>
        <div className="p-12 hover:bg-brand-dark hover:text-white transition-all group">
          <div className="text-6xl font-black mb-4">24/7</div>
          <div className="font-mono text-[10px] uppercase tracking-widest opacity-50 group-hover:opacity-100">System_Uptime</div>
        </div>
      </section>

      <Founder />
      <Ecosystem />
    </div>
  );
};

import React from 'react';
import { motion } from 'motion/react';

export const Agitation = () => {
  return (
    <section className="py-24 bg-brand-cream border-y border-black/5">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif italic text-4xl md:text-5xl lg:text-6xl mb-12 leading-tight text-brand-dark"
          >
            Stop Settling for "Average"
          </motion.h2>
          
          <div className="space-y-6 text-lg text-brand-dark/60">
            <p>
              You have a solid business, but your digital presence doesn't reflect your ambition. 
              Whether you're a high-end Wedding Planner, a rising Fashion Brand, or an Educational Platform, you’ve likely tried DIY tools that look amateur.
            </p>
            <p>
              The result? A disjointed brand that confuses customers and stalls your growth.
            </p>
            <p className="text-brand-dark font-bold text-xl">
              That’s where Uchetech Studiosng comes in.
            </p>
            <p>
              We are Engineers & Creatives. We don't just "make logos." We build systems—combining Engineering, Code, and Strategy to ensure your SME dominates its niche and scales sustainably.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

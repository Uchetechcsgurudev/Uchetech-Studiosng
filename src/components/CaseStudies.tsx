import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '../constants';

export const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-24 bg-brand-cream border-y border-black/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-brand-dark">Case Studies</h2>
          <p className="text-xl text-brand-dark/60 max-w-2xl mx-auto">
            Dive deep into how we transformed these businesses with design, code, and strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project) => (
            <motion.div 
              key={project.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-black/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-blue text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                  {project.tags[0]}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-brand-dark">{project.title}</h3>
                <p className="text-brand-dark/60 mb-8 line-clamp-3">
                  {project.description}
                </p>
                <a 
                  href={`#case-${project.id}`}
                  className="inline-flex items-center gap-2 font-bold text-brand-dark hover:text-brand-blue transition-colors"
                >
                  View Full Case Study →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

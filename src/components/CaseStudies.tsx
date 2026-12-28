import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, PORTFOLIO_CATEGORIES } from '../constants';
import { ProjectCard } from './ProjectCard';

export const CaseStudies = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = activeCategory === 'all' 
    ? PROJECTS.slice(0, 6) 
    : PROJECTS.filter(p => p.category === activeCategory).slice(0, 6);

  return (
    <section id="case-studies" className="py-16 bg-brand-dark text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-24 gap-8 md:gap-12">
          <div className="max-w-2xl">
            <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">Selected Work</div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">
              Crafting <span className="text-brand-red">Digital Excellence</span> in Nigeria.
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2 md:gap-3">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-2 rounded-full text-[8px] font-black uppercase tracking-widest transition-all ${
                activeCategory === 'all' 
                  ? 'bg-brand-red text-brand-dark' 
                  : 'bg-white/5 text-gray-500 hover:bg-white/10'
              }`}
            >
              All
            </button>
            {PORTFOLIO_CATEGORIES.filter((cat) => ['web-development', 'brand-identity', 'logo-design'].includes(cat.id)).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 rounded-full text-[8px] font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-brand-red text-brand-dark' 
                    : 'bg-white/5 text-gray-500 hover:bg-white/10'
                }`}
              >
                {cat.title.replace(' Engineering', '')}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 gap-12 lg:gap-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-24 bg-white/5 rounded-[40px] border border-dashed border-white/10">
            <p className="text-gray-500 font-medium italic">No projects found in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
};

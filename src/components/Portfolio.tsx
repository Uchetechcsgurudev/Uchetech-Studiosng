import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../constants';

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 bg-brand-cream text-brand-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-start mb-32">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-blue mb-6">
            Archive // Selected_Works
          </span>
          <h2 className="text-[12vw] md:text-[8vw] font-black uppercase leading-[0.82] tracking-[-0.04em] transform -skew-x-6">
            Master<br />pieces.
          </h2>
        </div>

        <div className="space-y-48 mb-48">
          {PROJECTS.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col lg:flex-row items-start gap-12 lg:gap-32 ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1 w-full group relative">
                <div className="relative overflow-hidden aspect-[16/11] bg-black/5 border border-black/5">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 border border-black/10 rounded-full flex items-center justify-center bg-brand-cream/50 backdrop-blur-xl group-hover:bg-brand-blue group-hover:border-brand-blue group-hover:text-white transition-all duration-500">
                  <ArrowRight size={32} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              
              <div className="flex-1 pt-12">
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="font-mono text-[9px] uppercase tracking-widest border border-black/20 px-3 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[10px] opacity-30 mb-4 block">0{index + 1}_PROJECT</span>
                <h3 className="text-6xl font-black uppercase tracking-tighter mb-8">{project.title}</h3>
                <p className="text-brand-dark/50 text-xl mb-12 leading-relaxed max-w-md font-serif italic">
                  "{project.description}"
                </p>
                <Link 
                  to="/portfolio"
                  className="inline-flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] border-b border-black/20 pb-2 hover:border-brand-blue transition-all"
                >
                  Explore_Case_Study <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link 
            to="/portfolio" 
            className="inline-block bg-brand-dark text-white px-16 py-8 rounded-full text-2xl font-black hover:bg-brand-blue transition-all shadow-2xl shadow-black/10"
          >
            View_Full_Archive
          </Link>
        </div>
      </div>
    </section>
  );
};

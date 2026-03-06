import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS, IDENTITY_GALLERY, WEBAPP_GALLERY } from '../constants';
import { ArrowRight, ExternalLink, Layout, Palette, Code } from 'lucide-react';

export const PortfolioPage = () => {
  return (
    <div className="pt-32 bg-brand-cream text-brand-dark min-h-screen">
      <section className="py-20 overflow-hidden">
        <div className="container mx-auto px-6 relative">
          <div className="flex flex-col items-start">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-blue mb-4 opacity-70">
              Selected_Works // 2024-2026
            </span>
            <motion.h1 
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[18vw] md:text-[14vw] font-black uppercase leading-[0.82] tracking-[-0.04em] mb-12 transform -skew-x-6"
            >
              Master<br />pieces.
            </motion.h1>
            <div className="max-w-xl">
              <p className="text-xl md:text-2xl text-brand-dark/60 leading-tight mb-8 font-light">
                A curated selection of digital assets engineered to help businesses scale, grow, and dominate their markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-black/10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-x-12 gap-y-32 mb-32">
            {PROJECTS.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative overflow-hidden aspect-[16/11] mb-10 bg-black/5 border border-black/5">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="font-mono text-[9px] uppercase tracking-widest bg-brand-dark text-white px-3 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-start gap-8">
                  <div className="flex-1">
                    <span className="font-mono text-[10px] opacity-40 mb-2 block">0{index + 1}_PROJECT</span>
                    <h3 className="text-5xl font-bold uppercase tracking-tighter mb-6 group-hover:text-brand-blue transition-colors">{project.title}</h3>
                    <p className="text-brand-dark/50 text-lg mb-8 leading-relaxed max-w-md">
                      {project.description}
                    </p>
                    <button className="group/btn flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] border-b border-black/20 pb-2 hover:border-brand-blue transition-all">
                      Case_Study <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-12 mb-48">
            <div className="p-12 border border-black/10 hover:bg-brand-dark hover:text-white transition-all group">
              <div className="w-16 h-16 border border-current rounded-full flex items-center justify-center mb-8">
                <Palette size={32} />
              </div>
              <h4 className="text-3xl font-bold uppercase tracking-tighter mb-4">Visual_Identity</h4>
              <p className="font-mono text-[10px] uppercase tracking-widest opacity-60 group-hover:opacity-100">60+ Brands_Transformed</p>
            </div>
            <div className="p-12 border border-black/10 hover:bg-brand-dark hover:text-white transition-all group">
              <div className="w-16 h-16 border border-current rounded-full flex items-center justify-center mb-8">
                <Layout size={32} />
              </div>
              <h4 className="text-3xl font-bold uppercase tracking-tighter mb-4">Web_Experiences</h4>
              <p className="font-mono text-[10px] uppercase tracking-widest opacity-60 group-hover:opacity-100">45+ High-Performance_Sites</p>
            </div>
            <div className="p-12 border border-black/10 hover:bg-brand-dark hover:text-white transition-all group">
              <div className="w-16 h-16 border border-current rounded-full flex items-center justify-center mb-8">
                <Code size={32} />
              </div>
              <h4 className="text-3xl font-bold uppercase tracking-tighter mb-4">Custom_Apps</h4>
              <p className="font-mono text-[10px] uppercase tracking-widest opacity-60 group-hover:opacity-100">15+ Scalable_Solutions</p>
            </div>
          </div>

          <div className="mb-48">
            <div className="flex justify-between items-end mb-16">
              <h2 className="text-7xl font-black uppercase tracking-tighter leading-none">Identity_Archive</h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">01_Gallery</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
              {IDENTITY_GALLERY.map((item) => (
                <motion.div 
                  key={item.id}
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  className="aspect-square grayscale hover:grayscale-0 transition-all duration-500"
                >
                  <img 
                    src={item.imageUrl} 
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-16">
              <h2 className="text-7xl font-black uppercase tracking-tighter leading-none">Digital_Canvas</h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">02_Gallery</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
              {WEBAPP_GALLERY.map((item) => (
                <motion.div 
                  key={item.id}
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  className="aspect-square grayscale hover:grayscale-0 transition-all duration-500"
                >
                  <img 
                    src={item.imageUrl} 
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

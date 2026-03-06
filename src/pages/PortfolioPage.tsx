import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS, IDENTITY_GALLERY, WEBAPP_GALLERY } from '../constants';
import { ArrowRight, ExternalLink, Layout, Palette, Code } from 'lucide-react';
import { SEO } from '../components/SEO';

export const PortfolioPage = () => {
  return (
    <div className="pt-32">
      <SEO 
        title="Portfolio | Digital Masterpieces"
        description="A curated selection of digital assets we've engineered to help businesses scale, grow, and dominate their markets."
        keywords="Uchetech portfolio, digital masterpieces, visual identity gallery, web mobile gallery, high performance sites"
      />
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"
          />
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-serif mb-8 relative z-10"
          >
            Our <span className="text-brand-blue">Masterpieces</span>.
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed relative z-10">
            A curated selection of digital assets we've engineered to help businesses scale, grow, and dominate their markets.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 mb-32">
            {PROJECTS.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-[40px] shadow-2xl bg-gray-100 aspect-[16/10] mb-8">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button className="bg-white text-brand-dark p-4 rounded-full hover:bg-brand-blue hover:text-white transition-all">
                      <ExternalLink size={24} />
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest font-black text-brand-blue bg-brand-blue/5 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-bold mb-4 group-hover:text-brand-blue transition-colors">{project.title}</h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {project.description}
                </p>
                <button className="flex items-center gap-2 font-bold text-brand-dark hover:gap-4 transition-all border-b-2 border-brand-dark pb-1">
                  View Case Study <ArrowRight size={20} />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-12 mb-32">
            <div className="text-center p-10 bg-brand-blue/5 rounded-[40px] border border-brand-blue/10">
              <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mx-auto mb-6">
                <Palette size={32} />
              </div>
              <h4 className="text-2xl font-bold mb-4">Visual Identity</h4>
              <p className="text-gray-600">60+ Brands Transformed</p>
            </div>
            <div className="text-center p-10 bg-brand-gold/5 rounded-[40px] border border-brand-gold/10">
              <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold mx-auto mb-6">
                <Layout size={32} />
              </div>
              <h4 className="text-2xl font-bold mb-4">Web Experiences</h4>
              <p className="text-gray-600">45+ High-Performance Sites</p>
            </div>
            <div className="text-center p-10 bg-brand-red/5 rounded-[40px] border border-brand-red/10">
              <div className="w-16 h-16 bg-brand-red/10 rounded-2xl flex items-center justify-center text-brand-red mx-auto mb-6">
                <Code size={32} />
              </div>
              <h4 className="text-2xl font-bold mb-4">Custom Apps</h4>
              <p className="text-gray-600">15+ Scalable Solutions</p>
            </div>
          </div>

          <div className="mb-32">
            <h2 className="text-4xl font-serif mb-12 text-center">Visual Identity Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {IDENTITY_GALLERY.map((item) => (
                <motion.div 
                  key={item.id}
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  className="rounded-xl overflow-hidden shadow-lg aspect-square"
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
            <h2 className="text-4xl font-serif mb-12 text-center">Web & Mobile Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {WEBAPP_GALLERY.map((item) => (
                <motion.div 
                  key={item.id}
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  className="rounded-xl overflow-hidden shadow-lg aspect-square"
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

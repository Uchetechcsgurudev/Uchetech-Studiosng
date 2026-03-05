import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PROJECTS, IDENTITY_GALLERY, WEBAPP_GALLERY } from '../constants';

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Our Jobs</h2>
          <div className="w-20 h-1.5 bg-brand-blue mx-auto rounded-full" />
          <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
            A showcase of our most impactful transformations and digital engineering projects.
          </p>
        </div>

        <div className="space-y-32 mb-32">
          {PROJECTS.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1 w-full">
                <div className="relative group overflow-hidden rounded-3xl shadow-2xl bg-gray-100">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest font-black text-brand-blue bg-brand-blue/5 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{project.title}</h3>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {project.description}
                </p>
                <a 
                  href={`#case-${project.id}`}
                  className="inline-flex items-center gap-2 font-bold text-brand-dark border-b-2 border-brand-dark pb-1 hover:text-brand-blue hover:border-brand-blue transition-all"
                >
                  View Case Study
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Identity Gallery */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Visual Identity in Action</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore examples of complete brand systems we deliver – from logo variations to full visual guidelines and mockups.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {IDENTITY_GALLERY.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -10 }}
                className="rounded-2xl overflow-hidden shadow-lg aspect-square"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.alt}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* WebApp Gallery */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Website & Mobile App Design</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We create stunning, user-centered websites and mobile apps that are beautiful, fast, and conversion-focused.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {WEBAPP_GALLERY.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -10 }}
                className="rounded-2xl overflow-hidden shadow-lg aspect-square"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.alt}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-center">
          <Link 
            to="/" 
            className="inline-flex items-center gap-3 bg-brand-dark text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-blue transition-all shadow-xl group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

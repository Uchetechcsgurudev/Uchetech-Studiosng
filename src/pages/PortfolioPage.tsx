import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  PROJECTS, 
  PORTFOLIO_CATEGORIES, 
  SKILLS, 
  TOOLS, 
  CONTACT_INFO,
  BIO,
  USER_INFO
} from '../constants';
import { 
  Mail, 
  Phone, 
  Instagram, 
  ExternalLink, 
  ChevronRight,
  ArrowLeft,
  Code,
  Layout,
  Globe,
  Zap,
  MessageSquare
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { ProjectCard } from '../components/ProjectCard';
import { Counter } from '../components/Counter';

import { useAnalytics } from '../hooks/useAnalytics';

export const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const navigate = useNavigate();
  const { trackEvent } = useAnalytics();

  const filteredProjects = PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen pt-20">
      <SEO 
        title="Portfolio & Projects | Uchetech Studios"
        description="Explore Uchetech Studios portfolio of web design, custom software, brand identity systems, and digital ecosystems engineered for clients across Nigeria and globally."
        keywords="Uchetech Studios Portfolio, Web Design Portfolio Abuja, Software Projects Nigeria, Brand Identity Case Studies"
        url="https://www.uchetechstudiosng.com.ng/portfolio"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Portfolio", url: "/portfolio" }
        ]}
      />

      {/* Back Button */}
      <div className="container mx-auto px-6 pt-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-all">
            <ArrowLeft size={20} />
          </div>
          <span className="font-bold uppercase tracking-widest text-sm">Back</span>
        </button>
      </div>

      {/* Hero Section - Editorial Style */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-end">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-8 md:mb-12">
                <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Available for 2026 Projects</span>
              </div>
              
              <h1 className="text-6xl md:text-[12rem] font-black leading-[0.82] tracking-tighter uppercase mb-12 md:mb-16">
                Digital <br />
                <span className="text-brand-red">Architect.</span>
              </h1>
              
              <div className="max-w-xl">
                <p className="text-xl md:text-3xl text-gray-400 leading-tight font-medium mb-12">
                  Engineering high-performance digital ecosystems for ambitious brands across Africa and beyond.
                </p>
                
                <div className="flex flex-wrap gap-6 md:gap-12">
                  <div>
                    <div className="text-3xl md:text-5xl font-black text-brand-red mb-1 md:mb-2">
                      <Counter value={150} />+
                    </div>
                    <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Projects Delivered</div>
                  </div>
                  <div>
                    <div className="text-3xl md:text-5xl font-black text-brand-red mb-1 md:mb-2">
                      <Counter value={5} />+
                    </div>
                    <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Years Experience</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative group"
            >
              <div className="aspect-[4/5] rounded-[40px] md:rounded-[60px] overflow-hidden border border-white/10 relative">
                <img 
                  src={USER_INFO.imageUrl} 
                  alt={USER_INFO.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 md:-bottom-10 -left-6 md:-left-10 bg-white text-brand-dark p-6 md:p-10 rounded-[30px] md:rounded-[40px] shadow-2xl transform rotate-[-6deg] hover:rotate-0 transition-transform duration-500">
                <div className="text-3xl md:text-4xl font-black leading-none mb-2">
                  <Counter value={98} suffix="%" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Client Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About & Skills Bento Grid */}
      <section className="py-24 bg-[#050505]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* Bio Card */}
            <div className="lg:col-span-6 bg-[#0f0f0f] border border-white/5 rounded-3xl p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-white tracking-tight">The Strategy</h3>
                <div className="text-sm text-gray-400 leading-relaxed space-y-4">
                  {BIO.split('\n\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 mt-10">
                <a href={`mailto:${CONTACT_INFO.email}`} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-red hover:border-brand-red hover:text-brand-dark text-white transition-all">
                  <Mail size={16} />
                </a>
                <a href={`https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, '')}`} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-red hover:border-brand-red hover:text-brand-dark text-white transition-all">
                  <Phone size={16} />
                </a>
                <a href={`https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-red hover:border-brand-red hover:text-brand-dark text-white transition-all">
                  <Instagram size={16} />
                </a>
              </div>
            </div>

            {/* Tech Stack Card */}
            <div className="lg:col-span-3 bg-brand-dark border border-white/5 rounded-3xl p-8 lg:p-10 flex flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                <Code size={40} className="text-brand-red" />
              </div>
              <h4 className="text-xl font-bold text-white tracking-tight mb-8 relative z-10">Tech<br/>Stack</h4>
              <div className="flex flex-wrap gap-2 relative z-10 mt-auto">
                {SKILLS.map(skill => (
                  <span key={skill} className="text-[10px] font-bold uppercase tracking-wider bg-brand-red/10 text-brand-red px-3 py-1.5 rounded-lg border border-brand-red/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools Card */}
            <div className="lg:col-span-3 bg-[#0f0f0f] border border-white/5 rounded-3xl p-8 lg:p-10 flex flex-col">
              <h4 className="text-xl font-bold text-white tracking-tight mb-8">Tools of Trade</h4>
              <div className="space-y-5 mt-auto">
                {TOOLS.map((tool, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      <span>{tool.name}</span>
                      <span className="text-white">{tool.proficiency}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tool.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.1 }}
                        className="h-full bg-brand-red rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Identity Case Studies - Selected Style */}
      <section className="py-32 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">Brand Identity Case Studies</div>
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
                Strategic <br />
                <span className="text-brand-red">Identity.</span>
              </h2>
            </div>
            <div className="w-32 h-[1px] bg-white/10 hidden md:block" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {PROJECTS.filter(p => ['lentimorgan-travels', 'melisstorez', 'earthic-energy'].includes(p.id)).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Web Development Section - Selected Style */}
      <section className="py-32 bg-white text-brand-dark">
        <div className="container mx-auto px-6">
          <div className="mb-24">
            <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">Engineering Excellence</div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              Web <br />
              <span className="text-brand-red">Development.</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {PROJECTS.filter(p => p.category === 'web-development').map((project) => (
              <ProjectCard key={project.id} project={project} lightMode={true} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Categories Section - Modern Grid */}
      <section className="py-20 md:py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-24 gap-8 md:gap-12">
            <div className="max-w-2xl">
              <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">Selected Works</div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6 md:mb-8">
                Crafting <span className="text-brand-red">Digital Excellence</span> in Nigeria.
              </h2>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-6 w-full lg:w-auto">
              <div className="flex flex-wrap gap-2 md:gap-3">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`px-6 md:px-8 py-2.5 md:py-3 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeCategory === 'all' 
                      ? 'bg-brand-red text-brand-dark' 
                      : 'bg-white/5 text-gray-500 hover:bg-white/10'
                  }`}
                >
                  All
                </button>
                {PORTFOLIO_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-6 md:px-8 py-2.5 md:py-3 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest transition-all ${
                      activeCategory === cat.id 
                        ? 'bg-brand-red text-brand-dark' 
                        : 'bg-white/5 text-gray-500 hover:bg-white/10'
                    }`}
                  >
                    {cat.title.replace(' Engineering', '')}
                  </button>
                ))}
              </div>
              {/* Decorative Scrollbar Indicator */}
              <div className="hidden lg:block w-64 h-1 bg-white/5 rounded-full overflow-hidden relative">
                <div className="absolute inset-y-0 left-0 w-1/3 bg-brand-red rounded-full" />
              </div>
            </div>
          </div>

          <motion.div 
            layout
            className="grid md:grid-cols-2 gap-12 lg:gap-16"
          >
            <AnimatePresence mode="popLayout">
              {(activeCategory === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === activeCategory)).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>

          {(activeCategory !== 'all' && PROJECTS.filter(p => p.category === activeCategory).length === 0) && (
            <div className="text-center py-32 bg-white/5 rounded-[60px] border border-dashed border-white/10">
              <p className="text-gray-500 font-medium italic">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section - Minimalist & Bold */}
      <section className="py-32 md:py-48 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-red opacity-[0.02]" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-[12rem] font-black uppercase tracking-tighter leading-[0.8] mb-12 md:mb-16">
              Let's build <br />
              <span className="text-brand-red">Legendary.</span>
            </h2>
            <Link 
              to="/contact"
              className="inline-flex items-center gap-4 md:gap-6 bg-brand-red text-brand-dark px-10 md:px-16 py-6 md:py-8 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.3em] hover:bg-white transition-all hover:scale-105 shadow-2xl shadow-brand-red/20"
            >
              Start A Project <ChevronRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

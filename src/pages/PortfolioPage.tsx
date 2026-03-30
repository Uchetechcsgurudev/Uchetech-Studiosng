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
  USER_INFO,
  LENTIMORGAN_GALLERY,
  MELISSTOREZ_GALLERY,
  EARTHIC_ENERGY_GALLERY,
  WEB_DEVELOPMENT_CLIENTS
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
  Globe
} from 'lucide-react';
import { SEO } from '../components/SEO';

import { useAnalytics } from '../hooks/useAnalytics';

interface ProjectCardProps {
  project: any;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { trackEvent } = useAnalytics();
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative bg-[#0a0a0a] rounded-[40px] md:rounded-[60px] overflow-hidden border border-white/5 hover:border-brand-red/30 transition-all duration-700"
    >
      <div className="aspect-[4/5] overflow-hidden relative">
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        
        {/* Subtle Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
        
        <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end transform md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-700">
          <div className="flex flex-wrap gap-2 mb-4 md:mb-6 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {project.tags.map((tag: string) => (
              <span key={tag} className="text-[8px] uppercase tracking-[0.3em] font-black text-white bg-white/10 backdrop-blur-md px-3 md:px-4 py-1 md:py-1.5 rounded-full border border-white/10">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-3 md:mb-4 leading-none group-hover:text-brand-red transition-colors">{project.title}</h3>
          <p className="text-gray-400 text-[10px] md:text-sm line-clamp-2 mb-6 md:mb-8 font-medium leading-relaxed md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-200">
            {project.description}
          </p>
          <button 
            onClick={() => trackEvent('Portfolio', 'Click', `Case Study: ${project.title}`)}
            className="w-full bg-white text-brand-dark py-4 md:py-5 rounded-[20px] md:rounded-[30px] font-black uppercase tracking-[0.2em] text-[8px] md:text-[10px] flex items-center justify-center gap-3 hover:bg-brand-red hover:text-white transition-all active:scale-95 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-300"
          >
            Case Study
            <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState(PORTFOLIO_CATEGORIES[0].id);
  const navigate = useNavigate();
  const { trackEvent } = useAnalytics();

  const filteredProjects = PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen pt-20">
      <SEO 
        title={`Portfolio | ${USER_INFO.name}`}
        description={`Professional ${USER_INFO.title} portfolio showcasing brand identity, logo design, and more.`}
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
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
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
                    <div className="text-3xl md:text-5xl font-black text-brand-red mb-1 md:mb-2">150+</div>
                    <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Projects Delivered</div>
                  </div>
                  <div>
                    <div className="text-3xl md:text-5xl font-black text-brand-red mb-1 md:mb-2">5+</div>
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
                <div className="text-3xl md:text-4xl font-black leading-none mb-2">98%</div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Client Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About & Skills Bento Grid */}
      <section className="py-20 md:py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Bio Card */}
            <div className="md:col-span-2 lg:col-span-2 bg-white/5 border border-white/10 rounded-[40px] md:rounded-[50px] p-8 md:p-16 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">The Strategy</h3>
                <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-medium">
                  {BIO}
                </p>
              </div>
              <div className="flex gap-4 md:gap-6 mt-12 md:mt-16">
                <a href={`mailto:${CONTACT_INFO.email}`} className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all group">
                  <Mail size={24} className="group-hover:scale-110 transition-transform md:size-28" />
                </a>
                <a href={`https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, '')}`} className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all group">
                  <Phone size={24} className="group-hover:scale-110 transition-transform md:size-28" />
                </a>
                <a href={`https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`} className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all group">
                  <Instagram size={24} className="group-hover:scale-110 transition-transform md:size-28" />
                </a>
              </div>
            </div>

            {/* Tech Stack Card */}
            <div className="bg-brand-red p-8 md:p-16 rounded-[40px] md:rounded-[50px] flex flex-col justify-between text-white relative overflow-hidden group">
              <Code size={48} className="mb-8 md:mb-12 opacity-20 group-hover:opacity-40 transition-opacity md:size-64" />
              <div>
                <h4 className="text-3xl md:text-4xl font-black uppercase leading-none mb-6 md:mb-8">Tech <br />Stack</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {SKILLS.map(skill => (
                    <span key={skill} className="text-[8px] md:text-[10px] font-black uppercase tracking-widest bg-white/20 px-3 md:px-4 py-1.5 md:py-2 rounded-full backdrop-blur-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tools Card */}
            <div className="bg-white/5 border border-white/10 p-8 md:p-16 rounded-[40px] md:rounded-[50px] flex flex-col justify-between">
              <h4 className="text-xl md:text-2xl font-bold mb-6 md:mb-8">Tools of Trade</h4>
              <div className="space-y-4 md:space-y-6">
                {TOOLS.map((tool, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-500">
                      <span>{tool.name}</span>
                      <span className="text-brand-red">{tool.proficiency}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden md:h-1.5">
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

      {/* Client Gallery Sections - Modern Grid */}
      {[
        { title: "Lentimorgan Travels", gallery: LENTIMORGAN_GALLERY, color: "brand-red" },
        { title: "Melisstorez", gallery: MELISSTOREZ_GALLERY, color: "brand-red" },
        { title: "Earthic Energy Ltd", gallery: EARTHIC_ENERGY_GALLERY, color: "brand-red" }
      ].map((section, idx) => (
        <section key={idx} className="py-32 border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
              <div className="max-w-2xl">
                <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">Brand Identity Case Study</div>
                <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
                  {section.title}
                </h2>
              </div>
              <div className="w-32 h-[1px] bg-white/10 hidden md:block" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {section.gallery.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-[60px] overflow-hidden border border-white/10 bg-white/5 group relative"
                >
                  <img 
                    src={item.imageUrl} 
                    alt={item.alt}
                    className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Web Development Section - Clean List */}
      <section className="py-32 bg-white text-brand-dark">
        <div className="container mx-auto px-6">
          <div className="mb-24">
            <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">Engineering Excellence</div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              Web <br />
              <span className="text-brand-red">Development.</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {WEB_DEVELOPMENT_CLIENTS.map((client) => (
              <motion.div 
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group border-b border-gray-100 pb-16 last:border-0"
              >
                <div className="flex flex-col md:flex-row items-start gap-12">
                  <div className="w-24 h-24 bg-gray-50 rounded-[30px] p-6 flex items-center justify-center overflow-hidden shrink-0 group-hover:bg-brand-red/5 transition-colors">
                    <img 
                      src={client.logoUrl} 
                      alt={client.title}
                      className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">{client.title}</h3>
                    <p className="text-gray-500 mb-8 leading-relaxed text-lg font-medium">
                      {client.description}
                    </p>
                    <a 
                      href={client.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('Portfolio', 'External Click', `Explore Project: ${client.title}`)}
                      className="inline-flex items-center gap-4 text-brand-dark font-black uppercase tracking-[0.2em] text-[10px] group-hover:text-brand-red transition-colors"
                    >
                      Explore Project <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Categories Section - Dynamic Grid */}
      <section className="py-20 md:py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8 md:gap-12">
            <div className="max-w-xl">
              <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">The Archive</div>
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6 md:mb-8">Selected <br />Works.</h2>
              <p className="text-lg md:text-xl text-gray-500 leading-relaxed font-medium">
                Explore my projects categorized by service type. Each piece is crafted with precision and purpose.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:gap-3 justify-start md:justify-end">
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 md:px-8 py-2.5 md:py-3 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat.id 
                      ? 'bg-brand-red text-white shadow-2xl shadow-brand-red/20' 
                      : 'bg-white/5 text-gray-500 hover:bg-white/10'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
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
              className="inline-flex items-center gap-4 md:gap-6 bg-white text-brand-dark px-10 md:px-16 py-6 md:py-8 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.3em] hover:bg-brand-red hover:text-white transition-all hover:scale-105 shadow-2xl"
            >
              Start A Project <ChevronRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

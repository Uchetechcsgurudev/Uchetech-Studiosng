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
  ArrowLeft
} from 'lucide-react';
import { SEO } from '../components/SEO';

interface ProjectCardProps {
  project: any;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -10 }}
      className="group relative bg-[#1a1a1a] rounded-3xl overflow-hidden border border-white/5"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        {!isLoaded && (
          <div className="absolute inset-0 animate-shimmer z-10" />
        )}
        <img 
          src={project.imageUrl} 
          alt={project.title}
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-[10px] uppercase tracking-widest font-black text-brand-red bg-brand-red/10 px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-2">
          {project.description}
        </p>
      </div>
      <div className="absolute inset-0 bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-4">
        <button className="bg-white text-brand-red px-6 py-3 rounded-full font-bold shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 flex items-center gap-2 hover:scale-105 active:scale-95">
          <span>View Case Study</span>
          <ExternalLink size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState(PORTFOLIO_CATEGORIES[0].id);
  const navigate = useNavigate();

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

      {/* Header Section */}
      <section className="py-20 border-b border-white/10">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block relative"
          >
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter">
              Portfolio
            </h1>
            <span className="absolute -top-2 -right-12 text-2xl font-light text-brand-red rotate-12">
              2025
            </span>
            <div className="w-24 h-1 bg-brand-red mx-auto mt-4 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
          <span className="text-[20vw] font-black tracking-[0.2em]">PORTFOLIO</span>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Photo Container */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group lg:w-1/2"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-white/10 aspect-[4/5] bg-gradient-to-b from-brand-red/20 to-transparent">
                <img 
                  src={USER_INFO.imageUrl} 
                  alt={USER_INFO.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-brand-red/30 rounded-3xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
            </motion.div>

            {/* Info Container */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h2 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
                {USER_INFO.name.split(' ').map((part, i) => (
                  <React.Fragment key={i}>
                    {part}{i === 1 ? <br /> : ' '}
                  </React.Fragment>
                ))}
              </h2>
              <div className="relative inline-block mb-12">
                <div className="bg-brand-red px-8 py-3 rounded-lg transform -skew-x-12 shadow-[0_10px_30px_rgba(239,68,68,0.3)]">
                  <span className="text-2xl md:text-3xl font-bold italic block transform skew-x-12">
                    {USER_INFO.title}
                  </span>
                </div>
                {/* Brush stroke underline */}
                <div className="absolute -bottom-6 left-0 w-full">
                  <svg className="w-full h-6 text-brand-red opacity-80" viewBox="0 0 200 20" preserveAspectRatio="none">
                    <path d="M0,10 Q50,0 100,10 T200,10" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12 mt-20">
                {/* About Me */}
                <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                  <h3 className="text-3xl font-bold mb-8 flex items-center gap-2 text-brand-red">
                    About Me:
                  </h3>
                  <div className="space-y-6 text-gray-300 leading-relaxed text-lg font-light">
                    {BIO.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Skills & Tools */}
                <div className="space-y-8">
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                    <h3 className="text-3xl font-bold mb-8 text-brand-red">
                      Skills
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {SKILLS.map((skill, i) => (
                        <div key={i} className="flex items-center gap-3 text-gray-300">
                          <div className="w-2 h-2 rounded-full bg-brand-red shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                          <span className="font-medium">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                    <h3 className="text-3xl font-bold mb-8 text-brand-red">
                      Tools
                    </h3>
                    <div className="space-y-8">
                      {TOOLS.map((tool, i) => (
                        <div key={i}>
                          <div className="flex justify-between mb-3 text-sm font-black uppercase tracking-widest">
                            <span>{tool.name}</span>
                            <span className="text-brand-red">{tool.proficiency}%</span>
                          </div>
                          <div className="h-3 bg-white/10 rounded-full overflow-hidden p-0.5">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: `${tool.proficiency}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.1 }}
                              className="h-full bg-brand-red rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-16 p-8 bg-white/5 rounded-2xl border border-white/10 grid md:grid-cols-3 gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-red/20 flex items-center justify-center text-brand-red">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Email</p>
                    <p className="text-sm font-medium">{CONTACT_INFO.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-red/20 flex items-center justify-center text-brand-red">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Phone</p>
                    <p className="text-sm font-medium">{CONTACT_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-red/20 flex items-center justify-center text-brand-red">
                    <Instagram size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Instagram</p>
                    <p className="text-sm font-medium">{CONTACT_INFO.instagram}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lentimorgan Gallery Section */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-4">Brand Identity Design for Lentimorgan Travels</h2>
            <div className="w-24 h-1 bg-brand-red rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LENTIMORGAN_GALLERY.map((item) => (
              <div key={item.id} className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
                <img 
                  src={item.imageUrl} 
                  alt={item.alt}
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Melisstorez Gallery Section */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-4">Brand Identity Design for melisstorez</h2>
            <div className="w-24 h-1 bg-brand-red rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MELISSTOREZ_GALLERY.map((item) => (
              <div key={item.id} className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
                <img 
                  src={item.imageUrl} 
                  alt={item.alt}
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Earthic Energy Gallery Section */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-4">Social Media Content Design for Earthic Energy Ltd</h2>
            <div className="w-24 h-1 bg-brand-red rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EARTHIC_ENERGY_GALLERY.map((item) => (
              <div key={item.id} className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
                <img 
                  src={item.imageUrl} 
                  alt={item.alt}
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Web Development Section */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-4">Web Development Projects</h2>
            <div className="w-24 h-1 bg-brand-red rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {WEB_DEVELOPMENT_CLIENTS.map((client) => (
              <motion.div 
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 rounded-[40px] p-10 border border-white/10 hover:border-brand-red/30 transition-all group"
              >
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="w-32 h-32 bg-white rounded-3xl p-4 flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-500">
                    <img 
                      src={client.logoUrl} 
                      alt={client.title}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-3">{client.title}</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {client.description}
                    </p>
                    <a 
                      href={client.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-brand-red font-black uppercase tracking-widest text-sm hover:gap-4 transition-all"
                    >
                      Visit Website <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Categories Section */}
      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase mb-4">My Work</h2>
              <p className="text-gray-400 max-w-md">
                Explore my projects categorized by service type. Each piece is crafted with precision and purpose.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 justify-end">
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat.id 
                      ? 'bg-brand-red text-white' 
                      : 'bg-white/10 text-gray-400 hover:bg-white/20'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
              <p className="text-gray-500">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-black uppercase mb-8">
            Let's create something<br />
            <span className="text-brand-red">Legendary</span> together.
          </h2>
          <Link 
            to="/contact"
            className="inline-flex items-center gap-4 bg-brand-red text-white px-12 py-6 rounded-full text-xl font-black hover:scale-105 transition-transform shadow-2xl shadow-brand-red/20"
          >
            Start A Project <ChevronRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

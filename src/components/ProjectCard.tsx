import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAnalytics } from '../hooks/useAnalytics';

interface ProjectCardProps {
  project: any;
  lightMode?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, lightMode = false }) => {
  const { trackEvent } = useAnalytics();
  
  const textColor = lightMode ? 'text-brand-dark' : 'text-white';
  const mutedColor = lightMode ? 'text-gray-500' : 'text-gray-400';
  const borderColor = lightMode ? 'border-gray-100' : 'border-white/10';
  const bgColor = lightMode ? 'bg-gray-50' : 'bg-white/5';
  const hoverBgColor = lightMode ? 'hover:bg-gray-100' : 'hover:bg-white/10';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col h-full"
    >
      {/* Image Container */}
      <div className={`aspect-[4/3] h-64 sm:h-72 rounded-[32px] bg-brand-light overflow-hidden relative mb-6 ${bgColor} border ${borderColor} group-hover:border-brand-red/30 transition-all duration-500`}>
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
          referrerPolicy="no-referrer"
          loading="lazy" onError={(e) => { e.currentTarget.src = '/images/logo/logo-black-optimized.png'; }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-red">
            {project.category.replace('-', ' ')}
          </span>
          <div className="flex gap-2">
            {project.tools?.slice(0, 2).map((tool: string) => (
              <span key={tool} className={`text-[8px] font-bold uppercase tracking-widest ${bgColor} border ${borderColor} px-2 py-1 rounded-md ${mutedColor}`}>
                {tool}
              </span>
            ))}
          </div>
        </div>

        <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-tighter mb-3 group-hover:text-brand-red transition-colors ${textColor}`}>
          {project.title}
        </h3>
        
        <p className={`${mutedColor} text-sm mb-4 font-medium leading-relaxed line-clamp-3`}>
          {project.description}
        </p>

        <div className="mb-6">
          <span className={`inline-block text-xs ${lightMode ? 'text-gray-500' : 'text-gray-400'} font-medium`}>
            Lead Engineer: <strong className={textColor}>Ikechukwu Uche Jemimah</strong>
          </span>
        </div>

        {project.website && (
          project.website.startsWith('/') ? (
            <Link
              to={project.website}
              onClick={() => trackEvent('click_launch_demo', { project_title: project.title })}
              className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl ${
                lightMode 
                  ? 'bg-brand-dark text-white hover:bg-brand-red' 
                  : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
              } transition-all mb-6 w-fit shadow-md`}
            >
              <Sparkles size={13} />
              <span>Launch Interactive Demo</span>
              <ArrowRight size={13} />
            </Link>
          ) : (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_visit_site', { project_title: project.title })}
              className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest ${
                lightMode ? 'text-brand-dark hover:text-brand-red' : 'text-white hover:text-brand-red'
              } transition-colors mb-6 border-b border-current pb-0.5 w-fit`}
            >
              Visit Live Site <ExternalLink size={12} className="animate-pulse" />
            </a>
          )
        )}

        {/* Challenge & Solution Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto">
          <div className={`${bgColor} border ${borderColor} rounded-2xl p-5 ${hoverBgColor} transition-colors`}>
            <div className="text-[8px] font-black uppercase tracking-[0.3em] text-brand-red mb-2">Challenge</div>
            <p className={`text-[11px] ${mutedColor} leading-relaxed font-medium line-clamp-3`}>
              {project.challenge || "Engineering a solution that balances aesthetic excellence with functional performance."}
            </p>
          </div>
          <div className={`${bgColor} border ${borderColor} rounded-2xl p-5 ${hoverBgColor} transition-colors`}>
            <div className="text-[8px] font-black uppercase tracking-[0.3em] text-brand-red mb-2">Solution</div>
            <p className={`text-[11px] ${mutedColor} leading-relaxed font-medium line-clamp-3`}>
              {project.solution || "Developed a robust digital system centered on user experience and brand integrity."}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

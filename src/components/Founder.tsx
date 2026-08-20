import React from 'react';
import { motion } from 'motion/react';
import { Github, ArrowRight, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Founder = () => {
  return (
    <section id="founder" className="py-24 bg-brand-light">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[40px] p-8 md:p-16 shadow-xl border border-gray-100 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center max-w-7xl mx-auto"
        >
          <div className="w-full lg:w-2/5 shrink-0">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group">
              <img 
                src="https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg" 
                alt="Ikechukwu Uche Jemimah" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>
          
          <div className="flex-1 w-full text-brand-dark">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-8">
              Meet the Founder
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-sans mb-10">
              <p>
                <strong className="text-brand-dark">Ikechukwu Uche Jemimah</strong> is the founder and lead software developer at Uchetech Studiosng, a digital design and engineering agency dedicated to building premium SaaS platforms and digital ecosystems for high-growth SMEs.
              </p>
              <p>
                Bridging the gap between technical software engineering and high-end visual design, Ikechukwu Uche Jemimah specializes in startup-quality UI/UX production, favoring clean, card-based layouts, strategic spacing, and modern typography.
              </p>
              <p>
                Beyond visual design, Ikechukwu is a systems architect focused on creating efficiency and privacy. Their technical expertise spans cross-platform application development—utilizing frameworks like Electron and Tauri to build secure, local-network solutions—and custom business automation, including intelligent email-to-WhatsApp lead tracking systems.
              </p>
              <p>
                Whether designing modern product showcases or engineering advanced digital integrations, Ikechukwu Uche Jemimah drives Uchetech Studiosng's mission: transforming complex technical requirements into elegant, high-performance digital experiences.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/about/ikechukwu-uche-jemimah" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-dark text-white rounded-full font-bold hover:bg-brand-red transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <UserCheck size={20} /> Full Biography
              </Link>
              <a 
                href="https://github.com/uchetechstudios" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-brand-dark border border-gray-200 rounded-full font-bold hover:bg-gray-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
              >
                <Github size={20} /> GitHub
              </a>
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-brand-dark border border-gray-200 rounded-full font-bold hover:bg-gray-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
              >
                Contact <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

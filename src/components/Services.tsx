import React from 'react';
import { motion } from 'motion/react';
import { Pen, Code, ChartLine, Zap, Shield, Globe } from 'lucide-react';
import { SERVICES } from '../constants';

const IconMap: Record<string, any> = {
  Pen,
  Code,
  ChartLine
};

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-3xl">
            <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">
              Our Core Expertise
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-tight">
              Professional <span className="text-brand-red italic font-serif lowercase">Brand Identity</span> & Web Development solutions.
            </h2>
          </div>
          <p className="text-gray-500 text-sm md:text-base max-w-md font-medium leading-relaxed mb-2">
            We combine high-level design with precision engineering to build digital ecosystems that command attention and drive growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {SERVICES.map((service, index) => {
            const Icon = IconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-10 rounded-[32px] bg-gray-50 hover:bg-brand-dark transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-brand-red mb-8 shadow-sm group-hover:bg-brand-red group-hover:text-white transition-colors duration-500">
                  <Icon size={28} />
                </div>
                
                <h3 className="text-2xl font-black uppercase tracking-tight mb-4 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-500 group-hover:text-gray-400 transition-colors text-sm leading-relaxed mb-8">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-gray-500 transition-colors">
                      <div className="w-1 h-1 rounded-full bg-brand-red" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Strategic Digital Stack */}
        <div className="bg-brand-dark rounded-[48px] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                The Strategic <br />
                <span className="text-brand-red">Digital Stack.</span>
              </h3>
              <p className="text-gray-400 text-lg mb-10">
                We don't just build websites; we engineer high-performance engines for your business growth.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Zap, title: 'Speed', desc: 'Sub-second load times' },
                  { icon: Shield, title: 'Security', desc: 'Enterprise-grade protection' },
                  { icon: Globe, title: 'SEO', desc: 'Search engine dominance' },
                  { icon: ChartLine, title: 'ROI', desc: 'Conversion focused' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-red shrink-0">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{item.title}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-[32px] overflow-hidden border border-white/10 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800" 
                  alt="Engineering"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-red/10 group-hover:bg-transparent transition-colors" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-brand-red p-8 rounded-3xl shadow-2xl rotate-3">
                <div className="text-4xl font-black text-brand-dark leading-none mb-1">50+</div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-dark/60">Paid Projects Since 2022</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

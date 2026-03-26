import React from 'react';
import { motion } from 'motion/react';
import { Search, Lightbulb, Code, Rocket, BarChart3 } from 'lucide-react';

const STEPS = [
  {
    id: '01',
    title: 'Discovery & Strategy',
    description: 'We dive deep into your business goals, target audience, and market landscape to build a bulletproof roadmap.',
    icon: Search,
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    id: '02',
    title: 'Visual Identity',
    description: 'Our creatives craft a unique brand system that communicates your value and builds instant trust.',
    icon: Lightbulb,
    color: 'text-brand-gold',
    bg: 'bg-brand-gold/10'
  },
  {
    id: '03',
    title: 'Digital Engineering',
    description: 'We build high-performance, scalable websites and applications using cutting-edge technology.',
    icon: Code,
    color: 'text-brand-red',
    bg: 'bg-brand-red/10'
  },
  {
    id: '04',
    title: 'Launch & Scale',
    description: 'We deploy your assets and implement growth strategies to ensure you start generating revenue immediately.',
    icon: Rocket,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50'
  },
  {
    id: '05',
    title: 'Optimization',
    description: 'Continuous monitoring and data-driven updates to ensure your digital ecosystem evolves with your business.',
    icon: BarChart3,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50'
  }
];

export const Process = () => {
  return (
    <section className="py-24 bg-brand-dark text-white overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-blue rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-gold rounded-full blur-[150px] -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-widest text-sm mb-4">
            <Rocket size={16} /> Our Workflow
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-6">
            The <span className="text-brand-blue">Uchetech</span> Blueprint
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A systematic approach to engineering your digital success.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              {/* Connector Line (Desktop) */}
              {index < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[2px] bg-white/10 -z-10">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 1 }}
                    className="h-full bg-brand-blue"
                  />
                </div>
              )}

              <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 h-full hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
                <div className="flex justify-between items-start mb-8">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${step.bg} ${step.color} group-hover:scale-110 transition-transform duration-500 shadow-xl`}>
                    <step.icon size={32} />
                  </div>
                  <span className="text-4xl font-black opacity-10 group-hover:opacity-30 transition-opacity">
                    {step.id}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

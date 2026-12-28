import React from 'react';
import { motion } from 'motion/react';
import { Search, Lightbulb, Code, Rocket, BarChart3 } from 'lucide-react';

const STEPS = [
  {
    id: '01',
    title: 'Discovery',
    description: 'Deep dive into your brand, goals, and target audience to find the unique angle.',
  },
  {
    id: '02',
    title: 'Strategy',
    description: 'Mapping out the technical and creative roadmap for maximum impact and ROI.',
  },
  {
    id: '03',
    title: 'Execution',
    description: 'Bringing the vision to life through precision design and high-level engineering.',
  },
  {
    id: '04',
    title: 'Refinement',
    description: 'Rigorous testing and polishing to ensure every detail meets our premium standard.',
  },
  {
    id: '05',
    title: 'Launch',
    description: 'Deploying your solution to the world and monitoring for continued growth.',
  }
];

export const Process = () => {
  return (
    <section className="py-16 bg-white overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">
            The Strategic Workflow
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark">
            How <span className="text-brand-red">Uchetech Studios</span> builds excellence.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-[1px] bg-gray-100 -z-0" />

          {STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative z-10 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-brand-dark text-brand-red flex items-center justify-center text-xl font-black mx-auto mb-8 shadow-2xl shadow-brand-red/20 border-4 border-white">
                {step.id}
              </div>
              
              <h3 className="text-lg font-black uppercase tracking-tight mb-4 text-brand-dark">{step.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed font-medium px-4">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

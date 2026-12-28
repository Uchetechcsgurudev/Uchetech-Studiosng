import React from 'react';
import { motion } from 'motion/react';
import { Pen, Code, ChartLine, GraduationCap } from 'lucide-react';

export const Ecosystem = () => {
  const items = [
    {
      icon: Pen,
      title: 'Visual Identity',
      description: 'Logos, Brand Guidelines, and Marketing Materials. We craft the "soul" of your business.'
    },
    {
      icon: Code,
      title: 'Front-end Development',
      description: 'Fast, secure, and responsive websites. We build the "body" of your digital presence.'
    },
    {
      icon: ChartLine,
      title: 'Growth Strategy',
      description: 'Business Consulting & AI Training. We provide the "brain" for revenue generation.'
    },
    {
      icon: GraduationCap,
      title: 'Passion Educational Resources', href: '/cbt-for-schools',
      description: 'CBT practice platform helping Nigerian SS1–SS3 students prepare for WASSCE/NECO across 29 subjects.'
    }
  ];

  return (
    <section className="py-24 bg-brand-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-brand-dark">The Uchetech Studiosng Ecosystem</h2>
          <p className="text-xl text-brand-dark/60 max-w-xl mx-auto">
            Everything you need to grow, under one roof.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-10 border border-black/5 bg-white rounded-3xl hover:border-brand-blue hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-brand-blue/5 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                <item.icon size={28} />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-brand-dark">{item.title}</h4>
              <p className="text-brand-dark/60 leading-relaxed">{item.description}</p>
            {'href' in item && item.href && (<a href={item.href} className="mt-5 inline-block font-black uppercase tracking-widest text-xs text-green-700 underline">Free demo for schools</a>)}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

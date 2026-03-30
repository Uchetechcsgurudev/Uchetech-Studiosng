import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Target, Users, Award, TrendingUp, Globe, Heart } from 'lucide-react';

const VALUES = [
  {
    icon: Shield,
    title: 'Precision Engineering',
    description: 'We don\'t just build; we engineer. Every pixel and line of code is optimized for performance and scalability.',
    color: 'text-brand-blue',
    bg: 'bg-brand-blue/10'
  },
  {
    icon: Zap,
    title: 'Innovation First',
    description: 'We stay ahead of the curve, integrating AI and cutting-edge tech to give our clients a competitive edge.',
    color: 'text-brand-gold',
    bg: 'bg-brand-gold/10'
  },
  {
    icon: Target,
    title: 'Growth Obsessed',
    description: 'Our success is measured by your growth. We build digital assets that generate real revenue and impact.',
    color: 'text-brand-red',
    bg: 'bg-brand-red/10'
  },
  {
    icon: Heart,
    title: 'Client Centric',
    description: 'We treat your business like our own, providing personalized strategies and 24/7 support.',
    color: 'text-brand-red',
    bg: 'bg-brand-red/10'
  }
];

const MILESTONES = [
  { year: '2021', title: 'The Genesis', description: 'Uchetech Studiosng was founded with a mission to bridge the digital gap for SMEs.' },
  { year: '2022', title: 'Scaling Up', description: 'Expanded our team and successfully delivered over 50 projects across Nigeria.' },
  { year: '2023', title: 'AI Integration', description: 'Pioneered AI-driven growth strategies for fashion and educational brands.' },
  { year: '2024', title: 'Global Reach', description: 'Started working with international clients and established the Uchetech Academy.' },
  { year: '2026', title: 'The Future', description: 'Leading the digital engineering revolution for African SMEs with the 2026 Growth Blueprint.' }
];

export const CoreValues = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black uppercase mb-6">Our Core <span className="text-brand-blue">Values</span></h2>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">The principles that drive every project we undertake.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {VALUES.map((value, index) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-8 rounded-[40px] bg-gray-50 border border-gray-100 hover:shadow-xl transition-all group"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${value.bg} ${value.color} group-hover:scale-110 transition-transform`}>
              <value.icon size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
            <p className="text-gray-500 leading-relaxed">{value.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const Journey = () => (
  <section className="py-24 bg-brand-dark text-white overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black uppercase mb-6">Our <span className="text-brand-blue">Journey</span></h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">From a small studio to a digital engineering powerhouse.</p>
      </div>
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 hidden lg:block -translate-y-1/2" />
        
        <div className="grid lg:grid-cols-5 gap-12 relative z-10">
          {MILESTONES.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-brand-dark shadow-[0_0_20px_rgba(0,112,243,0.3)] relative">
                <span className="font-black text-sm">{milestone.year}</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-brand-gold">{milestone.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{milestone.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const WhyChooseUs = () => (
  <section className="py-24 bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 leading-tight">
            Why Ambitious Brands <br />
            <span className="text-brand-blue">Choose Us.</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            We don't just provide services; we build partnerships. Our holistic approach ensures that every aspect of your digital presence is aligned with your business objectives.
          </p>
          
          <div className="space-y-6">
            {[
              { icon: Award, title: 'Industry Expertise', text: 'Deep understanding of Wedding, Fashion, and Educational sectors.' },
              { icon: TrendingUp, title: 'Proven ROI', text: 'Our strategies have generated millions in revenue for our clients.' },
              { icon: Globe, title: 'Global Standards', text: 'We bring international quality and innovation to the local market.' }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-blue shadow-lg shrink-0">
                  <item.icon size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                  <p className="text-gray-500">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          <div className="space-y-4 md:space-y-6">
            <div className="bg-brand-dark text-white p-6 md:p-8 rounded-[40px] aspect-square flex flex-col justify-end">
              <Users size={32} className="mb-4 md:mb-6 text-brand-blue" />
              <h4 className="text-xl md:text-2xl font-bold">Community Driven</h4>
            </div>
            <div className="bg-brand-blue p-6 md:p-8 rounded-[40px] aspect-[4/5] flex flex-col justify-end text-white">
              <h4 className="text-2xl md:text-3xl font-black uppercase leading-none mb-3 md:mb-4">98% Retention</h4>
              <p className="opacity-80 text-xs md:text-sm">Our clients stay with us because we deliver consistent results.</p>
            </div>
          </div>
          <div className="space-y-4 md:space-y-6 sm:pt-12">
            <div className="bg-brand-gold p-6 md:p-8 rounded-[40px] aspect-[4/5] flex flex-col justify-end text-brand-dark">
              <h4 className="text-2xl md:text-3xl font-black uppercase leading-none mb-3 md:mb-4">150+ Brands</h4>
              <p className="opacity-80 text-xs md:text-sm">From startups to established enterprises across Africa.</p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-[40px] aspect-square flex flex-col justify-end border border-gray-100 shadow-xl">
              <TrendingUp size={32} className="mb-4 md:mb-6 text-brand-red" />
              <h4 className="text-xl md:text-2xl font-bold text-brand-dark">Scalable Solutions</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

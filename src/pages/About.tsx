import React from 'react';
import { motion } from 'motion/react';
import { Founder } from '../components/Founder';
import { Ecosystem } from '../components/Ecosystem';
import { SEO } from '../components/SEO';

export const About = () => {
  return (
    <div className="pt-32">
      <SEO 
        title="About Us"
        description="Learn about Uchetech Studiosng's mission to empower SMEs across Africa with high-performance digital assets and AI-driven strategies."
        keywords="about Uchetech Studiosng, digital agency mission, Africa SMEs growth, digital engineering"
      />
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif mb-8"
          >
            Engineering <span className="text-brand-blue">Growth</span> Since Day One.
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Uchetech Studiosng was founded on a simple principle: that digital presence should be more than just "pretty." It should be robust, scalable, and engineered for measurable business results.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To empower SMEs across Africa with high-performance digital assets and AI-driven strategies that level the playing field against global competitors.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe in the power of engineering combined with creativity. Every line of code we write and every brand we design is built to withstand the pressures of a scaling business.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-brand-blue/5 p-8 rounded-3xl border border-brand-blue/10">
                <div className="text-4xl font-black text-brand-blue mb-2">150+</div>
                <div className="text-sm font-bold uppercase tracking-widest text-gray-500">Projects Delivered</div>
              </div>
              <div className="bg-brand-gold/5 p-8 rounded-3xl border border-brand-gold/10">
                <div className="text-4xl font-black text-brand-gold mb-2">98%</div>
                <div className="text-sm font-bold uppercase tracking-widest text-gray-500">Client Satisfaction</div>
              </div>
              <div className="bg-brand-red/5 p-8 rounded-3xl border border-brand-red/10">
                <div className="text-4xl font-black text-brand-red mb-2">10M+</div>
                <div className="text-sm font-bold uppercase tracking-widest text-gray-500">Revenue Generated</div>
              </div>
              <div className="bg-brand-dark/5 p-8 rounded-3xl border border-brand-dark/10">
                <div className="text-4xl font-black text-brand-dark mb-2">24/7</div>
                <div className="text-sm font-bold uppercase tracking-widest text-gray-500">Support & Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Founder />
      <Ecosystem />
    </div>
  );
};

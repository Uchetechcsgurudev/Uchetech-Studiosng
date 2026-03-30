import React from 'react';
import { motion } from 'motion/react';
import { Founder } from '../components/Founder';
import { Ecosystem } from '../components/Ecosystem';
import { CoreValues, Journey, WhyChooseUs } from '../components/AboutSections';
import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight, Rocket } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-32">
      <SEO 
        title="About Us"
        description="Learn about Uchetech Studiosng's mission to empower SMEs across Africa with high-performance digital assets and AI-driven strategies."
        keywords="about Uchetech Studiosng, digital agency mission, Africa SMEs growth, digital engineering"
      />
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-blue rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-widest text-sm mb-6">
              <Rocket size={16} /> Our Story
            </div>
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-none">
              Engineering <span className="text-brand-blue">Growth</span> <br />
              Since Day One.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Uchetech Studiosng was founded on a simple principle: that digital presence should be more than just "pretty." It should be robust, scalable, and engineered for measurable business results.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase mb-8">Our <span className="text-brand-blue">Mission</span></h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                To empower SMEs across Africa with high-performance digital assets and AI-driven strategies that level the playing field against global competitors.
              </p>
              <p className="text-xl text-gray-600 leading-relaxed mb-12">
                We believe in the power of engineering combined with creativity. Every line of code we write and every brand we design is built to withstand the pressures of a scaling business.
              </p>
              
              <div className="flex flex-wrap gap-6">
                <Link 
                  to="/contact" 
                  className="bg-brand-dark text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm hover:bg-brand-blue transition-all shadow-xl hover:shadow-brand-blue/30 flex items-center gap-3 group"
                >
                  Work With Us
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link 
                  to="/portfolio" 
                  className="border-2 border-gray-100 text-brand-dark px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm hover:bg-gray-50 transition-all"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-blue-500/10 p-6 md:p-10 rounded-[40px] border border-blue-500/20 shadow-xl"
              >
                <div className="text-3xl md:text-5xl font-black text-blue-600 mb-2">150+</div>
                <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-blue-900/40">Projects Delivered</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-amber-500/10 p-6 md:p-10 rounded-[40px] border border-amber-500/20 shadow-xl sm:mt-12"
              >
                <div className="text-3xl md:text-5xl font-black text-amber-600 mb-2">98%</div>
                <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-amber-900/40">Client Satisfaction</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-rose-500/10 p-6 md:p-10 rounded-[40px] border border-rose-500/20 shadow-xl"
              >
                <div className="text-3xl md:text-5xl font-black text-rose-600 mb-2">10M+</div>
                <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-rose-900/40">Revenue Generated</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-emerald-500/10 p-6 md:p-10 rounded-[40px] border border-emerald-500/20 shadow-xl sm:mt-12"
              >
                <div className="text-3xl md:text-5xl font-black text-emerald-600 mb-2">24/7</div>
                <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-emerald-900/40">Support & Monitoring</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CoreValues />
      <Founder />
      <Journey />
      <WhyChooseUs />
      <Ecosystem />

      {/* Final CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto bg-brand-dark text-white rounded-[60px] p-12 md:p-24 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-[100px] -z-10" />
            
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 leading-none">
              Ready to <span className="text-brand-blue">Engineer</span> <br />
              Your Success?
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Join the ranks of ambitious brands that are scaling with Uchetech Studiosng. Let's build something extraordinary together.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-4 bg-white text-brand-dark px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-brand-blue hover:text-white transition-all shadow-2xl hover:shadow-brand-blue/30 group"
            >
              Start Your Project
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Pen, Code, ChartLine } from 'lucide-react';
import { SERVICES, TESTIMONIALS as STATIC_TESTIMONIALS } from '../constants';

const IconMap: Record<string, any> = {
  Pen,
  Code,
  ChartLine
};

export const Services = () => {
  const [testimonials, setTestimonials] = useState(STATIC_TESTIMONIALS);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch('/api/testimonials');
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            setTestimonials(data);
          }
        }
      } catch (err) {
        console.warn('Error fetching testimonials in Services, using static data:', err);
      }
    };
    fetchTestimonials();
  }, []);

  return (
    <section id="services" className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20 md:mb-32">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-[0.2em] text-sm mb-6"
            >
              <div className="w-12 h-[1px] bg-brand-blue" />
              Our Expertise
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl lg:text-9xl font-black uppercase leading-[0.85] tracking-tighter text-brand-dark"
            >
              Engineered <br />
              <span className="text-brand-blue italic font-serif lowercase">for</span> Results.
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-gray-500 max-w-md lg:mb-4 font-medium leading-relaxed"
          >
            We combine creativity, code, and strategy to deliver measurable growth for ambitious brands worldwide.
          </motion.p>
        </div>

        {/* Services Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-32">
          {SERVICES.map((service, index) => {
            const Icon = IconMap[service.icon];
            const isLarge = index === 0;
            
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-[32px] md:rounded-[40px] bg-brand-cream border border-black/5 p-8 md:p-14 flex flex-col justify-between transition-all hover:shadow-2xl hover:-translate-y-2 ${
                  isLarge ? 'md:col-span-8 md:min-h-[600px]' : 'md:col-span-4 md:min-h-[600px]'
                }`}
              >
                <div className="relative z-10">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-2xl flex items-center justify-center text-brand-blue mb-8 md:mb-10 shadow-sm group-hover:scale-110 transition-transform duration-500">
                    <Icon size={28} className="md:size-32" />
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black uppercase mb-4 md:mb-6 tracking-tight leading-none">
                    {service.title.split(' ').map((word, i) => (
                      <span key={i} className={i === 1 ? 'text-brand-blue' : ''}>{word} </span>
                    ))}
                  </h3>
                  <p className="text-gray-600 text-base md:text-lg mb-8 md:mb-10 max-w-md leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
                    {service.features.map(feature => (
                      <li key={feature} className="flex items-center gap-3 text-brand-dark/80 font-bold text-xs md:text-sm uppercase tracking-wider">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-auto">
                  <div className="inline-block p-6 bg-white/80 backdrop-blur-sm rounded-2xl border-l-4 border-brand-blue shadow-sm">
                    <p className="font-bold text-brand-dark italic text-sm">
                      Impact: <span className="font-medium text-gray-600 not-italic">{service.result}</span>
                    </p>
                  </div>
                </div>

                {/* Background Image Overlay */}
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
                  <img 
                    src={service.imageUrl} 
                    alt=""
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonials - Editorial Layout */}
        <div className="pt-20 md:pt-32 border-t border-black/5">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 md:mb-24 gap-8">
            <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-center md:text-left">
              Voices of <br />
              <span className="text-brand-blue italic font-serif lowercase">Success.</span>
            </h3>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-brand-dark/40">
                <Check size={20} />
              </div>
              <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-brand-dark/40 max-w-[200px]">
                Trusted by 50+ Global Brands
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id || index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative p-8 md:p-12 lg:p-16 rounded-[32px] md:rounded-[48px] bg-brand-cream border border-black/5"
              >
                <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-10">
                  <img 
                    src={testimonial.avatarUrl} 
                    alt={testimonial.name}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl object-cover grayscale hover:grayscale-0 transition-all duration-500 shadow-xl"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-black uppercase text-lg md:text-xl tracking-tight">{testimonial.name}</h4>
                    <p className="text-[10px] md:text-sm font-bold text-brand-blue uppercase tracking-widest">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
                
                <div className="relative">
                  <span className="absolute -top-8 md:-top-10 -left-4 md:-left-6 text-7xl md:text-9xl font-serif text-brand-blue/10 pointer-events-none">“</span>
                  <p className="text-xl md:text-2xl lg:text-3xl font-medium text-brand-dark leading-tight relative z-10 italic font-serif">
                    {testimonial.content}
                  </p>
                </div>

                <div className="mt-10 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-brand-blue" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

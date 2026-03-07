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
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Services – Engineered for Results</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We combine creativity, code, and strategy to deliver measurable growth for ambitious Nigerian businesses.
          </p>
        </div>

        <div className="space-y-32 mb-32">
          {SERVICES.map((service, index) => {
            const Icon = IconMap[service.icon];
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row items-center gap-16 ${
                  index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1 w-full">
                  <div className="rounded-2xl overflow-hidden shadow-xl">
                    <img 
                      src={service.imageUrl} 
                      alt={service.title}
                      className="w-full h-auto hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mb-8">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-6">{service.title}</h3>
                  <p className="text-gray-600 text-lg mb-8">{service.description}</p>
                  
                  <ul className="space-y-4 mb-8">
                    {service.features.map(feature => (
                      <li key={feature} className="flex items-start gap-3 text-gray-700">
                        <Check className="text-brand-blue mt-1 shrink-0" size={20} />
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="p-6 bg-white rounded-xl border-l-4 border-brand-blue shadow-sm">
                    <p className="font-bold text-brand-dark italic">
                      Result: <span className="font-normal text-gray-600 not-italic">{service.result}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="pt-24 border-t border-gray-200">
          <h3 className="text-4xl font-serif italic text-center mb-20">Real Results from Real Clients</h3>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id || index}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl shadow-xl relative"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <img 
                    src={testimonial.avatarUrl} 
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full border-4 border-brand-blue object-cover shadow-lg"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="pt-10 text-center">
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-brand-gold text-2xl">★</span>
                    ))}
                  </div>
                  <p className="text-gray-600 italic mb-8 relative z-10">
                    "{testimonial.content}"
                  </p>
                  <h4 className="font-bold text-xl">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}, {testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

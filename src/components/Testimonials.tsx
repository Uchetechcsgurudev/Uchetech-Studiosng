import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS as STATIC_TESTIMONIALS } from '../constants';

export const Testimonials = () => {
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
        console.warn('Error fetching testimonials, using static data:', err);
      }
    };
    fetchTestimonials();
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-brand-dark text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">What Our Partners Say</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real results from businesses that trusted our engineering-first approach.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id || index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/5 backdrop-blur-sm p-10 rounded-[40px] border border-white/10 relative group hover:bg-white/10 transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 text-brand-blue/20 group-hover:text-brand-blue/40 transition-colors" size={60} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <p className="text-xl md:text-2xl leading-relaxed mb-10 italic text-gray-200">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-blue/30 shadow-lg">
                  <img 
                    src={testimonial.avatarUrl} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
                  <p className="text-brand-blue text-sm font-semibold uppercase tracking-widest">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

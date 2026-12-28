import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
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
    <section id="testimonials" className="py-16 bg-brand-dark text-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-center items-center text-center mb-10 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Trusted by businesses in <span className="text-brand-red">Nigeria & beyond.</span>
            </h2>
            <p className="text-gray-400 text-lg">
              We've helped over 50+ brands scale their digital presence through precision design and engineering.
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`}
                  alt="Client"
                  className="w-10 h-10 rounded-full border-2 border-brand-dark"
                  referrerPolicy="no-referrer"
                />
              ))}
              <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center text-[10px] font-black border-2 border-brand-dark">
                +50
              </div>
            </div>
            <div className="text-sm font-bold">Happy Clients</div>
          </div>
        </div>

        <div className="grid grid-cols-1 max-w-3xl mx-auto gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-[32px] hover:bg-white/10 transition-colors group"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-red text-brand-red" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatarUrl}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full grayscale group-hover:grayscale-0 transition-all object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-black text-sm uppercase tracking-tight">{testimonial.name}</div>
                  <div className="text-brand-red text-[10px] font-bold uppercase tracking-widest">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

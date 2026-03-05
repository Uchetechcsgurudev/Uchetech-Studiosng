import React from 'react';
import { motion } from 'motion/react';

export const Founder = () => {
  return (
    <section id="founder" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-brand-dark text-white rounded-[40px] p-12 md:p-20 flex flex-col lg:flex-row items-center gap-12"
        >
          <div className="shrink-0">
            <img 
              src="https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg" 
              alt="Engr. Ikechukwu Uche Jemimah" 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-white/20 shadow-2xl"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
            />
          </div>
          
          <div className="flex-1">
            <h3 className="text-4xl md:text-5xl font-serif italic mb-8">"We engineer success."</h3>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              I am an engineer by training and a creative by passion. At Uchetech Studiosng, we don't just 'make things pretty.' We use engineering principles to build robust digital businesses. Whether it's training your team in AI or building your next flagship website, we are partners in your growth.
            </p>
            <div>
              <p className="text-2xl font-bold text-white">Engr. Ikechukwu Uche Jemimah</p>
              <p className="text-brand-blue font-semibold">Lead Consultant, Uchetech Studiosng</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

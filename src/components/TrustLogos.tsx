import React from 'react';
import { motion } from 'motion/react';

const LOGOS = [
  { name: 'Genius Child', url: 'https://i.ibb.co/YFKZPjJH/IMG-20250716-WA0023-removebg-preview.png' },
  { name: 'MD CARE', url: 'https://i.ibb.co/C3nH78Np/MD-CARE12143.png' },
  { name: 'Fezgee Fashion', url: 'https://i.ibb.co/rGCGk8tp/480281551-1245641393739590-8295610538218086732-n.jpg' },
  { name: 'FOSEA', url: 'https://i.ibb.co/RktmWX7X/logof-1.png' },
  { name: 'Deheritage', url: 'https://i.ibb.co/bjX7RXg3/DGER-removebg-preview.png' },
  { name: 'Nurture Future', url: 'https://i.ibb.co/60gqCZZC/Whats-App-Image-2025-08-16-at-11-58-10-PM.jpg' },
  { name: 'Greenhouse Travels', url: 'https://i.ibb.co/Vcpj0N1n/thenwoin.webp' },
];

export const TrustLogos = () => {
  return (
    <section className="py-8 bg-white relative z-10 border-b border-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-5">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">
            Trusted by Ambitious Brands
          </p>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
          {LOGOS.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-24 md:w-32 h-12 flex items-center justify-center"
            >
              <img 
                src={logo.url} 
                alt={logo.name} 
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

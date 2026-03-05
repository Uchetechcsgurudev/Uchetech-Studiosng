import React from 'react';
import { motion } from 'motion/react';
import { IDENTITY_GALLERY, WEBAPP_GALLERY } from '../constants';

export const Gallery = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Identity Gallery */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Visual Identity in Action</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore examples of complete brand systems we deliver – from logo variations to full visual guidelines and mockups.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {IDENTITY_GALLERY.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -10 }}
                className="rounded-2xl overflow-hidden shadow-lg aspect-square"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.alt}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* WebApp Gallery */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Website & Mobile App Design</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We create stunning, user-centered websites and mobile apps that are beautiful, fast, and conversion-focused.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {WEBAPP_GALLERY.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -10 }}
                className="rounded-2xl overflow-hidden shadow-lg aspect-square"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.alt}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

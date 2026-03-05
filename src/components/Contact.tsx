import React from 'react';
import { motion } from 'motion/react';
import { Send, MessageSquare } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Ready to Scale Your Business?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tell us about your project and let's build something extraordinary together.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-12 rounded-[32px] shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Full Name *</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Email Address *</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
              <input 
                type="tel" 
                placeholder="+234..."
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Service Interest *</label>
              <select 
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all appearance-none bg-white"
                required
                defaultValue=""
              >
                <option value="" disabled>Select a Service</option>
                <option value="branding">Visual Identity / Branding</option>
                <option value="dev">Front-end Development</option>
                <option value="growth">Growth Strategy & AI Training</option>
                <option value="mega">2026 Mega Offer</option>
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Project Details *</label>
              <textarea 
                placeholder="Tell us about your project goals..."
                rows={4}
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all resize-none"
                required
              ></textarea>
            </div>
            
            <div className="md:col-span-2 flex justify-center pt-4">
              <button 
                type="submit"
                className="bg-brand-dark text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-brand-blue transition-all shadow-xl flex items-center gap-2"
              >
                Send Message <Send size={20} />
              </button>
            </div>
          </motion.form>

          <div className="mt-16 text-center">
            <p className="text-lg text-gray-600 mb-6">Or chat with us instantly:</p>
            <a 
              href="https://wa.me/2347040996704" 
              className="inline-flex items-center gap-3 bg-green-500 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-green-600 transition-all shadow-xl"
            >
              <MessageSquare size={24} /> Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

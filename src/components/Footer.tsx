import React from 'react';
import { Instagram, Linkedin, Twitter, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <h4 className="text-2xl font-extrabold tracking-tighter mb-6">
              Uchetech<span className="text-brand-blue"> Studiosng</span>.
            </h4>
            <p className="text-gray-400 leading-relaxed">
              We engineer digital success for ambitious Nigerian businesses through branding, development, and strategic growth.
            </p>
          </div>
          
          <div>
            <h5 className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h5>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#offer" className="text-gray-400 hover:text-white transition-colors">2026 Mega Offer</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-6">Contact</h5>
            <ul className="space-y-4">
              <li>
                <a href="https://wa.me/2347040996704" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Phone size={18} /> +234 704 099 6704
                </a>
              </li>
              <li>
                <a href="mailto:info@uchetechstudiosng.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Mail size={18} /> info@uchetechstudiosng.com
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-6">Follow Us</h5>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Uchetech Studiosng. Built with passion in Nigeria. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

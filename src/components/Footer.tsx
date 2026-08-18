import React from 'react';
import { Instagram, Linkedin, Twitter, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Newsletter } from './Newsletter';

export const Footer = () => {
  return (
    <footer className="bg-brand-deep text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center overflow-hidden border border-white/5 group-hover:scale-110 transition-transform relative">
                <img 
                  src="https://i.ibb.co/Ndz12Cf1/464676781-1740688160080191-5274370580317505912-n.jpg" 
                  alt="Uchetech Studiosng Logo" 
                  className="w-full h-full object-cover relative z-10"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-white font-black text-xs">US</span>
              </div>
              <h4 className="text-2xl font-extrabold tracking-tighter">
                Uchetech<span className="text-brand-primary"> Studiosng</span>.
              </h4>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              Engineering digital success for Event Planners, Wedding Planners, Fashion Brands, and Educational SMEs through branding, development, and event management infrastructure.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="text-brand-primary font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h5>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/#current-build" className="text-gray-400 hover:text-white transition-colors">Current Build: Event CRM</Link></li>
              <li><Link to="/jobs" className="text-gray-400 hover:text-white transition-colors">Our Jobs</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
              <li><a href="https://uchetech-lead-flow.base44.app" className="text-gray-400 hover:text-white transition-colors">Client Portal</a></li>
              <li><Link to="/2026-offer" className="text-gray-400 hover:text-white transition-colors">2026 Mega Offer</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-brand-primary font-bold uppercase tracking-widest text-sm mb-6">Contact</h5>
            <ul className="space-y-4">
              <li>
                <a href="https://wa.me/2347040996704" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Phone size={18} /> +234 704 099 6704
                </a>
              </li>
              <li>
                <a href="mailto:ikechukwu.jemimah@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Mail size={18} /> ikechukwu.jemimah@gmail.com
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <Newsletter />
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Uchetech Studiosng. Engineered and Designed by Ikechukwu Uche Jemimah in Nigeria. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

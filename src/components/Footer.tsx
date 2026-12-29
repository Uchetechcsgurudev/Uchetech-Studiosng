import React from 'react';
import { Instagram, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Newsletter } from './Newsletter';
import { LogoSymbol } from './Logo';

export const Footer = () => {
  return (
    <footer className="bg-brand-deep text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 bg-brand-dark rounded-2xl flex items-center justify-center p-1.5 border border-white/10 group-hover:border-brand-primary/50 group-hover:scale-105 transition-all shadow-xl overflow-hidden">
                <LogoSymbol size={34} className="group-hover:scale-105 transition-transform" />
              </div>
              <h4 className="text-2xl font-extrabold tracking-tighter">
                Uchetech<span className="text-brand-red"> Studios</span>
              </h4>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm text-sm">
              Engineering high-performance digital solutions, web development, branding systems, and bespoke software infrastructure in Abuja and across Nigeria.
            </p>
            <div className="space-y-2 text-xs text-gray-400 mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-brand-red shrink-0" />
                <span>Abuja, Federal Capital Territory, Nigeria</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-brand-red shrink-0" />
                <a href="tel:+2347040996704" className="hover:text-white transition-colors">+234 704 099 6704</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-brand-red shrink-0" />
                <a href="mailto:ikechukwu.jemimah@gmail.com" className="hover:text-white transition-colors">ikechukwu.jemimah@gmail.com</a>
              </div>
            </div>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/uchetech_studiosng/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all">
                <Instagram size={16} />
              </a>
              <a href="https://www.linkedin.com/in/ikechukwu-uche-jemimah-6a0657458/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all">
                <Linkedin size={16} />
              </a>
              <a href="https://x.com/UchetechStudios" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all">
                <Twitter size={16} />
              </a>
            </div>
          </div>
          
          {/* Services Column */}
          <div>
            <h5 className="text-brand-red font-bold uppercase tracking-widest text-xs mb-5">Services</h5>
            <ul className="space-y-3 text-xs">
              <li><Link to="/website-design" className="text-gray-400 hover:text-white transition-colors">Website Design</Link></li>
              <li><Link to="/cbt-for-schools" className="text-gray-400 hover:text-white transition-colors">CBT for Schools</Link></li>
              <li><Link to="/web-design-abuja" className="text-gray-400 hover:text-white transition-colors">Web Design Abuja</Link></li>
              <li><Link to="/web-development-abuja" className="text-gray-400 hover:text-white transition-colors">Web Development</Link></li>
              <li><Link to="/software-development-abuja" className="text-gray-400 hover:text-white transition-colors">Software Engineering</Link></li>
              <li><Link to="/branding-graphic-design-abuja" className="text-gray-400 hover:text-white transition-colors">Branding & Identity</Link></li>
              <li><Link to="/ai-solutions-nigeria" className="text-gray-400 hover:text-white transition-colors">AI Solutions Nigeria</Link></li>
              <li><Link to="/business-consulting-abuja" className="text-gray-400 hover:text-white transition-colors">Business Consulting</Link></li>
            </ul>
          </div>

          {/* Industries Column */}
          <div>
            <h5 className="text-brand-red font-bold uppercase tracking-widest text-xs mb-5">Industries</h5>
            <ul className="space-y-3 text-xs">
              <li><Link to="/industries/churches" className="text-gray-400 hover:text-white transition-colors">Churches & Ministries</Link></li>
              <li><Link to="/industries/schools" className="text-gray-400 hover:text-white transition-colors">Schools & Education</Link></li>
              <li><Link to="/industries/event-planners" className="text-gray-400 hover:text-white transition-colors">Event Planners</Link></li>
              <li><Link to="/industries/real-estate" className="text-gray-400 hover:text-white transition-colors">Real Estate & Agents</Link></li>
              <li><Link to="/industries/smes" className="text-gray-400 hover:text-white transition-colors">SMEs & Growth</Link></li>
              <li><Link to="/industries/ecommerce" className="text-gray-400 hover:text-white transition-colors">E-commerce Stores</Link></li>
            </ul>
          </div>
          
          {/* Company & Knowledge */}
          <div>
            <h5 className="text-brand-red font-bold uppercase tracking-widest text-xs mb-5">Company</h5>
            <ul className="space-y-3 text-xs mb-6">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/about/ikechukwu-uche-jemimah" className="text-gray-400 hover:text-white transition-colors">Founder Biography</Link></li>
              <li><Link to="/portfolio/educore" className="text-teal-400 hover:text-teal-300 font-bold transition-colors">EduCore (Offline LMS)</Link></li>
              <li><Link to="/portfolio/stockflow" className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors">StockFlow Pro (POS & ERP)</Link></li>
              <li><Link to="/academy" className="text-gray-400 hover:text-white transition-colors">Uchetech Academy</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio & Work</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">Articles & Insights</Link></li>
              <li><Link to="/#current-build" className="text-gray-400 hover:text-white transition-colors">Current Build: Event CRM</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
            <Newsletter />
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-gray-500 text-xs gap-4">
          <p>© {new Date().getFullYear()} Uchetech Studios. Engineered & Designed by Ikechukwu Uche Jemimah in Abuja, Nigeria.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

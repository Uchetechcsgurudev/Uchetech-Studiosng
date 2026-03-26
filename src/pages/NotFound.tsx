import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Search } from 'lucide-react';
import { SEO } from '../components/SEO';

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-brand-dark text-white flex items-center justify-center relative overflow-hidden">
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist." />
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-blue rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white/5 rounded-[40px] border border-white/10 mb-8">
            <Search size={48} className="text-brand-blue animate-pulse" />
          </div>
          
          <h1 className="text-[12rem] md:text-[20rem] font-black leading-none tracking-tighter opacity-20 select-none">
            404
          </h1>
          
          <div className="max-w-xl mx-auto -mt-12 md:-mt-20">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6">
              Lost in the <span className="text-brand-blue">Digital Void?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              The page you're looking for has either been moved, deleted, or never existed in this dimension.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/" 
                className="w-full sm:w-auto bg-white text-brand-dark px-10 py-4 rounded-full font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-brand-blue hover:text-white transition-all group"
              >
                <Home size={20} />
                Back to Safety
              </Link>
              <button 
                onClick={() => window.history.back()}
                className="w-full sm:w-auto border-2 border-white/10 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:text-brand-dark transition-all"
              >
                <ArrowLeft size={20} />
                Go Back
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

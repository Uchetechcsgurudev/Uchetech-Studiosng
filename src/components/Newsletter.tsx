import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="bg-white/5 rounded-3xl p-8 border border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 blur-[60px] -z-10" />
      
      <h4 className="text-xl font-bold mb-4">Join the Growth Circle</h4>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">
        Get weekly digital engineering tips, branding insights, and exclusive SME growth strategies.
      </p>

      {isSubscribed ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 text-emerald-500 font-bold bg-emerald-500/10 p-4 rounded-xl"
        >
          <CheckCircle2 size={20} />
          <span>You're in! Welcome to the circle.</span>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="relative">
            <input 
              type="email" 
              placeholder="Enter your email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-brand-blue transition-all"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold text-sm hover:bg-brand-dark transition-all flex items-center justify-center gap-2 group"
          >
            Subscribe Now
            <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </form>
      )}
      
      <p className="text-[10px] text-gray-500 mt-4 text-center">
        No spam. Just pure value. Unsubscribe anytime.
      </p>
    </div>
  );
};

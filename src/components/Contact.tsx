import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useAnalytics } from '../hooks/useAnalytics';

export const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { trackEvent } = useAnalytics();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      service: formData.get('service'),
      details: formData.get('details')
    };

    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    } catch (err) {
      console.error('Failed to send lead:', err);
    }

    // Track conversion event
    trackEvent('Contact', 'Form Submission', 'Lead Inquiry');

    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left Side: Editorial Content */}
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-brand-red font-black uppercase tracking-[0.2em] text-[10px] mb-8"
            >
              <div className="w-12 h-[1px] bg-brand-red" />
              Inquiry
            </motion.div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.85]">
              Ready to <br />
              <span className="text-brand-red italic font-serif lowercase">scale</span> Your <br />
              Business?
            </h2>
            <p className="text-xl text-gray-400 font-medium leading-relaxed mb-12">
              Tell us about your project. All inquiries are managed through our <a href="https://uchetech-lead-flow.base44.app" className="text-brand-red font-bold hover:underline">Lead Flow System</a> for lightning-fast response times.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-brand-dark transition-all duration-300">
                  <MessageSquare size={24} />
                </div>
                <span className="text-sm font-black uppercase tracking-[0.2em]">Direct Chat Available</span>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-brand-dark transition-all duration-300">
                  <CheckCircle2 size={24} />
                </div>
                <span className="text-sm font-black uppercase tracking-[0.2em]">24h Response Time</span>
              </div>
            </div>
          </div>

          {/* Right Side: Modern Form */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="contact-form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="bg-white/5 p-10 md:p-16 rounded-[60px] border border-white/10 backdrop-blur-xl"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                      <input 
                        name="name"
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:bg-white/10 focus:border-brand-red outline-none transition-all font-medium"
                        required
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
                      <input 
                        name="email"
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:bg-white/10 focus:border-brand-red outline-none transition-all font-medium"
                        required
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Phone Number</label>
                      <input 
                        name="phone"
                        type="tel" 
                        placeholder="+234..."
                        className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:bg-white/10 focus:border-brand-red outline-none transition-all font-medium"
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Service Interest</label>
                      <div className="relative">
                        <select 
                          name="service"
                          className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 text-white focus:bg-white/10 focus:border-brand-red outline-none transition-all appearance-none font-medium"
                          required
                          defaultValue=""
                        >
                          <option value="" disabled className="bg-[#0a0a0a]">Select a Service</option>
                          <option value="branding" className="bg-[#0a0a0a]">Visual Identity / Branding</option>
                          <option value="dev" className="bg-[#0a0a0a]">Front-end Development</option>
                          <option value="growth" className="bg-[#0a0a0a]">Growth Strategy & AI Training</option>
                          <option value="mega" className="bg-[#0a0a0a]">2026 Mega Offer</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                          <Send size={16} className="rotate-90" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4 md:col-span-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Project Details</label>
                      <textarea 
                        name="details"
                        placeholder="Tell us about your project goals..."
                        rows={5}
                        className="w-full px-8 py-8 rounded-3xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:bg-white/10 focus:border-brand-red outline-none transition-all resize-none font-medium"
                        required
                      ></textarea>
                    </div>
                  </div>
                  
                  <div className="mt-12">
                    <button 
                      type="submit"
                      className="w-full md:w-auto bg-brand-red text-brand-dark px-16 py-6 rounded-full font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-2xl shadow-brand-red/20 flex items-center justify-center gap-4 group"
                    >
                      Initialize Project <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/5 p-16 md:p-24 rounded-[60px] text-center border border-white/10 backdrop-blur-xl"
                >
                  <div className="w-24 h-24 bg-brand-red/10 text-brand-red rounded-[32px] flex items-center justify-center mx-auto mb-10 rotate-12">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 text-white">Transmission Received.</h3>
                  <p className="text-xl text-gray-400 font-medium mb-12 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. We've received your message and will get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-brand-red font-black uppercase tracking-widest text-xs hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

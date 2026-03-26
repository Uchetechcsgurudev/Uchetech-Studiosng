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
    <section id="contact" className="py-32 bg-brand-cream border-t border-black/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left Side: Editorial Content */}
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-[0.2em] text-sm mb-8"
            >
              <div className="w-12 h-[1px] bg-brand-blue" />
              Inquiry
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
              Ready to <br />
              <span className="text-brand-blue italic font-serif lowercase">scale</span> Your <br />
              Business?
            </h2>
            <p className="text-xl text-gray-500 font-medium leading-relaxed mb-12">
              Tell us about your project. All inquiries are managed through our <a href="https://uchetech-lead-flow.base44.app" className="text-brand-blue font-bold hover:underline">Lead Flow System</a> for lightning-fast response times.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-brand-blue group-hover:border-brand-blue group-hover:text-white transition-all duration-300">
                  <MessageSquare size={20} />
                </div>
                <span className="text-lg font-bold uppercase tracking-widest">Direct Chat Available</span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-brand-blue group-hover:border-brand-blue group-hover:text-white transition-all duration-300">
                  <CheckCircle2 size={20} />
                </div>
                <span className="text-lg font-bold uppercase tracking-widest">24h Response Time</span>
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
                  className="bg-white p-10 md:p-16 rounded-[48px] shadow-2xl border border-black/5"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-brand-dark/40 ml-1">Full Name</label>
                      <input 
                        name="name"
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-8 py-5 rounded-3xl bg-brand-cream border-transparent focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all font-medium"
                        required
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-brand-dark/40 ml-1">Email Address</label>
                      <input 
                        name="email"
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full px-8 py-5 rounded-3xl bg-brand-cream border-transparent focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all font-medium"
                        required
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-brand-dark/40 ml-1">Phone Number</label>
                      <input 
                        name="phone"
                        type="tel" 
                        placeholder="+234..."
                        className="w-full px-8 py-5 rounded-3xl bg-brand-cream border-transparent focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all font-medium"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-brand-dark/40 ml-1">Service Interest</label>
                      <div className="relative">
                        <select 
                          name="service"
                          className="w-full px-8 py-5 rounded-3xl bg-brand-cream border-transparent focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all appearance-none font-medium"
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>Select a Service</option>
                          <option value="branding">Visual Identity / Branding</option>
                          <option value="dev">Front-end Development</option>
                          <option value="growth">Growth Strategy & AI Training</option>
                          <option value="mega">2026 Mega Offer</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/20">
                          <Send size={16} className="rotate-90" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3 md:col-span-2">
                      <label className="text-xs font-black uppercase tracking-widest text-brand-dark/40 ml-1">Project Details</label>
                      <textarea 
                        name="details"
                        placeholder="Tell us about your project goals..."
                        rows={5}
                        className="w-full px-8 py-6 rounded-3xl bg-brand-cream border-transparent focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all resize-none font-medium"
                        required
                      ></textarea>
                    </div>
                  </div>
                  
                  <div className="mt-12">
                    <button 
                      type="submit"
                      className="w-full md:w-auto bg-brand-dark text-white px-16 py-6 rounded-full font-black uppercase tracking-widest text-sm hover:bg-brand-blue transition-all shadow-xl flex items-center justify-center gap-3 group"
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
                  className="bg-white p-16 md:p-24 rounded-[48px] shadow-2xl text-center border border-black/5"
                >
                  <div className="w-24 h-24 bg-brand-blue/10 text-brand-blue rounded-3xl flex items-center justify-center mx-auto mb-10 rotate-12">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-4xl font-black uppercase tracking-tight mb-6 text-brand-dark">Transmission Received.</h3>
                  <p className="text-xl text-gray-500 font-medium mb-12 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. We've received your message and will get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-brand-blue font-black uppercase tracking-widest text-sm hover:underline"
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

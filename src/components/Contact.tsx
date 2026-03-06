import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import ReactGA from 'react-ga4';

export const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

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
    ReactGA.event({
      category: 'Contact',
      action: 'Form Submission',
      label: 'Lead Inquiry'
    });

    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-brand-cream border-t border-black/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-brand-dark">Ready to Scale Your Business?</h2>
          <p className="text-xl text-brand-dark/60 max-w-2xl mx-auto">
            Tell us about your project. All inquiries are managed through our <a href="https://uchetech-lead-flow.base44.app" className="text-brand-blue font-bold hover:underline">Lead Flow System</a> for lightning-fast response times.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="contact-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="bg-white p-8 md:p-12 rounded-[32px] shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6 border border-black/5"
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-dark/70 ml-1">Full Name *</label>
                  <input 
                    name="name"
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl border border-black/10 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-dark/70 ml-1">Email Address *</label>
                  <input 
                    name="email"
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-2xl border border-black/10 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-dark/70 ml-1">Phone Number</label>
                  <input 
                    name="phone"
                    type="tel" 
                    placeholder="+234..."
                    className="w-full px-6 py-4 rounded-2xl border border-black/10 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-dark/70 ml-1">Service Interest *</label>
                  <select 
                    name="service"
                    className="w-full px-6 py-4 rounded-2xl border border-black/10 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all appearance-none bg-white"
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
                  <label className="text-sm font-bold text-brand-dark/70 ml-1">Project Details *</label>
                  <textarea 
                    name="details"
                    placeholder="Tell us about your project goals..."
                    rows={4}
                    className="w-full px-6 py-4 rounded-2xl border border-black/10 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all resize-none"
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
            ) : (
              <motion.div 
                key="success-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 md:p-20 rounded-[32px] shadow-2xl text-center border border-black/5"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-brand-dark">Message Sent!</h3>
                <p className="text-xl text-brand-dark/60 mb-10">
                  Thank you for reaching out. We've received your message and will get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-brand-blue font-bold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-16 text-center">
            <p className="text-lg text-brand-dark/60 mb-6">Or chat with us instantly:</p>
            <a 
              href="https://wa.me/2347040996704" 
              onClick={() => {
                ReactGA.event({
                  category: 'Contact',
                  action: 'WhatsApp Click',
                  label: 'Direct Chat'
                });
              }}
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

import React from 'react';
import { motion } from 'motion/react';
import { Handshake, Palette, Globe, Calendar, Bot } from 'lucide-react';
import ReactGA from 'react-ga4';

export const MegaOffer = () => {
  const offers = [
    {
      icon: Handshake,
      title: 'Free Strategy Consultation',
      value: '₦150,000',
      description: 'We’ll dive deep into your business, uncover hidden opportunities, and create a custom 2026 growth blueprint — completely free.'
    },
    {
      icon: Palette,
      title: 'Premium Brand Revamp',
      value: '₦500,000+',
      description: 'Stand out instantly with professional logo redesign, flyers, social media page makeover, and branded content templates.'
    },
    {
      icon: Globe,
      title: 'Professional Website Upgrade',
      value: '₦800,000+',
      description: 'Get a fast, beautiful, sales-generating online presence with e-commerce platform and built-in marketing automation.'
    },
    {
      icon: Calendar,
      title: '90-Day Content Mastery Plan',
      value: '₦450,000',
      description: 'Full 90-day content calendar with professional graphics, engaging captions, and hashtags. Ready to post.'
    },
    {
      icon: Bot,
      title: 'Complete Business Automation',
      value: '₦600,000+',
      description: 'Automated invoicing, sales funnels, social auto-posting, and booking systems to help you work smarter.'
    }
  ];

  return (
    <section id="offer" className="py-24 bg-brand-cream border-y border-black/5 overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="inline-block bg-brand-red text-white px-8 py-3 rounded-full font-black text-lg mb-8 tracking-widest animate-pulse-urgent"
        >
          ⏳ EXTREMELY LIMITED SLOTS
        </motion.div>
        
        <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight text-brand-dark">
          2026 <span className="text-brand-blue font-black">MEGA OFFER</span><br />
          That Will Transform Your Business
        </h2>
        
        <p className="text-xl text-brand-dark/60 max-w-3xl mx-auto mb-12">
          Imagine starting 2026 with a stunning brand, a high-converting website, automated systems, and months of ready-to-post content — all done for you.
        </p>
        
        <div className="text-2xl font-bold text-brand-red mb-16">
          Only available to the first 15 businesses who act fast!
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {offers.map((offer, index) => (
            <motion.div 
              key={offer.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 text-left border border-black/5"
            >
              <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mb-6">
                <offer.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-brand-dark">{offer.title}</h3>
              <p className="text-brand-blue font-black mb-4">Worth {offer.value}</p>
              <p className="text-brand-dark/60 leading-relaxed">{offer.description}</p>
            </motion.div>
          ))}
        </div>

        <a 
          href="https://wa.me/2347040996704?text=URGENT:%20I%20want%20to%20claim%20the%202026%20Mega%20Offer%20before%20slots%20run%20out!" 
          onClick={() => {
            ReactGA.event({
              category: 'Offer',
              action: 'Mega Offer Click',
              label: 'WhatsApp Lead'
            });
          }}
          className="inline-block bg-brand-red text-white px-12 py-6 rounded-full text-xl font-black shadow-2xl hover:bg-brand-dark transition-all animate-pulse-urgent"
        >
          Secure My Spot on WhatsApp NOW
        </a>
      </div>
    </section>
  );
};

import React from 'react';
import { Contact as ContactSection } from '../components/Contact';
import { SEO } from '../components/SEO';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';

export const ContactPage = () => {
  const contactDetails = [
    {
      icon: <Phone className="text-brand-blue" />,
      title: 'Call Us',
      value: '+234 704 099 6704',
      link: 'tel:+2347040996704'
    },
    {
      icon: <Mail className="text-brand-blue" />,
      title: 'Email Us',
      value: 'ikechukwu.jemimah@gmail.com',
      link: 'mailto:ikechukwu.jemimah@gmail.com'
    },
    {
      icon: <MessageSquare className="text-brand-blue" />,
      title: 'WhatsApp',
      value: 'Chat with us instantly',
      link: 'https://wa.me/2347040996704'
    },
    {
      icon: <Clock className="text-brand-blue" />,
      title: 'Working Hours',
      value: 'Mon - Fri: 9am - 6pm',
      link: '#'
    }
  ];

  return (
    <div className="pt-20">
      <SEO 
        title="Contact Us | Uchetech Studiosng"
        description="Get in touch with Uchetech Studiosng for your branding, web development, and growth strategy needs."
      />
      
      {/* Hero Section */}
      <section className="bg-brand-dark text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-blue rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase mb-6 tracking-tighter"
          >
            Get In <span className="text-brand-blue">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Have a project in mind? We'd love to hear from you. Let's build something extraordinary together.
          </motion.p>
        </div>
      </section>

      {/* Contact Details Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactDetails.map((detail, index) => (
              <motion.a
                key={index}
                href={detail.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-brand-cream border border-black/5 hover:border-brand-blue/30 hover:shadow-xl transition-all group text-center"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {detail.icon}
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-2">{detail.title}</h3>
                <p className="text-brand-dark/60 font-medium">{detail.value}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <ContactSection />
      
      {/* Map or Location Section (Optional) */}
      <section className="py-20 bg-brand-cream">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-widest text-sm mb-4">
              <MapPin size={16} /> Based in Nigeria
            </div>
            <h2 className="text-3xl font-serif mb-6">Serving Clients Globally</h2>
            <p className="text-lg text-brand-dark/60">
              While we are based in Nigeria, we work with ambitious brands and businesses worldwide. Our digital-first approach ensures seamless collaboration regardless of your time zone.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

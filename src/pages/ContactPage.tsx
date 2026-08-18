import React from 'react';
import { Contact as ContactSection } from '../components/Contact';
import { SEO } from '../components/SEO';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Globe } from 'lucide-react';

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
    <div className="pt-20 bg-white">
      <SEO 
        title="Contact Us | Uchetech Studios Abuja"
        description="Get in touch with Uchetech Studios in Abuja, Nigeria for your website design, custom software development, branding, and practical AI technology needs."
        keywords="Contact Uchetech Studios, Web Designer Abuja Contact, Software Developer Abuja Office, Technology Agency Nigeria"
        url="https://www.uchetechstudiosng.com.ng/contact"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" }
        ]}
      />
      
      {/* Editorial Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-[0.2em] text-sm mb-8"
            >
              <div className="w-12 h-[1px] bg-brand-blue" />
              Get In Touch
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-9xl font-black uppercase leading-[0.85] tracking-tighter text-brand-dark mb-12"
            >
              Let's build <br />
              <span className="text-brand-blue italic font-serif lowercase">something</span> <br />
              Great.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed"
            >
              Have a project in mind? We'd love to hear from you. Our team is ready to transform your vision into a digital masterpiece.
            </motion.p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 h-full opacity-5 pointer-events-none hidden lg:block">
          <div className="text-[20vw] font-black uppercase leading-none tracking-tighter rotate-90 origin-center translate-x-1/2">
            Contact
          </div>
        </div>
      </section>

      {/* Contact Details Grid - Bento Style */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactDetails.map((detail, index) => (
              <motion.a
                key={index}
                href={detail.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 md:p-10 rounded-[32px] md:rounded-[40px] bg-brand-cream border border-black/5 hover:border-brand-blue/30 hover:shadow-2xl transition-all flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                  {React.cloneElement(detail.icon as React.ReactElement, { size: 28, className: "md:size-32" })}
                </div>
                <h3 className="text-lg md:text-xl font-black uppercase tracking-tight mb-2 md:mb-3">{detail.title}</h3>
                <p className="text-gray-500 font-bold text-[10px] md:text-sm uppercase tracking-widest">{detail.value}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <ContactSection />
      
      {/* Global Presence Section */}
      <section className="py-20 md:py-32 bg-brand-dark text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-[0.2em] text-sm mb-8"
              >
                <div className="w-12 h-[1px] bg-brand-blue" />
                Global Presence
              </motion.div>
              <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
                Serving Brands <br />
                <span className="text-brand-blue italic font-serif lowercase">worldwide.</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed mb-12">
                While we are based in Nigeria, we work with ambitious brands and businesses worldwide. Our digital-first approach ensures seamless collaboration regardless of your time zone.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-blue">
                  <MapPin size={24} />
                </div>
                <span className="text-base md:text-lg font-bold uppercase tracking-widest">Lagos, Nigeria & Beyond</span>
              </div>
            </div>
            
            <div className="flex-1 relative w-full max-w-md mx-auto lg:max-w-none">
              <div className="aspect-square rounded-[40px] md:rounded-[60px] bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center p-8 md:p-12 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <Globe className="w-full h-full text-brand-blue/40 animate-pulse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 bg-brand-blue rounded-full animate-ping" />
                  <div className="w-4 h-4 bg-brand-blue rounded-full absolute top-0 left-0" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background Text */}
        <div className="absolute bottom-0 left-0 w-full opacity-5 pointer-events-none">
          <div className="text-[30vw] font-black uppercase leading-none tracking-tighter whitespace-nowrap -translate-x-1/4">
            Worldwide
          </div>
        </div>
      </section>
    </div>
  );
};

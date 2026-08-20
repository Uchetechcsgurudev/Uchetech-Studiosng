import React from 'react';
import { motion } from 'motion/react';
import { Layers, Zap, MessageSquareCode, Workflow, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CurrentBuild = () => {
  const pillars = [
    {
      id: 'pillar-1',
      title: 'Zero-Friction Intake',
      description: 'Intelligent forms that instantly parse guest metrics, design themes, and budget constraints directly into structured client profiles.',
      icon: Layers,
      highlight: 'Guest Metrics & Budget Parsing',
      accent: 'from-amber-500/20 to-orange-500/20'
    },
    {
      id: 'pillar-2',
      title: 'Instant Response Loops',
      description: 'Embedded API integrations—including my signature Email-to-WhatsApp routing loops—to ensure planners and vendors can align instantly without refreshing dashboards.',
      icon: MessageSquareCode,
      highlight: 'Email-to-WhatsApp Routing Loops',
      accent: 'from-emerald-500/20 to-teal-500/20'
    },
    {
      id: 'pillar-3',
      title: 'Automated Trigger Sequences',
      description: 'Smart background scripts managing booking confirmations, vendor coordination tasks, and client follow-ups on autopilot.',
      icon: Workflow,
      highlight: 'Autonomous Vendor & Client Follow-ups',
      accent: 'from-blue-500/20 to-indigo-500/20'
    }
  ];

  return (
    <section 
      id="current-build" 
      aria-label="Current Build: Pioneering Event Management Infrastructure"
      className="py-24 bg-[#0a0a0a] text-white relative overflow-hidden border-t border-b border-white/10"
      itemScope 
      itemType="https://schema.org/SoftwareApplication"
    >
      {/* Glow Effects */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-red/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* JSON-LD Structured Data for this specific build */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "Event CRM Project - Event Management Infrastructure",
          "operatingSystem": "Web, Cloud, Cross-platform",
          "applicationCategory": "BusinessApplication, CRM",
          "description": "A specialized, next-generation Customer Relationship Management (CRM) tool tailored explicitly for event planners, featuring zero-friction intake, email-to-WhatsApp loops, and automated trigger sequences.",
          "author": {
            "@type": "Person",
            "name": "Ikechukwu Uche Jemimah",
            "jobTitle": "Founder & Lead Software Developer",
            "url": "https://www.uchetechstudiosng.com.ng/about/ikechukwu-uche-jemimah",
            "worksFor": {
              "@type": "Organization",
              "name": "Uchetech Studiosng",
              "url": "https://www.uchetechstudiosng.com.ng"
            }
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/PreOrder"
          }
        })
      }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2.5 bg-white/5 border border-white/15 px-5 py-2 rounded-full mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red absolute" />
            <span className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-300 ml-2">
              Active In-Flight Engineering
            </span>
          </div>

          <h2 className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-brand-red mb-3" itemProp="applicationSubCategory">
            Current Build: Pioneering Event Management Infrastructure
          </h2>
          
          <h3 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8" itemProp="name">
            Bridging the Gap in Event Logistics: <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              The Event CRM Project
            </span>
          </h3>

          <div className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto space-y-4 font-normal" itemProp="description">
            <p>
              Right now, at <strong className="text-white font-semibold">Uchetech Studiosng</strong>, I am engineering a specialized, next-generation <strong className="text-white font-semibold">Customer Relationship Management (CRM) tool</strong> tailored explicitly for event planners.
            </p>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Traditional CRMs fail to address the fast-paced, highly fragmented reality of event management. This upcoming platform unites the art of client onboarding with the rigid science of workflow automation.
            </p>
          </div>
        </div>

        {/* 3 Architecture Pillars */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-brand-red" />
              <h4 className="text-xs sm:text-sm font-black uppercase tracking-[0.25em] text-gray-400">
                Key Architecture Pillars
              </h4>
            </div>
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest hidden sm:inline-block">
              Engineered by Uchetech Studiosng
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  id={pillar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.5 }}
                  className="group relative bg-[#121212] hover:bg-[#181818] border border-white/10 hover:border-brand-red/40 rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-red group-hover:scale-110 transition-transform">
                        <Icon size={24} />
                      </div>
                      <span className="text-xs font-mono font-bold text-gray-600">0{idx + 1}</span>
                    </div>

                    <h5 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-brand-red transition-colors">
                      {pillar.title}
                    </h5>

                    <p className="text-sm text-gray-400 leading-relaxed font-sans">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-300">
                      <Zap size={12} className="text-brand-red shrink-0" />
                      {pillar.highlight}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Conclusion Banner */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-white/5 via-white/[0.08] to-white/5 border border-white/10 rounded-3xl p-8 md:p-10 text-center relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-base sm:text-xl font-medium text-gray-200 mb-6 italic">
              "This is more than a tool; it is a secure digital ecosystem designed to turn event logistics from chaotic to systematic."
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                id="cta-event-crm-inquiry"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-red hover:bg-red-600 text-white rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-lg hover:shadow-brand-red/20 hover:-translate-y-0.5"
              >
                Inquire for Early Access <ArrowRight size={16} />
              </Link>
              <Link
                to="/blog/4"
                id="cta-read-crm-insights"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 rounded-full font-bold text-xs uppercase tracking-widest transition-all"
              >
                Read Architectural Deep-Dive
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

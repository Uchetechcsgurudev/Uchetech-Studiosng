import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, ArrowRight, MessageSquare, Image, Zap, Heart, ShieldCheck } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Event Portfolio", desc: "Editorial luxury galleries showcasing high-end weddings, corporate galas, and milestones." },
  { title: "Service Packages", desc: "Clear tier breakdown of full planning, partial coordination, and vendor sourcing packages." },
  { title: "Visual Galleries", desc: "Fast-loading, high-resolution visual lookbooks optimized for high-intent clients." },
  { title: "Booking Enquiries", desc: "Smart intake questionnaires parsing date, budget, guest count, and event theme." },
  { title: "Contact Forms", desc: "Zero-friction lead capture forms directly qualifying potential event clients." },
  { title: "WhatsApp Integration", desc: "Instant response routing loops connecting bridal and corporate clients directly to your chat." },
  { title: "Client Testimonials", desc: "Authentic couple and corporate client reviews driving immediate trust and authority." },
  { title: "Event Blogs", desc: "SEO-optimized articles showcasing recent events, vendor spotlights, and styling tips." },
  { title: "Lead Capture & Event CRM", desc: "Custom CRM integrations automating vendor follow-ups and client onboarding workflows." }
];

const FAQS = [
  {
    question: "Why does my event planning business need a website if I already have Instagram?",
    answer: "Instagram is a great visual discovery channel, but you don't own the algorithm. A professional website acts as your authoritative digital headquarters where high-budget clients can review transparent packages, read detailed case studies, and submit structured booking questionnaires that route directly to your WhatsApp."
  },
  {
    question: "How does the Email-to-WhatsApp booking loop work?",
    answer: "When a potential client fills out your website inquiry form with their wedding or event details, our custom integration immediately formats their budget, date, and guest count and sends an alert directly to your WhatsApp for instant response."
  },
  {
    question: "Can I showcase wedding videos and large photo galleries without slowing down the site?",
    answer: "Yes. We optimize every photo with next-gen formats (WebP/AVIF) and implement lazy-loading and cloud video embeds so your showcase loads instantaneously on all devices."
  }
];

export const IndustryEventPlanners = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Websites & Digital Solutions for Event Planners | Uchetech Studios"
        description="Your event business needs more than Instagram. We help event planners create professional websites and CRM tools where clients discover services, view events, and book."
        keywords="Event Planner Website Nigeria, Wedding Planner Web Design Abuja, Event CRM Nigeria, WhatsApp Booking Loop, Luxury Event Website"
        url="https://www.uchetechstudiosng.com.ng/industries/event-planners"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: "Event Planners", url: "/industries/event-planners" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Websites & Digital Solutions for Event Planners",
          description: "Portfolio websites, WhatsApp booking loops, and CRM infrastructure for event planners.",
          serviceType: "Event Technology Solutions",
          areaServed: "Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Calendar size={14} /> Luxury Events & Wedding Tech
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Websites & Digital Solutions for Event Planners
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Your event business needs more than Instagram. We help event planners create professional websites where potential clients can discover services, view previous events, request quotations and contact the business.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Build Your Event Platform
            </Link>
            <Link to="/#current-build" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              Current Build: Event CRM
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Event Infrastructure</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Complete Digital Capabilities for Event Professionals
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS.map((sol, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-brand-red/50 hover:shadow-lg transition-all">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{sol.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{sol.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="p-6 bg-white border border-gray-200 rounded-2xl">
                <h3 className="text-base font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-dark text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-black mb-4">Ready to upgrade your event brand?</h2>
          <p className="text-gray-400 mb-8">Let's build a stunning portfolio website and automated booking loop for your brand.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

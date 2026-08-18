import React from 'react';
import { Link } from 'react-router-dom';
import { Church, CheckCircle2, ArrowRight, Video, Heart, Calendar, HelpCircle, FileText } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Church Websites", desc: "Welcoming, modern websites establishing your ministry's vision and service schedules." },
  { title: "Sermon Media Pages", desc: "Categorized audio, video, and PDF sermon archives for online congregation study." },
  { title: "Event Calendars", desc: "Real-time schedules for upcoming conferences, weekly fellowships, and retreats." },
  { title: "Online Giving Integrations", desc: "Secure tithes, offerings, and building fund donation gateways (Paystack/Card/Bank Transfer)." },
  { title: "Ministry Pages", desc: "Dedicated spaces for youth, women, men, and choir ministry activities and signups." },
  { title: "Contact & Location Forms", desc: "Interactive Google Maps integration and easy inquiry channels for first-time visitors." },
  { title: "Livestream Integration", desc: "Direct embeds for YouTube Live, Facebook Live, or dedicated audio streaming." },
  { title: "Prayer Request Forms", desc: "Confidential prayer submission forms routed directly to ministerial pastoral teams." },
  { title: "Media Galleries", desc: "High-resolution photo and video albums of past crusades, conventions, and community outreaches." },
  { title: "Church Announcements", desc: "Noticeboard updates and bulletin downloads accessible from any smartphone." }
];

const FAQS = [
  {
    question: "Can members pay tithes and offerings directly through the church website?",
    answer: "Yes. We integrate secure, PCI-compliant payment gateways like Paystack and Flutterwave allowing members to give via ATM cards, USSD, Apple Pay, or direct bank transfer."
  },
  {
    question: "Can we upload Sunday service audio and video sermons easily?",
    answer: "Yes. We set up user-friendly media management dashboards where media team members can upload sermon MP3s, YouTube links, and study notes with zero coding knowledge."
  },
  {
    question: "Is the church website mobile-friendly?",
    answer: "100%. Over 80% of congregation members access church info from their mobile phones; our layouts are optimized for fast mobile performance even on low-bandwidth networks."
  }
];

export const IndustryChurches = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Church Website Design & Digital Solutions | Uchetech Studios"
        description="Uchetech Studios helps churches and ministries establish professional digital platforms for communicating with members, sharing sermons, and online giving."
        keywords="Church Website Design Nigeria, Church Media Website, Ministry Online Giving, Church Livestream Web Abuja, Christian Ministry Web Design"
        url="https://www.uchetechstudiosng.com.ng/industries/churches"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: "Churches", url: "/industries/churches" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Church Website Design & Digital Solutions",
          description: "Digital ministry platforms, online giving, sermon archives, and event calendars for churches.",
          serviceType: "Church Website Development",
          areaServed: "Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Church size={14} /> Faith & Ministry Technology
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Church Website Design & Digital Solutions
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Uchetech Studios helps churches and ministries establish professional digital platforms for communicating with members, sharing sermons, promoting events and reaching new audiences.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Discuss Church Project
            </Link>
            <Link to="/web-design-abuja" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              Web Design Services
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Ministry Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Complete Digital Capabilities for Modern Churches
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
          <h2 className="text-3xl font-black mb-4">Ready to elevate your ministry's digital reach?</h2>
          <p className="text-gray-400 mb-8">Let's discuss your church's requirements and develop the right platform.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, CheckCircle2, ArrowRight, TrendingUp, ShieldCheck, Zap, DollarSign } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Business Websites", desc: "Clean, fast, and credible websites turning local searchers into paying clients." },
  { title: "Strategic Branding", desc: "Memorable logos, business cards, and marketing materials that command authority." },
  { title: "E-commerce & Online Ordering", desc: "Simple storefronts allowing customers to buy or order via card, transfer, or WhatsApp." },
  { title: "SME CRM & Lead Tracking", desc: "Customer relationship pipelines ensuring no sales inquiries slip through the cracks." },
  { title: "Inventory & POS Systems", desc: "Straightforward stock and sales tracking systems preventing theft and stockouts." },
  { title: "Payment Gateways", desc: "Paystack/Flutterwave integrations for instant, automated settlement." },
  { title: "Workflow Automation", desc: "Automated invoice generation, customer receipts, and email/SMS confirmations." },
  { title: "Practical AI Solutions", desc: "AI tools for rapid copywriting, customer response drafts, and data entry." },
  { title: "Digital Marketing Tools", desc: "Google My Business setup, local SEO optimization, and social media starter templates." }
];

const FAQS = [
  {
    question: "Why should a small business in Nigeria invest in custom digital solutions?",
    answer: "Small businesses don't need complicated technology; they need the right technology. A credible website, automated payment system, and structured WhatsApp lead routing drastically improve customer trust and operational efficiency."
  },
  {
    question: "Can we start small and expand our website as we grow?",
    answer: "Yes! We build modular architectures. You can start with a clean business website and later add an online store, customer portal, or booking system without starting from scratch."
  },
  {
    question: "Do you offer training so my team can use these tools?",
    answer: "Yes. Every project includes comprehensive training and straightforward video walkthroughs for your staff, plus access to Uchetech Academy courses."
  }
];

export const IndustrySMEs = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Digital Solutions for Small & Medium Businesses (SMEs) | Uchetech Studios"
        description="Small businesses don't need complicated technology. They need the right technology. Uchetech Studios helps SMEs establish their digital presence and scale."
        keywords="SME Digital Solutions Nigeria, Small Business Website Abuja, Business Automation Nigeria, SME CRM Abuja, Business Growth Tech"
        url="https://www.uchetechstudiosng.com.ng/industries/smes"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: "SMEs", url: "/industries/smes" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Digital Solutions for Small & Medium Businesses",
          description: "Websites, branding, CRM, and automation for SMEs in Nigeria.",
          serviceType: "SME Digital Strategy",
          areaServed: "Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Briefcase size={14} /> SME & Enterprise Scale
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Digital Solutions for Small & Medium Businesses
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Small businesses don't need complicated technology. They need the right technology. Uchetech Studios helps SMEs establish their digital presence, improve business processes and adopt technology that supports growth.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Grow Your Business
            </Link>
            <Link to="/business-consulting-abuja" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              Business Consulting
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">SME Toolset</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Practical Technology Built for SME Growth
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
          <h2 className="text-3xl font-black mb-4">Ready to scale your business with the right tech?</h2>
          <p className="text-gray-400 mb-8">Let's discuss practical solutions tailored to your operational budget.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

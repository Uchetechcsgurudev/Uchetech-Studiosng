import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, CheckCircle2, ArrowRight, CreditCard, Smartphone, ShieldCheck, Zap, Truck } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Product Catalogues", desc: "Structured, filterable product showcases with variant pricing (sizes, colors, packages)." },
  { title: "Shopping Carts & Checkout", desc: "Friction-free, one-page checkout experiences optimized to minimize cart abandonment." },
  { title: "Payment Integration", desc: "Instant checkout with debit cards, Apple Pay, bank transfers, and USSD via Paystack/Flutterwave." },
  { title: "Order Management", desc: "Real-time order notifications, fulfillment status tracking, and printable customer receipts." },
  { title: "WhatsApp Ordering Loops", desc: "One-click 'Order on WhatsApp' buttons automatically sending cart items to your sales team." },
  { title: "Customer Accounts & Portals", desc: "Order history tracking, saved delivery addresses, and repeat order quick-actions." },
  { title: "Smart Product Search", desc: "Instant predictive autocomplete search helping shoppers locate products in milliseconds." },
  { title: "Categories & Collections", desc: "Intuitive multi-level categorization designed for effortless mobile browsing." },
  { title: "Mobile Optimization", desc: "Ultra-fast mobile commerce experience designed for Nigerian smartphone shoppers." }
];

const FAQS = [
  {
    question: "Can customers pay with Nigerian ATM cards and bank transfers?",
    answer: "Yes. We integrate secure payment gateways (Paystack, Flutterwave) supporting all Nigerian bank debit cards, USSD, transfer, and international credit cards."
  },
  {
    question: "How does WhatsApp ordering integration work?",
    answer: "For customers who prefer to finalize orders over chat, we build a seamless checkout option that compiles their cart, quantities, and delivery address into a formatted WhatsApp message sent directly to your sales line."
  },
  {
    question: "Can I manage inventory and add new products myself?",
    answer: "Yes. You get an intuitive dashboard to add products, adjust pricing, manage stock levels, and view sales reports from your phone or laptop."
  }
];

export const IndustryEcommerce = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="E-commerce Website Design & Development | Uchetech Studios"
        description="We build online stores that allow businesses to showcase products, accept orders and manage their digital sales process in Nigeria."
        keywords="E-commerce Website Design Nigeria, Online Store Developer Abuja, Paystack Website Integration, WhatsApp Commerce Nigeria, Shopping Cart Web Design"
        url="https://www.uchetechstudiosng.com.ng/industries/ecommerce"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: "E-commerce", url: "/industries/ecommerce" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "E-commerce Website Design & Development",
          description: "Online stores, shopping carts, WhatsApp ordering, and payment systems in Nigeria.",
          serviceType: "E-commerce Development",
          areaServed: "Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <ShoppingBag size={14} /> Digital Commerce & Retail Tech
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            E-commerce Website Design & Development
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            We build online stores that allow businesses to showcase products, accept orders and manage their digital sales process.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Build Your Online Store
            </Link>
            <Link to="/web-development-abuja" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              Web Development Services
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Commerce Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Complete Online Store Infrastructure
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
          <h2 className="text-3xl font-black mb-4">Ready to launch your high-converting online store?</h2>
          <p className="text-gray-400 mb-8">Let's build an e-commerce platform that drives sales and delights customers.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

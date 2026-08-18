import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Globe, CheckCircle2, ArrowRight, Smartphone, Gauge, 
  Search, Shield, Layers, HelpCircle, Sparkles, Building2, 
  Store, Church, GraduationCap, Calendar, Home as HomeIcon
} from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Business Websites", desc: "Clean, credible digital storefronts built to generate business leads and establish market trust." },
  { title: "Corporate Websites", desc: "High-level corporate portals with institutional governance, investor relations, and brand polish." },
  { title: "Church Websites", desc: "Ministry platforms featuring sermon archives, event calendars, and secure giving integrations." },
  { title: "School Websites", desc: "Educational platforms featuring admissions portals, term announcements, and staff directories." },
  { title: "Event Planner Websites", desc: "Portfolio-first platforms with booking enquiry funnels and instant WhatsApp routing." },
  { title: "Real Estate Websites", desc: "Property listing catalogues, neighbourhood guides, and buyer inquiry routing." },
  { title: "E-commerce Websites", desc: "High-converting online stores with payment gateways, carts, and order notifications." },
  { title: "Portfolio Websites", desc: "Curated personal and agency showcases demonstrating creative mastery and credibility." },
  { title: "Landing Pages", desc: "High-intent single-page campaign funnels optimized for maximum conversion and ad performance." },
  { title: "Web Applications", desc: "Dynamic, authenticated web applications with custom database workflows and user dashboards." }
];

const FAQS = [
  {
    question: "Do you design websites for businesses in Abuja?",
    answer: "Yes. Uchetech Studios provides website design services for businesses and organizations in Abuja and can also work with clients in other locations across Nigeria and globally."
  },
  {
    question: "How long does a professional website design project take?",
    answer: "Most standard business websites take 2 to 4 weeks, while larger corporate or custom web platforms take 4 to 8 weeks depending on specifications and content readiness."
  },
  {
    question: "Will my website be mobile-responsive and SEO-friendly?",
    answer: "Every website we engineer is built mobile-first, passes Google Core Web Vitals, includes semantic HTML markup, and comes pre-configured with on-page SEO meta tags and structured schema."
  },
  {
    question: "Can I manage and update content on my website after launch?",
    answer: "Yes. We build clean, intuitive management workflows and provide walkthrough training so your team can effortlessly publish updates, articles, and product changes."
  }
];

export const WebDesignAbuja = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Web Design Abuja | Professional Website Design Company"
        description="Looking for a professional web design company in Abuja? Uchetech Studios creates modern, responsive and strategically designed websites for businesses, organizations, and entrepreneurs."
        keywords="Web Design Abuja, Website Designer in Abuja, Web Design Company Nigeria, Responsive Web Design Abuja, Corporate Website Design Abuja"
        url="https://www.uchetechstudiosng.com.ng/web-design-abuja"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Web Design Abuja", url: "/web-design-abuja" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Web Design Abuja",
          description: "Professional, responsive, and SEO-friendly website design services in Abuja, Nigeria.",
          serviceType: "Website Design",
          areaServed: "Abuja, Nigeria"
        }}
      />

      {/* Hero Header */}
      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 relative z-10 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Sparkles size={14} /> Premier Web Design Agency in Abuja
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Professional Web Design in Abuja
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
            Looking for a professional web design company in Abuja? Uchetech Studios creates modern, responsive and strategically designed websites for businesses, organizations, entrepreneurs and professionals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link 
              to="/contact" 
              id="cta-web-design-start"
              className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl hover:shadow-brand-red/30"
            >
              Start Your Project
            </Link>
            <Link 
              to="/portfolio" 
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all"
            >
              Explore Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Strategic Approach */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Our Core Philosophy</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900 mb-6">
                Websites Built for Real Business Performance, Not Just Aesthetics
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Your website is often the first interaction a potential customer has with your business. We approach web design as more than simply putting information on a page. We combine design, usability, SEO, performance and conversion strategy to create websites that look professional and help your business achieve its goals.
              </p>
              <div className="space-y-3">
                {[
                  "Mobile-first responsive architecture across all screen sizes",
                  "Fast page load speeds optimized for Nigerian network speeds",
                  "Engineered conversion funnels with instant contact loops",
                  "Native on-page SEO ensuring your brand ranks on Google"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-brand-red shrink-0" />
                    <span className="text-sm font-semibold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Who This Service Is For:</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="p-3 bg-gray-50 rounded-xl"><strong>Growing SMEs:</strong> Needing a credible digital headquarters that converts cold traffic into customers.</li>
                <li className="p-3 bg-gray-50 rounded-xl"><strong>Institutions & Corporates:</strong> Requiring compliant, secure, and authoritative digital presence.</li>
                <li className="p-3 bg-gray-50 rounded-xl"><strong>Churches & Schools:</strong> Needing specialized giving, live stream, or student admissions portals.</li>
                <li className="p-3 bg-gray-50 rounded-xl"><strong>Event & Creative Businesses:</strong> Requiring high-impact visual portfolio showcases.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Complete Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900">
              Web Design Solutions Tailored to Your Industry
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS.map((sol, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-brand-red/50 hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-brand-red font-black text-sm mb-4">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{sol.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{sol.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Linking Topic Cluster */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-8 text-center text-white">
            Explore Industry-Specific Web Solutions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            <Link to="/industries/churches" className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors">
              Churches
            </Link>
            <Link to="/industries/schools" className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors">
              Schools
            </Link>
            <Link to="/industries/event-planners" className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors">
              Event Planners
            </Link>
            <Link to="/industries/real-estate" className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors">
              Real Estate
            </Link>
            <Link to="/industries/smes" className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors">
              SMEs
            </Link>
            <Link to="/industries/ecommerce" className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors">
              E-commerce
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">FAQ</span>
            <h2 className="text-3xl font-black text-gray-900">Web Design Abuja FAQs</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
                <h3 className="text-base font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gray-50 border-t border-gray-200 text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-gray-900 mb-4">
            Ready to build a better digital solution?
          </h2>
          <p className="text-gray-600 mb-8">
            Let's discuss your project and determine the right next step for your business.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl transition-all"
          >
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Palette, Layers, Sparkles, Image as ImageIcon } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Logo Design", desc: "Memorable, versatile, and vector-perfect logos representing your core values." },
  { title: "Brand Identity", desc: "Comprehensive visual identity suites including color schemes and typography systems." },
  { title: "Brand Guidelines", desc: "Rigorous brand books outlining spacing, rules, do's, and don'ts for team consistency." },
  { title: "Business Cards", desc: "Executive business stationery engineered for physical and digital networking." },
  { title: "Flyers & Posters", desc: "High-impact promotional marketing collateral designed for print and digital ads." },
  { title: "Social Media Graphics", desc: "Cohesive Instagram, LinkedIn, and X post templates maintaining brand polish." },
  { title: "Marketing Materials", desc: "Banners, brochures, pitch decks, and catalogs that drive commercial conversion." },
  { title: "Corporate Identity", desc: "Letterheads, envelopes, badges, and company profile documents." },
  { title: "Presentation Designs", desc: "Investor-ready slide decks with clear storytelling and data visualization." },
  { title: "Promotional Graphics", desc: "Seasonal campaign graphics, launch banners, and promotional assets." },
  { title: "Event Branding", desc: "Roll-up banners, backdrops, stage designs, tickets, and souvenir branding." },
  { title: "Print-Ready Designs", desc: "High-resolution CMYK print files formatted with bleed marks for zero print errors." }
];

const FAQS = [
  {
    question: "Do you provide branding services in Abuja?",
    answer: "Yes. Uchetech Studios provides complete branding, logo design, visual identity systems, and marketing graphic design services for businesses in Abuja and across Nigeria."
  },
  {
    question: "What is included in a complete brand identity package?",
    answer: "Our standard brand packages include primary and secondary logo marks, color hierarchy, typography pairings, brand guideline manuals, social media starter kits, and business stationery."
  },
  {
    question: "What formats do you provide for logos and graphics?",
    answer: "You receive all industry-standard vector and raster formats (AI, EPS, SVG, PDF, high-res PNG with transparent backgrounds, and JPG)."
  }
];

export const BrandingGraphicDesignAbuja = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Branding & Graphic Design Abuja | Logo & Brand Identity"
        description="Your brand is more than a logo. Uchetech Studios helps businesses develop professional visual identities that communicate who they are and how they want to be perceived."
        keywords="Branding Abuja, Graphic Design Abuja, Logo Designer Abuja, Corporate Identity Nigeria, Brand Guidelines Abuja"
        url="https://www.uchetechstudiosng.com.ng/branding-graphic-design-abuja"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Branding & Graphic Design Abuja", url: "/branding-graphic-design-abuja" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Branding & Graphic Design Abuja",
          description: "Professional visual identities, logo design, and marketing collateral in Abuja, Nigeria.",
          serviceType: "Branding and Graphic Design",
          areaServed: "Abuja, Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Palette size={14} /> Brand Identity & Strategic Design in Abuja
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Branding & Graphic Design Services in Abuja
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Your brand is more than a logo. Uchetech Studios helps businesses develop professional visual identities that communicate who they are and how they want to be perceived. From logo design to complete brand identity systems and marketing materials, we help businesses create a consistent and recognizable presence.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Start Your Project
            </Link>
            <Link to="/portfolio" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              View Brand Work
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Complete Brand & Visual Identity Solutions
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
          <h2 className="text-3xl font-black mb-4">Ready to build a better digital solution?</h2>
          <p className="text-gray-400 mb-8">Let's discuss your project and determine the right next step.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

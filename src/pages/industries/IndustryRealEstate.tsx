import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, CheckCircle2, ArrowRight, MapPin, Search, Key, Building } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Property Listings", desc: "Structured directories for residential, commercial, short-let, and land offerings." },
  { title: "Property Search & Filters", desc: "Filter by location, price range, bedrooms, property type, and title verification." },
  { title: "Property Categories", desc: "For Sale, For Rent, Off-Plan Developments, and Joint Venture investment portals." },
  { title: "Image & Video Galleries", desc: "High-resolution floor plans, architectural 3D renders, and virtual video walk-throughs." },
  { title: "Agent & Broker Profiles", desc: "Individual realtor contact cards with assigned active listings and client reviews." },
  { title: "Enquiry & Inspection Forms", desc: "Automated booking forms for scheduling physical and virtual property inspections." },
  { title: "WhatsApp Integration", desc: "One-click WhatsApp chat pre-filled with the exact property ID and title." },
  { title: "Location Information", desc: "Neighbourhood amenities, proximity to landmarks, schools, and infrastructure." },
  { title: "Lead Capture & CRM", desc: "Buyer and investor qualification funnels syncing inquiries directly to agents." },
  { title: "Property Management Features", desc: "Tenant portal integrations and landlord reporting dashboards." }
];

const FAQS = [
  {
    question: "Can property buyers schedule site inspections directly on the website?",
    answer: "Yes. Every listing features a dedicated inspection scheduler allowing buyers to pick dates and times, which automatically notifies the assigned sales agent."
  },
  {
    question: "Can we add new properties easily without technical help?",
    answer: "Yes. We build an intuitive property management dashboard where you can upload photos, set prices, select features, and mark properties as Sold or Available in seconds."
  },
  {
    question: "How does the WhatsApp property inquiry feature work?",
    answer: "When a visitor clicks 'Inquire on WhatsApp' on any property page, it opens WhatsApp with a pre-filled message including the property title, reference code, and URL."
  }
];

export const IndustryRealEstate = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Real Estate Website Design & Digital Solutions | Uchetech Studios"
        description="We create professional digital platforms for real estate companies, agents, developers and property businesses in Abuja and across Nigeria."
        keywords="Real Estate Website Design Nigeria, Property Listing Portal Abuja, Real Estate Developer Website, Realtor Web Design Nigeria"
        url="https://www.uchetechstudiosng.com.ng/industries/real-estate"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: "Real Estate", url: "/industries/real-estate" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Real Estate Website Design & Digital Solutions",
          description: "Property listing portals, real estate search engines, and agent websites in Nigeria.",
          serviceType: "Real Estate Web Development",
          areaServed: "Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <HomeIcon size={14} /> Real Estate & Property Technology
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Real Estate Website Design & Digital Solutions
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            We create professional digital platforms for real estate companies, agents, developers and property businesses.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Discuss Real Estate Project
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
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Real Estate Features</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Complete Digital Capabilities for Property Businesses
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
          <h2 className="text-3xl font-black mb-4">Ready to showcase your property portfolio?</h2>
          <p className="text-gray-400 mb-8">Let's build a modern real estate platform that attracts qualified buyers and investors.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

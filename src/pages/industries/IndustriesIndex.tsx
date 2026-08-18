import React from 'react';
import { Link } from 'react-router-dom';
import { Church, GraduationCap, Calendar, Home as HomeIcon, Briefcase, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '../../components/SEO';

const INDUSTRIES = [
  {
    id: "churches",
    name: "Churches & Ministries",
    path: "/industries/churches",
    icon: Church,
    tagline: "Church Website Design & Digital Solutions",
    description: "Digital platforms for communicating with members, sharing sermons, promoting events, and receiving online donations securely."
  },
  {
    id: "schools",
    name: "Schools & Educational Institutions",
    path: "/industries/schools",
    icon: GraduationCap,
    tagline: "School Website Design & Digital Solutions",
    description: "Admissions portals, online application forms, student result systems, and structured parent communication hubs."
  },
  {
    id: "event-planners",
    name: "Event Planners & Managers",
    path: "/industries/event-planners",
    icon: Calendar,
    tagline: "Websites & Digital Solutions for Event Planners",
    description: "Showcase luxury event portfolios, automate booking enquiries, and route leads instantly to WhatsApp."
  },
  {
    id: "real-estate",
    name: "Real Estate & Developers",
    path: "/industries/real-estate",
    icon: HomeIcon,
    tagline: "Real Estate Website Design & Digital Solutions",
    description: "Property listing engines, search filters, agent directories, virtual tour galleries, and buyer inquiry routing."
  },
  {
    id: "smes",
    name: "Small & Medium Businesses",
    path: "/industries/smes",
    icon: Briefcase,
    tagline: "Digital Solutions for Small & Medium Businesses",
    description: "Right-sized business technology: credible websites, CRM, inventory tracking, and payment systems built for sustainable scale."
  },
  {
    id: "ecommerce",
    name: "E-commerce & Retail Stores",
    path: "/industries/ecommerce",
    icon: ShoppingBag,
    tagline: "E-commerce Website Design & Development",
    description: "High-converting online stores with shopping carts, payment gateway integration, WhatsApp ordering, and inventory management."
  }
];

export const IndustriesIndex = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Industries We Serve | Tailored Digital Solutions Nigeria"
        description="Explore industry-tailored websites and digital solutions by Uchetech Studios for Churches, Schools, Event Planners, Real Estate, SMEs, and E-commerce."
        keywords="Industry Digital Solutions, Church Websites Nigeria, School Portals Nigeria, Event Planner CRM, Real Estate Websites Abuja, SME Solutions Nigeria"
        url="https://www.uchetechstudiosng.com.ng/industries"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" }
        ]}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-4">
            Vertical Expertise
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Tailored Digital Solutions for Core Industries
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Every sector has unique workflows and operational challenges. We engineer purpose-built websites, software, and brand systems configured around the exact demands of your industry.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div key={ind.id} className="p-8 rounded-3xl border border-gray-200 bg-gray-50/50 hover:bg-white hover:border-brand-red/40 hover:shadow-xl transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-brand-red mb-6 shadow-sm">
                      <Icon size={24} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{ind.name}</h2>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-red mb-4">{ind.tagline}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6">{ind.description}</p>
                  </div>

                  <Link 
                    to={ind.path} 
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand-dark hover:text-brand-red transition-colors pt-4 border-t border-gray-200"
                  >
                    Explore Industry Solutions <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

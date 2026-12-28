import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, Code2, Cpu, Palette, Bot, Briefcase, 
  ArrowRight, CheckCircle2, ShieldCheck, Zap 
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { Services } from '../components/Services';

const SERVICE_PILLARS = [
  {
    title: "Web Design in Abuja",
    slug: "/web-design-abuja",
    icon: Globe,
    tagline: "High-Converting Websites for Abuja Businesses",
    description: "Modern, mobile-first business websites engineered to establish authority and turn local visitors into paying customers.",
    highlights: ["Mobile-first responsive design", "Fast loading on Nigerian networks", "Built-in WhatsApp lead capture", "On-page SEO optimization"]
  },
  {
    title: "Web Development in Abuja",
    slug: "/web-development-abuja",
    icon: Code2,
    tagline: "Custom Web Applications & Portals",
    description: "Custom web applications, customer portals, API integrations, and database architectures engineered with high-performance frameworks.",
    highlights: ["HTML, CSS, JavaScript, WordPress, Wix, Framer and AI-assisted rapid prototyping", "Paystack/Flutterwave payments", "Interactive customer portals", "Rigorous database security"]
  },
  {
    title: "Landing Pages & SEO Basics in Abuja",
    slug: "/software-development-abuja",
    icon: Cpu,
    tagline: "Landing Pages, SEO Basics & Business Tools",
    description: "Focused landing pages, SEO basics, and simple business tools that help customers find you and enquire with confidence.",
    highlights: ["Landing pages for offers & launches", "SEO basics & Google visibility", "Contact & WhatsApp enquiry flows", "Automated background workflows"]
  },
  {
    title: "Branding & Graphic Design in Abuja",
    slug: "/branding-graphic-design-abuja",
    icon: Palette,
    tagline: "Strategic Brand Identity & Marketing Collateral",
    description: "Comprehensive visual identities, vector logos, executive brand guidelines, and print-ready marketing collateral.",
    highlights: ["Logo design & variations", "Color palettes & typography rules", "Social media graphic packages", "Print-ready CMYK collateral"]
  },
  {
    title: "AI Solutions for Businesses in Nigeria",
    slug: "/ai-solutions-nigeria",
    icon: Bot,
    tagline: "Practical AI & Intelligent Automation",
    description: "Practical generative AI adoption: intelligent WhatsApp chatbots, automated content pipelines, and administrative workflow enhancers.",
    highlights: ["24/7 WhatsApp & Web Chatbots", "AI content creation workflows", "Document data extraction", "Hands-on team AI workshops"]
  },
  {
    title: "Business & Technology Consulting in Abuja",
    slug: "/business-consulting-abuja",
    icon: Briefcase,
    tagline: "Strategic Advisory & MVP Planning",
    description: "6-stage strategic advisory for startups, SMEs, and organizations looking to digitize operations and choose the right tech stack.",
    highlights: ["Digital transformation audits", "Startup MVP scoping & planning", "Technology stack selection", "Process & SOP automation"]
  }
];

export const ServicesPage = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Our Services | Web Design, Software & AI Solutions Abuja"
        description="Explore Uchetech Studios' full-suite digital engineering services in Abuja and Nigeria: Web Design, Web Development, Software Engineering, Branding, AI Solutions, and Consulting."
        keywords="Web Design Abuja, Web Development Abuja, Software Development Nigeria, Branding Abuja, AI Solutions Nigeria, Business Consulting Abuja"
        url="https://www.uchetechstudiosng.com.ng/services"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" }
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            Engineered For Scale & Authority
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Digital Engineering & Creative Services
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            We don't build generic templates. We engineer high-performance websites, custom software, distinctive brand identities, and practical AI solutions configured for Nigerian and global businesses.
          </p>
        </div>
      </section>

      {/* 6 Core Pillars Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Service Directory</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Explore Our Core Capabilities
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICE_PILLARS.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div 
                  key={idx} 
                  className="p-8 rounded-3xl border border-gray-200 bg-gray-50/50 hover:bg-white hover:border-brand-red/40 hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-brand-red mb-6 shadow-sm">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{srv.title}</h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-red mb-4">{srv.tagline}</p>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6">{srv.description}</p>
                    
                    <ul className="space-y-2 mb-6">
                      {srv.highlights.map((hl, hIdx) => (
                        <li key={hIdx} className="flex items-center gap-2 text-xs text-gray-700">
                          <CheckCircle2 size={13} className="text-brand-red shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link 
                    to={srv.slug} 
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand-dark hover:text-brand-red transition-colors pt-4 border-t border-gray-200"
                  >
                    View Full Details <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Pricing</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Clear Starting Prices</h2>
            <p className="text-gray-600 mt-4">Final quote depends on scope. Payment plans available.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl border border-gray-200 bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Business Website (up to 5 pages)</h3>
              <p className="text-3xl font-black text-gray-900 mb-4">from ₦300,000 / $200</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">A professional business website that helps customers find you, trust you, and enquire.</p>
              <a href="https://wa.me/2347040996704" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand-red">Start on WhatsApp <ArrowRight size={14} /></a>
            </div>
            <div className="p-8 rounded-3xl border border-gray-200 bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Landing Page</h3>
              <p className="text-3xl font-black text-gray-900 mb-4">from ₦100,000 / $70</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">A focused one-page site for an offer, launch, or campaign.</p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand-red">Get a Quote <ArrowRight size={14} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Original Feature Component */}
      <Services />
    </div>
  );
};

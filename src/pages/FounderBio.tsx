import React from 'react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Code, 
  Layout, 
  Sparkles, 
  Layers, 
  Globe, 
  Award, 
  CheckCircle, 
  Mail, 
  Phone, 
  Github, 
  Facebook, 
  Instagram,
  Terminal,
  Cpu
} from 'lucide-react';
import { USER_INFO, TOOLS } from '../constants';

export const FounderBio = () => {
  const structuredPersonSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.uchetechstudiosng.com.ng/about/ikechukwu-uche-jemimah/#person",
    "name": "Ikechukwu Uche Jemimah",
    "alternateName": ["Ikechukwu Jemimah", "Engr. Ikechukwu Uche Jemimah"],
    "jobTitle": "Founder & Lead Software Developer",
    "worksFor": {
      "@type": "Organization",
      "@id": "https://www.uchetechstudiosng.com.ng/#organization",
      "name": "Uchetech Studiosng",
      "url": "https://www.uchetechstudiosng.com.ng",
      "logo": "https://www.uchetechstudiosng.com.ng/logo.png"
    },
    "description": "Ikechukwu Uche Jemimah is the founder and lead software developer of Uchetech Studiosng, specializing in custom software development, web engineering, brand identity systems, and practical AI solutions for businesses in Abuja and across Nigeria.",
    "url": "https://www.uchetechstudiosng.com.ng/about/ikechukwu-uche-jemimah",
    "image": "https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg",
    "sameAs": [
      "https://x.com/UchetechStudios",
      "https://www.facebook.com/ikechukwu.uchejeminah",
      "https://www.instagram.com/uchetech_studiosng?igsh=MXkxbXhjZmE2d2ZtMw==",
      "https://github.com/uchetechstudios"
    ],
    "knowsAbout": [
      "Web Design",
      "Web Development",
      "Custom Software Development",
      "Brand Identity & Graphic Design",
      "Artificial Intelligence Solutions",
      "Business Technology Systems"
    ]
  };

  return (
    <div className="pt-32 pb-24 bg-white text-gray-900">
      <SEO 
        title="Ikechukwu Uche Jemimah | Founder & Lead Software Developer | Uchetech Studiosng"
        description="Official professional biography of Ikechukwu Uche Jemimah, Founder and Lead Software Developer of Uchetech Studiosng in Abuja, Nigeria. Specializing in web design, software development, branding, and practical AI solutions."
        keywords="Ikechukwu Uche Jemimah, Founder Uchetech Studios, Lead Software Developer Abuja, Web Designer Abuja, Software Engineer Nigeria, Uchetech Studiosng"
        url="https://www.uchetechstudiosng.com.ng/about/ikechukwu-uche-jemimah"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
          { name: "Ikechukwu Uche Jemimah", url: "/about/ikechukwu-uche-jemimah" }
        ]}
        customSchema={structuredPersonSchema}
      />

      {/* Hero Header */}
      <section className="py-16 md:py-24 bg-brand-light border-b border-gray-100 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            {/* Founder Image */}
            <div className="w-full sm:w-80 md:w-96 lg:w-[420px] shrink-0">
              <div className="aspect-[4/5] rounded-[36px] overflow-hidden shadow-2xl relative border-4 border-white bg-gray-100">
                <img 
                  src="https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg" 
                  alt="Ikechukwu Uche Jemimah" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Founder Identity & Headline */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-dark text-white text-xs font-black uppercase tracking-widest mb-6">
                <Terminal size={14} className="text-brand-primary" /> Professional Biography
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 leading-tight mb-4">
                Ikechukwu Uche Jemimah
              </h1>
              <p className="text-lg sm:text-xl font-bold text-brand-primary mb-6">
                Founder & Lead Software Developer at Uchetech Studiosng
              </p>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mb-8 font-sans">
                Ikechukwu Uche Jemimah is the founder and lead software developer of Uchetech Studiosng. 
                With over 7 years of professional experience across digital engineering, brand identity architecture, 
                and software system development, Ikechukwu leads technology design and product delivery for businesses, 
                organizations, and ambitious institutions across Nigeria.
              </p>

              {/* Social & Contact Direct Links */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-2 px-8 py-4 bg-brand-dark text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-brand-red transition-all shadow-xl hover:shadow-brand-dark/20"
                >
                  <Mail size={16} /> Work With Ikechukwu
                </Link>
                <a 
                  href="https://github.com/uchetechstudios" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 bg-white border border-gray-200 text-gray-800 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm"
                >
                  <Github size={16} /> GitHub Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Professional Roles & Philosophy */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-brand-primary block mb-3">
                Role & Leadership
              </span>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-6">
                Bridging Software Engineering and Strategic Visual Identity
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                As the Founder and Lead Software Developer of Uchetech Studiosng, Ikechukwu Uche Jemimah directs the agency's dual discipline: fusing robust software engineering with high-end visual design.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Under Ikechukwu's technical leadership, Uchetech Studiosng has delivered over 150 digital projects spanning custom business software, corporate web portals, e-commerce architectures, school systems, and practical artificial intelligence automations for Nigerian small-and-medium enterprises (SMEs) and corporate organizations.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Award className="text-brand-primary" size={20} /> Core Technical Competencies
              </h3>
              <ul className="space-y-4 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-primary shrink-0 mt-0.5" />
                  <span><strong>Full-Stack Web & Software Engineering:</strong> Building responsive, high-performance web applications, API integrations, and database architectures.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-primary shrink-0 mt-0.5" />
                  <span><strong>Cross-Platform Systems:</strong> Developing local-network tools, CRM systems, and desktop/cloud software suites.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-primary shrink-0 mt-0.5" />
                  <span><strong>Brand Identity & Visual Engineering:</strong> Designing authoritative brand marks, complete corporate identity guidelines, and vector design assets.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-primary shrink-0 mt-0.5" />
                  <span><strong>Practical AI Solutions:</strong> Deploying intelligent WhatsApp chatbots, automated customer routing workflows, and generative AI productivity tools.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Detailed Biography Text */}
          <div className="p-8 md:p-12 bg-brand-light rounded-[32px] border border-gray-200">
            <h3 className="text-2xl font-black text-gray-900 mb-6">
              Background & Professional Journey
            </h3>
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                Ikechukwu Uche Jemimah established Uchetech Studiosng with the conviction that digital solutions in Nigeria should be engineered for concrete business outcomes rather than superficial appearances. With deep proficiencies in modern web standards, user experience architecture, and secure data handling, Ikechukwu personally architects core software systems and oversees project quality.
              </p>
              <p>
                Beyond client projects, Ikechukwu actively leads product development on proprietary software applications including specialized CRM tools for event managers and community organizers. Through Uchetech Academy, Ikechukwu also provides practical technology instruction in web development, graphic design, and artificial intelligence tools for aspiring developers and business professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Directed by Founder */}
      <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-black uppercase tracking-widest text-brand-primary block mb-3">
              Agency Capabilities Under Ikechukwu's Direction
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Comprehensive Digital & Technology Services
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/web-design-abuja" className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-brand-primary hover:shadow-lg transition-all">
              <Layout className="text-brand-primary mb-4" size={28} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Web Design Abuja</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Modern, mobile-responsive, and conversion-focused websites engineered for local businesses and organizations.</p>
            </Link>

            <Link to="/web-development-abuja" className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-brand-primary hover:shadow-lg transition-all">
              <Code className="text-brand-primary mb-4" size={28} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Web Development Abuja</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Robust web applications, custom API integrations, and secure database-backed platforms.</p>
            </Link>

            <Link to="/software-development-abuja" className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-brand-primary hover:shadow-lg transition-all">
              <Cpu className="text-brand-primary mb-4" size={28} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Software Development</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Bespoke management portals, automated intake funnels, and tailored business workflow solutions.</p>
            </Link>

            <Link to="/branding-graphic-design-abuja" className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-brand-primary hover:shadow-lg transition-all">
              <Layers className="text-brand-primary mb-4" size={28} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Branding & Graphic Design</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Complete corporate identity systems, vector logos, typography manuals, and marketing assets.</p>
            </Link>

            <Link to="/ai-solutions-nigeria" className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-brand-primary hover:shadow-lg transition-all">
              <Sparkles className="text-brand-primary mb-4" size={28} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">AI Solutions Nigeria</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Practical AI integrations, automated customer service routing, and productivity pipelines.</p>
            </Link>

            <Link to="/business-consulting-abuja" className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-brand-primary hover:shadow-lg transition-all">
              <Globe className="text-brand-primary mb-4" size={28} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Business Technology Advisory</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Strategic technology advisory, digital product roadmap planning, and modernization consulting.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="p-10 md:p-16 bg-brand-dark text-white rounded-[40px] shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              Connect With Ikechukwu Uche Jemimah
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto text-base">
              Ready to collaborate on a new website, custom software application, or enterprise digital transformation? Let's discuss your project.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand-primary hover:bg-emerald-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl"
              >
                Schedule a Consultation <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all border border-white/15"
              >
                Explore Uchetech Studiosng
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

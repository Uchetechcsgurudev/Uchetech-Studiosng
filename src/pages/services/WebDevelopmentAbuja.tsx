import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Code, Terminal, Database, Server, Cpu, ShieldCheck } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Business Websites", desc: "Fast, reliable, and scalable web architectures built with modern frameworks." },
  { title: "Custom Web Applications", desc: "Tailored full-stack applications solving specific organizational workflows." },
  { title: "Customer Portals", desc: "Secure, authenticated client dashboards for billing, documents, and support." },
  { title: "Admin Dashboards", desc: "Role-based administrative tools for monitoring metrics, data, and user actions." },
  { title: "Booking Platforms", desc: "Automated reservation systems with calendar synchronization and instant alerts." },
  { title: "E-commerce Platforms", desc: "Full-scale digital commerce systems with cart management and inventory syncing." },
  { title: "CRM Systems", desc: "Integrated lead capture, client pipeline management, and follow-up engines." },
  { title: "Inventory Systems", desc: "Real-time stock tracking, catalog updates, and order fulfillment systems." },
  { title: "Payment-Enabled Websites", desc: "Direct payment gateway integrations for debit cards, bank transfers, and USSD." },
  { title: "Content Management Systems", desc: "Intuitive headless and decoupled CMS setups for effortless publishing." },
  { title: "Internal Business Tools", desc: "Custom operational software eliminating spreadsheet bottlenecks." },
  { title: "API-Powered Applications", desc: "Seamless third-party API integrations, webhooks, and real-time data loops." }
];

const FAQS = [
  {
    question: "What is the difference between web design and web development?",
    answer: "Web design focuses on the visual layout, branding, user experience (UI/UX), and content flow. Web development focuses on the underlying code, databases, authentication, business logic, integrations, and server architecture."
  },
  {
    question: "Do you build custom web applications in Abuja?",
    answer: "Yes. Uchetech Studios builds custom web apps using modern technologies like React, TypeScript, Node.js, and cloud database systems tailored to client specifications."
  },
  {
    question: "Can you integrate local Nigerian payment systems?",
    answer: "Yes. We integrate verified payment gateways including Paystack, Flutterwave, and direct bank settlement APIs."
  }
];

export const WebDevelopmentAbuja = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Web Development Abuja | Professional Web Development Services"
        description="A beautiful website is important. A website that actually works is even more important. Uchetech Studios provides professional web development services in Abuja."
        keywords="Web Development Abuja, Custom Web Applications Abuja, Full Stack Developer Nigeria, API Integration Abuja, Web Developer Abuja"
        url="https://www.uchetechstudiosng.com.ng/web-development-abuja"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Web Development Abuja", url: "/web-development-abuja" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Web Development Abuja",
          description: "Professional web development and custom web application engineering in Abuja, Nigeria.",
          serviceType: "Web Development",
          areaServed: "Abuja, Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Code size={14} /> Full-Stack Engineering & Web Development
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Web Development Services in Abuja
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            A beautiful website is important. A website that actually works is even more important. Uchetech Studios provides professional web development services in Abuja, building functional websites, web applications and digital platforms for businesses and organizations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Start Your Project
            </Link>
            <Link to="/software-development-abuja" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              Custom Software
            </Link>
          </div>
        </div>
      </section>

      {/* Engineering Process */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Engineered Execution</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Our 7-Step Development Lifecycle
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", desc: "Deep technical & business requirement gathering." },
              { step: "02", title: "Planning", desc: "Database schemas, API architectures, and sprint roadmap." },
              { step: "03", title: "UI/UX Design", desc: "High-fidelity wireframes and interactive prototypes." },
              { step: "04", title: "Development", desc: "Clean, type-safe, and modular codebase implementation." },
              { step: "05", title: "Testing", desc: "Cross-device validation, security audits, and QA." },
              { step: "06", title: "Deployment", desc: "Automated CI/CD pipelines on global CDN infrastructure." },
              { step: "07", title: "Continuous Iteration", desc: "Performance tuning and scaling with business growth." }
            ].map((st, idx) => (
              <div key={idx} className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <span className="text-xs font-mono font-bold text-brand-red mb-2 block">{st.step}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{st.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Service Breakdown</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Web Development Solutions We Deliver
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

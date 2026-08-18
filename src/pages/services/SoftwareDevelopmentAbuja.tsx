import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Layers, Workflow, Database, ShieldCheck, Cpu } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "CRM Systems", desc: "Tailored customer relationship management platforms configured around your specific sales pipelines." },
  { title: "Inventory Management", desc: "Automated warehouse and stock control systems with multi-branch synchronization." },
  { title: "POS Systems", desc: "Modern point-of-sale software for retail, hospitality, and service businesses." },
  { title: "Booking Systems", desc: "Intelligent scheduling and resource management systems with calendar triggers." },
  { title: "School Management Platforms", desc: "Complete administrative portals for student grades, attendance, fees, and parental portals." },
  { title: "Business Dashboards", desc: "Executive KPI visualizers aggregating financial, operational, and sales metrics." },
  { title: "Customer Management Systems", desc: "Self-service client platforms for tracking tickets, contracts, and communication history." },
  { title: "Internal Business Tools", desc: "Proprietary internal systems removing reliance on fragile spreadsheets." },
  { title: "Automation Systems", desc: "Event-driven background processes handling invoice generation and alerts automatically." },
  { title: "Data Management Platforms", desc: "Secure cloud database repositories with role-based permission access." },
  { title: "E-commerce Systems", desc: "B2B and B2C bespoke transactional engines with ERP connectors." },
  { title: "Custom Web Applications", desc: "High-performance software systems accessible securely from any browser." }
];

const FAQS = [
  {
    question: "Can you build software tailored specifically for my business?",
    answer: "Yes. Uchetech Studios specializes in custom software development designed around your exact operational workflows rather than forcing you into rigid off-the-shelf software."
  },
  {
    question: "How do you ensure data security and integrity?",
    answer: "We implement industry-standard encryption, role-based access control (RBAC), secure authentication protocols, and regular cloud backups."
  },
  {
    question: "What is your development approach?",
    answer: "We follow an agile roadmap: problem definition, workflow mapping, feature prioritization, iterative sprint development, QA testing, deployment, and ongoing refinement."
  }
];

export const SoftwareDevelopmentAbuja = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Custom Software Development Abuja | Business Software Solutions"
        description="Uchetech Studios develops custom software solutions in Abuja designed around the way your organization actually works. Build custom CRM, inventory, and automation systems."
        keywords="Software Development Abuja, Custom Software Nigeria, Business Automation Abuja, CRM Development Nigeria, School Portal Development"
        url="https://www.uchetechstudiosng.com.ng/software-development-abuja"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Software Development Abuja", url: "/software-development-abuja" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Custom Software Development Abuja",
          description: "Bespoke business software, CRM systems, and workflow automation in Abuja, Nigeria.",
          serviceType: "Software Development",
          areaServed: "Abuja, Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Cpu size={14} /> Custom Software Engineering in Abuja
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Custom Software Development in Abuja
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Every business has unique processes. Sometimes an off-the-shelf application simply isn't enough. Uchetech Studios develops custom software solutions in Abuja designed around the way your organization actually works.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Start Your Project
            </Link>
            <Link to="/#current-build" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              Current Build: Event CRM
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Custom Systems</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Software Solutions Designed Around Your Workflow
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

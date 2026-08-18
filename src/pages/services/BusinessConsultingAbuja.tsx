import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Briefcase, TrendingUp, Lightbulb, Compass, Target } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "Digital Transformation", desc: "Systematic auditing of manual bottlenecks and structured roadmap to digitize operations." },
  { title: "Website Strategy", desc: "Architecture, content mapping, and technical specifications designed to drive measurable ROI." },
  { title: "Business Automation", desc: "Identifying redundant manual tasks and setting up dependable software integrations." },
  { title: "Technology Strategy", desc: "Unbiased technical stack evaluations ensuring scalable, future-proof software choices." },
  { title: "Digital Product Planning", desc: "Product requirements documentation (PRDs), wireframing, and user flow definitions." },
  { title: "AI Adoption Advisory", desc: "Pragmatic assessment of where generative AI and automation can legitimately save costs." },
  { title: "Online Business Strategy", desc: "Funnel design, customer acquisition mapping, and conversion rate optimization." },
  { title: "Process Improvement", desc: "Streamlining inter-departmental handoffs, inventory flows, and client communications." },
  { title: "Business Systems", desc: "Standard operating procedure (SOP) documentation paired with software execution." },
  { title: "Startup Ideas & MVP Planning", desc: "Lean minimum viable product scoping to test business hypotheses rapidly." }
];

const FAQS = [
  {
    question: "How does business and technology consulting work at Uchetech Studios?",
    answer: "Sometimes the biggest challenge isn't building the solution—it's knowing what solution to build. We help clients evaluate ideas, identify opportunities, and determine practical technology solutions for their businesses through structured discovery sessions."
  },
  {
    question: "Who is this consulting service ideal for?",
    answer: "Entrepreneurs launching new ventures, established SMEs looking to digitize their operations, and organizations needing unbiased technical direction before committing to heavy software development."
  },
  {
    question: "Do you help with MVP planning for startups?",
    answer: "Yes. We help founders strip away feature bloat, define the core value proposition, architect the database and technical stack, and map out a lean development sprint."
  }
];

export const BusinessConsultingAbuja = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Business & Technology Consulting Abuja | Uchetech Studios"
        description="Sometimes the biggest challenge isn't building the solution. It's knowing what solution to build. Uchetech Studios provides business and technology consulting in Abuja."
        keywords="Business Consulting Abuja, Technology Consulting Nigeria, Digital Strategy Abuja, MVP Planning Nigeria, SME Consulting Abuja"
        url="https://www.uchetechstudiosng.com.ng/business-consulting-abuja"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Business Consulting Abuja", url: "/business-consulting-abuja" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "Business & Technology Consulting Abuja",
          description: "Digital strategy, technology consulting, and process improvement for businesses in Abuja, Nigeria.",
          serviceType: "Business Consulting",
          areaServed: "Abuja, Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Briefcase size={14} /> Strategic Technology & Business Advisory
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Business & Technology Consulting in Abuja
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Sometimes the biggest challenge isn't building the solution. It's knowing what solution to build. Uchetech Studios provides business and technology consulting for entrepreneurs, SMEs and organizations that need help making better digital decisions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Book a Strategy Session
            </Link>
            <Link to="/services" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* 6 Step Consulting Framework */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Consulting Framework</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Our 6-Stage Strategic Advisory Method
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Understand Current Situation", desc: "Comprehensive audit of existing tools, team workflows, and digital presence." },
              { step: "02", title: "Identify Opportunity", desc: "Locating high-leverage revenue drivers and operational cost reductions." },
              { step: "03", title: "Recommend Direction", desc: "Clear, unbiased strategic recommendations with realistic cost-benefit analyses." },
              { step: "04", title: "Define Solution", desc: "Detailed technical scope, wireframes, functional requirements, and architecture." },
              { step: "05", title: "Plan Implementation", desc: "Sprint roadmap, timeline milestones, and resource allocation." },
              { step: "06", title: "Measure & Improve", desc: "Post-launch analytics review and iterative performance tuning." }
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
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Focus Areas</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Consulting Capabilities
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

import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Bot, Sparkles, Cpu, Zap, MessageSquare, Workflow } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "AI Content Creation", desc: "Automated copy, social media pipelines, and multimodal creative assets tailored to your brand voice." },
  { title: "AI-Powered Business Tools", desc: "Custom software utilities embedding large language models to automate operational tasks." },
  { title: "AI Workflow Automation", desc: "Background processes integrating AI to parse emails, extract data, and trigger CRM updates." },
  { title: "AI Chatbots", desc: "Intelligent, context-aware 24/7 web and WhatsApp chatbots that qualify leads and answer client queries." },
  { title: "AI-Assisted Customer Service", desc: "Smart ticket classification, draft response generators, and sentiment analysis." },
  { title: "AI Training & Workshops", desc: "Hands-on corporate and SME masterclasses through Uchetech Academy for teams." },
  { title: "Prompt Engineering", desc: "Custom prompt libraries and system instructions fine-tuned for business operations." },
  { title: "AI Productivity Systems", desc: "Internal team setups replacing hours of manual administrative documentation." },
  { title: "AI Website Solutions", desc: "Dynamic on-site AI search, recommendation engines, and interactive generators." },
  { title: "AI-Powered Digital Products", desc: "End-to-end SaaS and specialized vertical tools engineered with generative AI backends." }
];

const FAQS = [
  {
    question: "Can you help my business in Nigeria implement AI practical solutions?",
    answer: "Yes. AI shouldn't be a buzzword. Uchetech Studios helps Nigerian businesses identify practical ways to use AI to save time, improve productivity, automate repetitive tasks, and create better customer experiences."
  },
  {
    question: "How can small businesses in Nigeria benefit from AI today?",
    answer: "SMEs can leverage AI for automated customer response loops on WhatsApp, instant marketing content creation, rapid market research, automated bookkeeping assistance, and lead qualification."
  },
  {
    question: "Do you build custom AI chatbots connected to my business data?",
    answer: "Yes. We build retrieval-augmented (RAG) chatbots and WhatsApp bots that answer client inquiries using your verified business catalog and FAQs."
  }
];

export const AISolutionsNigeria = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="AI Solutions Nigeria | Practical AI for Nigerian Businesses"
        description="Artificial intelligence is changing how businesses work. Uchetech Studios helps Nigerian businesses implement practical AI solutions for productivity, content, and automation."
        keywords="AI Solutions Nigeria, AI for Nigerian Businesses, AI Automation Abuja, WhatsApp AI Bot Nigeria, Prompt Engineering Nigeria"
        url="https://www.uchetechstudiosng.com.ng/ai-solutions-nigeria"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "AI Solutions Nigeria", url: "/ai-solutions-nigeria" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "AI Solutions Nigeria",
          description: "Practical Artificial Intelligence, automation, and chatbot solutions for businesses in Nigeria.",
          serviceType: "Artificial Intelligence Solutions",
          areaServed: "Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <Bot size={14} /> National AI Engineering & Adoption
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            Practical AI Solutions for Businesses in Nigeria
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Artificial intelligence is changing how businesses create content, communicate with customers and manage everyday work. But AI shouldn't simply be another buzzword. Uchetech Studios helps Nigerian businesses identify practical ways to use AI to save time, improve productivity, automate repetitive tasks and create better digital experiences.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Consult on AI Adoption
            </Link>
            <Link to="/academy" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              Uchetech Academy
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
              Practical AI Tools & Automation Systems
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

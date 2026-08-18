import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, CheckCircle2, ArrowRight, BookOpen, Users, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import { SEO } from '../../components/SEO';

const SOLUTIONS = [
  { title: "School Websites", desc: "Authoritative, modern school portals highlighting academic excellence, curriculum, and ethos." },
  { title: "Admissions Pages", desc: "Detailed breakdown of entry requirements, age criteria, tuition structures, and schedules." },
  { title: "Online Application Forms", desc: "Digital enrollment forms with document/passport upload and application fee collection." },
  { title: "Event Announcements", desc: "Term calendars, inter-house sports updates, PTA meeting schedules, and holiday notices." },
  { title: "School Portals", desc: "Role-restricted access for students, teachers, and school administrators." },
  { title: "Result Systems", desc: "Secure online term report card checking with scratch-card / pin verification or student login." },
  { title: "Staff Directories", desc: "Faculty profiles showcasing qualified educator credentials and leadership leadership." },
  { title: "News & Blog Systems", desc: "School press releases, student achievements, and educational newsletters." },
  { title: "Tuition Payment Integrations", desc: "Direct school fees payment through verified payment channels with instant receipts." }
];

const FAQS = [
  {
    question: "Can parents check their child's terminal report card online?",
    answer: "Yes. We build secure result-checking portals where parents and students enter their student ID/PIN to download or print verified PDF report cards."
  },
  {
    question: "Can we collect online admission application fees directly?",
    answer: "Yes. We integrate automated payment gateways allowing parents to submit admission forms and pay registration fees in a single streamlined process."
  },
  {
    question: "Can our staff update announcements without technical assistance?",
    answer: "Yes. We provide an intuitive administrative dashboard and step-by-step training so school staff can publish newsletters and update events easily."
  }
];

export const IndustrySchools = () => {
  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="School Website Design & Digital Solutions | Uchetech Studios"
        description="We build websites and digital platforms that help schools communicate with parents, students, staff and prospective students in Abuja and Nigeria."
        keywords="School Website Design Nigeria, School Portal Abuja, Student Result Checker Nigeria, School Admissions Portal, Nursery Primary Secondary Web Design"
        url="https://www.uchetechstudiosng.com.ng/industries/schools"
        type="service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: "Schools", url: "/industries/schools" }
        ]}
        faqs={FAQS}
        serviceSchema={{
          name: "School Website Design & Digital Solutions",
          description: "School portals, student result checkers, admission systems, and institutional websites in Nigeria.",
          serviceType: "School Digital Solutions",
          areaServed: "Nigeria"
        }}
      />

      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <GraduationCap size={14} /> Education & School Technology
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-8">
            School Website Design & Digital Solutions
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            We build websites and digital platforms that help schools communicate with parents, students, staff and prospective students.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              Discuss School Project
            </Link>
            <Link to="/software-development-abuja" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              School Software Systems
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Academic Platforms</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Complete School Digital Infrastructure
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
          <h2 className="text-3xl font-black mb-4">Ready to modernize your school's digital operations?</h2>
          <p className="text-gray-400 mb-8">Let's build a secure, modern platform tailored for your institution.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

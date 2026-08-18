import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Bot, Code, Palette, FileSpreadsheet, Headphones, Video, 
  ArrowRight, CheckCircle2, HelpCircle, Sparkles, GraduationCap, ShieldCheck 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';

const COURSES = [
  {
    id: "ai-content-creation",
    title: "AI-Driven Content Creation",
    icon: Bot,
    tagline: "Master Multimodal AI Production",
    duration: "4 Weeks",
    fee: "Affordable SME/Student Plan",
    description: "Learn how to use modern AI tools to create images, videos, written content, social media content and digital marketing materials.",
    outcomes: [
      "Generate high-converting marketing copy & sales funnels with LLMs",
      "Produce brand photography & visual assets using modern AI image tools",
      "Automate social media calendars and video script production",
      "Build custom prompt libraries fine-tuned for businesses"
    ]
  },
  {
    id: "vibe-coding",
    title: "Vibe Coding for Beginners",
    icon: Code,
    tagline: "Build Real Software With AI Guidance",
    duration: "6 Weeks",
    fee: "Hands-on Cohort",
    description: "Learn how to build websites and digital products using HTML, CSS, JavaScript and modern AI-assisted development tools.",
    outcomes: [
      "Understand core web fundamentals (HTML5, Tailwind CSS, JavaScript)",
      "Use AI coding assistants (Cursor, Claude, Copilot) to build real web apps",
      "Deploy interactive web projects live on global cloud hosting",
      "Connect databases and authentication without drowning in syntax"
    ]
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    icon: Palette,
    tagline: "Visual Identity & Marketing Graphics",
    duration: "6 Weeks",
    fee: "Practical Project Track",
    description: "Learn the fundamentals of graphic design and create professional marketing and branding materials.",
    outcomes: [
      "Master composition, color harmony, and typographic hierarchy",
      "Design logos, brand guidelines, and executive business cards",
      "Create high-converting social media creatives and promotional flyers",
      "Export print-ready CMYK assets and vector formats for real clients"
    ]
  },
  {
    id: "microsoft-office",
    title: "Microsoft Office",
    icon: FileSpreadsheet,
    tagline: "Essential Productivity & Data Analysis",
    duration: "4 Weeks",
    fee: "Foundational Skills Track",
    description: "Build practical skills in Microsoft Word, Excel, PowerPoint and other productivity tools.",
    outcomes: [
      "Master Excel formulas, pivot tables, data visualization, and financial models",
      "Format executive business proposals and documentation in Word",
      "Design compelling, animated corporate slide presentations in PowerPoint",
      "Streamline daily administrative workflows and data management"
    ]
  },
  {
    id: "virtual-assistance",
    title: "Virtual Assistance",
    icon: Headphones,
    tagline: "Global Remote Career Readiness",
    duration: "4 Weeks",
    fee: "Career Accelerator",
    description: "Learn the tools and workflows required to provide professional virtual assistance services.",
    outcomes: [
      "Executive calendar management, inbox zero, and client communication",
      "Project management software mastery (Notion, Trello, Asana, Slack)",
      "Travel coordination, research, and business data organization",
      "How to pitch, onboard, and retain international remote clients"
    ]
  },
  {
    id: "video-editing",
    title: "Video Editing",
    icon: Video,
    tagline: "Short-Form & Commercial Video Craft",
    duration: "5 Weeks",
    fee: "Creative Studio Track",
    description: "Learn practical video editing for social media, marketing and digital content.",
    outcomes: [
      "Master timeline pacing, cuts, transitions, and audio syncing",
      "Produce viral short-form videos for TikTok, Reels, and YouTube Shorts",
      "Color grading, motion graphics, and dynamic typography subtitles",
      "Workflow optimization using Premier Pro, CapCut, and DaVinci Resolve"
    ]
  }
];

const FAQS = [
  {
    question: "Do you train people in AI and technology?",
    answer: "Yes. Uchetech Academy is the learning arm of Uchetech Studios, providing practical, project-focused digital skills and technology training designed for immediate workplace application."
  },
  {
    question: "Are these courses suitable for complete beginners?",
    answer: "Yes! All our courses start with core foundations and build progressively with guided hands-on exercises, mentorship, and real-world projects."
  },
  {
    question: "Are the training sessions online or physical?",
    answer: "We offer interactive live online cohorts accessible anywhere in Nigeria, with dedicated project review sessions and community support."
  },
  {
    question: "Do students receive a certificate upon completion?",
    answer: "Yes. Students who successfully complete all course milestones and present their capstone project receive a verified Uchetech Academy Certificate of Completion."
  }
];

export const Academy = () => {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  return (
    <div className="bg-white min-h-screen pt-28 pb-24 text-gray-900">
      <SEO 
        title="Uchetech Academy | Practical Technology, AI & Digital Skills Training"
        description="Learn Technology. Create With AI. Build Digital Skills. Uchetech Academy provides practical digital skills, AI tools, coding, design, and productivity training."
        keywords="Uchetech Academy, AI Training Nigeria, Learn Web Development Abuja, Graphic Design Training Abuja, Virtual Assistant Course Nigeria, Vibe Coding"
        url="https://www.uchetechstudiosng.com.ng/academy"
        type="website"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Academy", url: "/academy" }
        ]}
        faqs={FAQS}
        customSchema={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "name": "Uchetech Academy",
          "url": "https://www.uchetechstudiosng.com.ng/academy",
          "description": "Practical Technology, AI & Digital Skills Training by Uchetech Studios."
        }}
      />

      {/* Hero Header */}
      <section className="bg-[#0a0a0a] text-white py-20 md:py-28 relative overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <GraduationCap size={14} /> Practical Tech & AI Training
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-4">
            Uchetech Academy
          </h1>

          <p className="text-sm md:text-base font-black uppercase tracking-[0.25em] text-brand-red mb-6">
            Learn Technology. Create With AI. Build Digital Skills.
          </p>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Uchetech Academy is the learning and training arm of Uchetech Studios. Our goal is to make practical technology and digital skills easier to understand and apply. Instead of focusing only on theory, our training emphasizes practical skills, real projects and tools that learners can use in real-world situations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a 
              href="#courses-grid" 
              className="px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl"
            >
              Explore All Courses
            </a>
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-full font-black text-xs uppercase tracking-widest transition-all"
            >
              Enquire for Corporate Training
            </Link>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section id="courses-grid" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Our Curriculum</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              6 Practical Training Programs for the Future of Work
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => {
              const Icon = course.icon;
              return (
                <motion.div
                  key={course.id}
                  id={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 hover:bg-white border border-gray-200 hover:border-brand-red/50 rounded-3xl p-8 transition-all hover:shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-brand-dark text-brand-red flex items-center justify-center shadow-sm">
                        <Icon size={24} />
                      </div>
                      <span className="text-xs font-bold px-3 py-1 bg-white border border-gray-200 rounded-full text-gray-700">
                        {course.duration}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-1">{course.title}</h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-red mb-4">{course.tagline}</p>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6">{course.description}</p>

                    <div className="pt-4 border-t border-gray-200">
                      <h4 className="text-xs font-black uppercase tracking-wider text-gray-500 mb-3">What You Will Learn:</h4>
                      <ul className="space-y-2 mb-6">
                        {course.outcomes.map((out, oIdx) => (
                          <li key={oIdx} className="flex items-start gap-2 text-xs text-gray-700">
                            <CheckCircle2 size={14} className="text-brand-red shrink-0 mt-0.5" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <Link
                      to="/contact"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 bg-brand-dark hover:bg-brand-red text-white rounded-full font-bold text-xs uppercase tracking-widest transition-colors"
                    >
                      Register For Course <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academy FAQs */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">Student Questions</span>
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

      {/* Final CTA */}
      <section className="py-16 bg-brand-dark text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-black mb-4">Ready to accelerate your digital skills?</h2>
          <p className="text-gray-400 mb-8">Join the upcoming cohort or request custom team training for your organization.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
            Register With Uchetech Academy <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

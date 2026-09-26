import React, { useState } from 'react';
import { 
  WifiOff, 
  Server, 
  ShieldCheck, 
  Cpu, 
  GraduationCap, 
  FileText, 
  Sparkles, 
  BarChart3, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  Download, 
  Layers, 
  ExternalLink,
  Info,
  Clock,
  HardDrive,
  BookOpen,
  ChevronRight,
  School,
  Lock,
  MessageSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface EduCoreLandingProps {
  onLaunchDemo: (role?: 'admin' | 'teacher' | 'student') => void;
  onOpenLogin: () => void;
}

export const EduCoreLanding: React.FC<EduCoreLandingProps> = ({ onLaunchDemo, onOpenLogin }) => {
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', school: '', email: '', phone: '', note: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: '', school: '', email: '', phone: '', note: '' });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#070d19] text-slate-100 font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 bg-[#070d19]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
              <GraduationCap size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight text-white">EduCore</span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">
                  Self-Hosted LMS
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Learning. Locally. Intelligently.</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#why-educore" className="hover:text-teal-400 transition-colors">Why EduCore</a>
            <a href="#offline-learning" className="hover:text-teal-400 transition-colors">Offline Architecture</a>
            <a href="#cbt-assessments" className="hover:text-teal-400 transition-colors">CBT System</a>
            <a href="#ai-assistant" className="hover:text-teal-400 transition-colors">AI Assistant</a>
            <a href="#server-status" className="hover:text-teal-400 transition-colors">Local Server</a>
            <button 
              onClick={() => setShowAboutModal(true)} 
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20"
            >
              <Info size={13} />
              About Project
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenLogin()}
              className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              Demo Sign In
            </button>
            <button
              onClick={() => onLaunchDemo('admin')}
              className="px-4 py-2 text-xs font-bold rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 transition-all shadow-md shadow-teal-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Explore Platform</span>
              <ArrowRight size={14} />
            </button>
            <Link 
              to="/portfolio" 
              className="text-xs text-slate-400 hover:text-white px-2 py-1 hidden sm:block border-l border-slate-800 pl-3"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(20,184,166,0.15),rgba(255,255,255,0))]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-medium text-teal-400 mb-8">
            <WifiOff size={14} className="text-teal-400" />
            <span>Zero Internet Dependency · Campus-Wide LAN Deployment</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08] max-w-5xl mx-auto mb-6 text-balance">
            Powering Smarter Learning, <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-300 to-blue-400">
              Even Without the Internet.
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-300 mb-10 leading-relaxed text-balance">
            EduCore is a self-hosted education platform designed for schools, learning centres and organizations that need reliable access to learning resources, assessments, LMS tools and intelligent learning assistance on their local network.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <button
              onClick={() => onLaunchDemo('admin')}
              className="px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-xl shadow-teal-500/25 flex items-center gap-2 group cursor-pointer"
            >
              <span>Explore Platform</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onLaunchDemo('student')}
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>View Student Demo</span>
            </button>
            <button
              onClick={() => onLaunchDemo('teacher')}
              className="px-6 py-3.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 font-semibold text-sm border border-slate-800 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Teacher Portal</span>
            </button>
          </div>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-800/80 text-left">
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="text-2xl font-black text-white font-mono">100%</div>
              <div className="text-xs text-slate-400 font-medium">Offline Intranet Operable</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="text-2xl font-black text-teal-400 font-mono">&lt; 5ms</div>
              <div className="text-xs text-slate-400 font-medium">Local CBT Response Latency</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="text-2xl font-black text-white font-mono">2,500+</div>
              <div className="text-xs text-slate-400 font-medium">Concurrent Lab Devices</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="text-2xl font-black text-emerald-400 font-mono">₦0.00</div>
              <div className="text-xs text-slate-400 font-medium">Daily Internet Bandwidth Bill</div>
            </div>
          </div>
        </div>

        {/* Dashboard Visual Mockup */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/90 shadow-2xl p-2 sm:p-4 backdrop-blur-xl">
            {/* Top Mockup Browser Chrome */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800 mb-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 font-mono text-[11px] text-slate-300 bg-slate-800 px-3 py-1 rounded-md">
                  http://192.168.1.100:8080/dashboard
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] text-emerald-400 font-medium">Local Node: Active</span>
              </div>
            </div>

            {/* Inner Dashboard Preview */}
            <div className="bg-[#0b132b] rounded-xl p-4 sm:p-6 border border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Central School Administration</h3>
                  <p className="text-xs text-slate-400">EduCore On-Premise Gateway · Term 1 2026/2027</p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onLaunchDemo('admin')} 
                    className="px-3 py-1.5 rounded-lg bg-teal-500/10 text-teal-300 border border-teal-500/30 text-xs font-medium hover:bg-teal-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Launch Interactive Demo</span>
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>

              {/* Sample Metrics Grid in Mockup */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-xs text-slate-400">Total Students</div>
                  <div className="text-xl font-bold text-white font-mono">1,420</div>
                  <div className="text-[10px] text-emerald-400 mt-1">98.2% Active on LAN</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-xs text-slate-400">Active Teachers</div>
                  <div className="text-xl font-bold text-teal-400 font-mono">48</div>
                  <div className="text-[10px] text-slate-400 mt-1">Across 12 Departments</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-xs text-slate-400">CBT Attempts Today</div>
                  <div className="text-xl font-bold text-blue-400 font-mono">3,890</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Instant Grading 100%</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-xs text-slate-400">Local Storage Used</div>
                  <div className="text-xl font-bold text-amber-400 font-mono">68%</div>
                  <div className="text-[10px] text-slate-400 mt-1">170 GB Free of 250 GB</div>
                </div>
              </div>

              {/* Interactive Teaser Bar */}
              <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
                    <Server size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Full On-Premise Experience Ready</div>
                    <div className="text-xs text-slate-400">Switch between Admin, Teacher, and Student roles with complete mock data.</div>
                  </div>
                </div>
                <button
                  onClick={() => onLaunchDemo('admin')}
                  className="px-4 py-2 rounded-lg bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-colors shrink-0 cursor-pointer"
                >
                  Enter Full Application
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Why EduCore */}
      <section id="why-educore" className="py-24 border-t border-slate-800/80 bg-[#060b15]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-bold text-teal-400">Solving African EdTech Bottlenecks</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-4 tracking-tight">
              Why Schools in Nigeria Need EduCore
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Traditional cloud-only learning platforms fail when power fluctuations or expensive data subscriptions cut off internet access. EduCore keeps schools operating smoothly 24/7.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-5">
                <WifiOff size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Zero Bandwidth Expenses</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                No recurring monthly data vouchers or ISP subscription downtime. All video lessons, textbooks, and past questions stream directly from the campus server.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-5">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Uncompromising CBT Reliability</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Computer-Based Examinations never freeze mid-exam due to cloud internet lag. Instant scoring, question scrambling, and local audit logs protect examination integrity.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-5">
                <Cpu size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Local Intelligent Assistance</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                EduCore AI parses internal curriculum guides and notes locally, helping students generate practice questions, revision summaries, and concept explanations without cloud costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Offline Learning & Local Server Architecture */}
      <section id="offline-learning" className="py-24 border-t border-slate-800/80 bg-[#070d19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-teal-400">On-Premise Infrastructure</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-4 tracking-tight">
                Self-Hosted Local Server Architecture
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Deployed on standard campus server hardware, a compact mini-PC, or a dedicated lab tower. EduCore serves tablets in classrooms, desktops in computer labs, and staff laptops simultaneously through local Wi-Fi or Ethernet switches.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-teal-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-300">Works seamlessly on standalone offline campus intranets or hybrid cloud sync when connectivity returns.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-teal-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-300">Fast local asset streaming for 1080p educational videos without buffer delay.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-teal-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-300">Automated local scheduled backups to secondary encrypted drives.</span>
                </div>
              </div>

              <button
                onClick={() => onLaunchDemo('admin')}
                className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-bold border border-slate-700 flex items-center gap-2 cursor-pointer"
              >
                <span>Inspect Server Metrics in Demo</span>
                <ChevronRight size={14} />
              </button>
            </div>

            {/* Architecture Visual Diagram */}
            <div className="bg-[#0b132b] border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-4 text-center">
                EduCore Local Network Flow
              </div>

              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                  <div className="text-xs font-bold text-white uppercase tracking-wider">Local Client Devices</div>
                  <div className="text-[11px] text-slate-400 mt-1">Computer Labs · Student Tablets · Staff Laptops</div>
                </div>

                <div className="flex justify-center text-teal-400">
                  <div className="text-xs font-mono bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
                    ↓ Gigabit Ethernet / Campus Wi-Fi (No ISP Needed)
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-teal-500/40 text-center shadow-lg">
                  <div className="inline-flex items-center gap-2 text-teal-400 font-bold text-sm">
                    <Server size={18} />
                    <span>EduCore On-Premise Host (192.168.1.100)</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">Nginx Reverse Proxy · Node.js Core · Local Embeddings</div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-[10px]">
                  <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-300">
                    PostgreSQL DB
                  </div>
                  <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-300">
                    LMS Curriculum
                  </div>
                  <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-300">
                    Offline Resources
                  </div>
                  <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-300">
                    CBT Engine
                  </div>
                  <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-300 col-span-2 sm:col-span-1">
                    AI Assistant
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: CBT & Assessments */}
      <section id="cbt-assessments" className="py-24 border-t border-slate-800/80 bg-[#060b15]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                <span className="text-xs font-bold text-teal-400 font-mono">LIVE CBT SAMPLE</span>
                <span className="text-xs text-amber-400 font-mono flex items-center gap-1">
                  <Clock size={12} />
                  <span>14:48 Remaining</span>
                </span>
              </div>
              <div className="text-sm font-semibold text-white mb-3">
                Question 2 of 6: Which network topology connects all client nodes directly to a central networking switch?
              </div>
              <div className="space-y-2 mb-6">
                {['Ring Topology', 'Star Topology (Correct)', 'Mesh Topology', 'Bus Topology'].map((opt, i) => (
                  <div 
                    key={i} 
                    className={`p-2.5 rounded-lg text-xs font-medium border ${
                      i === 1 
                        ? 'bg-teal-500/20 border-teal-500 text-white' 
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Exam: SS2 Mock Computer Studies</span>
                <button
                  onClick={() => onLaunchDemo('student')}
                  className="px-3 py-1.5 rounded-lg bg-teal-500 text-slate-950 font-bold hover:bg-teal-400 transition-colors cursor-pointer"
                >
                  Test CBT Simulator
                </button>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-xs uppercase tracking-widest font-bold text-teal-400">Excellence in Testing</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-4 tracking-tight">
                Computer-Based Testing (CBT) & Instant Grading
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Prepare students thoroughly for national examinations (JAMB, WAEC, NECO) with our zero-latency offline CBT system. Administrators can schedule mock exams, randomize question sequences, and generate instantaneous report cards.
              </p>
              <ul className="space-y-3 text-sm text-slate-300 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-400" />
                  <span>Anti-cheat full-screen lock and activity monitoring.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-400" />
                  <span>Configurable question banks with math formulas and diagrams.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-400" />
                  <span>Automatic cohort ranking and subject weakness diagnostics.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: AI Learning Assistant */}
      <section id="ai-assistant" className="py-24 border-t border-slate-800/80 bg-[#070d19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-bold mb-4 border border-teal-500/20">
            <Sparkles size={14} />
            <span>EduCore AI · Demonstration Module</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 tracking-tight">
            Intelligent Guidance Tailored to Your Curriculum
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            An intelligent companion for students to clarify complex topics, generate drill questions, and summarize lengthy textbook chapters.
          </p>

          <div className="bg-[#0b132b] border border-slate-800 rounded-2xl p-6 text-left max-w-2xl mx-auto shadow-2xl">
            <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center">
                <Sparkles size={16} />
              </div>
              <div>
                <div className="text-sm font-bold text-white">EduCore AI Tutor</div>
                <div className="text-[10px] text-teal-400">Offline knowledge index ready</div>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-slate-300 ml-8">
                <span className="font-semibold text-teal-400 block mb-1">Student:</span>
                "Explain computer networking in simple terms."
              </div>
              <div className="bg-teal-950/40 p-3 rounded-xl border border-teal-500/30 text-slate-200 mr-8">
                <span className="font-semibold text-teal-300 block mb-1">EduCore AI:</span>
                "Computer networking is the process of connecting computers and devices so they can communicate and share resources..."
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center">
              <span className="text-[10px] text-slate-500 italic">Simulated demo interface</span>
              <button
                onClick={() => onLaunchDemo('student')}
                className="px-4 py-2 rounded-lg bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-colors cursor-pointer"
              >
                Open AI Chat Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Institutional Testimonials & Case Notes */}
      <section className="py-24 border-t border-slate-800/80 bg-[#060b15]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-bold text-teal-400">Engineering Feedback</span>
            <h2 className="text-3xl font-black text-white mt-2 mb-3">Designed for Real Educational Environments</h2>
            <p className="text-slate-400 text-sm">
              Engineered by Uchetech Studiosng to address infrastructural power and bandwidth challenges across Nigeria and sub-Saharan Africa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
              <p className="text-sm text-slate-300 leading-relaxed mb-6 italic">
                "The ability to conduct mock exams for over 300 SS2 students concurrently without worrying whether our modem has data is revolutionary for school operations."
              </p>
              <div>
                <div className="text-xs font-bold text-white">Academic Director</div>
                <div className="text-[11px] text-slate-500">Secondary Education Pilot, Abuja FCT</div>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
              <p className="text-sm text-slate-300 leading-relaxed mb-6 italic">
                "Students can read through past questions and watch video explanations during prep time. Bandwidth costs dropped to zero immediately."
              </p>
              <div>
                <div className="text-xs font-bold text-white">Head of ICT</div>
                <div className="text-[11px] text-slate-500">Science Academy, Niger State</div>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
              <p className="text-sm text-slate-300 leading-relaxed mb-6 italic">
                "Clean, uncluttered dashboard. Teachers can upload PDF lecture slides from their staff room desktops, and students access them in the library immediately."
              </p>
              <div>
                <div className="text-xs font-bold text-white">Dean of Studies</div>
                <div className="text-[11px] text-slate-500">Vocational Training Institute, Enugu</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Contact & Request Demo */}
      <section id="contact" className="py-24 border-t border-slate-800/80 bg-[#070d19]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs uppercase tracking-widest font-bold text-teal-400">Deploy On-Premise</span>
              <h2 className="text-3xl font-black text-white mt-2 mb-3">Request a Campus Consultation</h2>
              <p className="text-slate-400 text-sm">
                Interested in testing or deploying EduCore on your institution's local hardware or school lab? Speak directly with Uchetech Studiosng.
              </p>
            </div>

            {contactSubmitted ? (
              <div className="p-6 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-center">
                <CheckCircle2 size={32} className="text-teal-400 mx-auto mb-2" />
                <h4 className="text-lg font-bold text-white">Request Received</h4>
                <p className="text-xs text-slate-300 mt-1">
                  Thank you! An engineer from Uchetech Studiosng will get in touch with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Aliyu Bello"
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">School / Organization Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex High School, Abuja"
                      value={contactForm.school}
                      onChange={e => setContactForm({ ...contactForm, school: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Official Email</label>
                    <input
                      type="email"
                      required
                      placeholder="admin@school.edu.ng"
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">WhatsApp / Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+234 810 000 0000"
                      value={contactForm.phone}
                      onChange={e => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Estimated Student Count / Special Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="We have 600 students and a 40-computer lab..."
                    value={contactForm.note}
                    onChange={e => setContactForm({ ...contactForm, note: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500">
                    Direct WhatsApp: <span className="text-teal-400 font-mono">+234 810 594 4894</span>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-teal-500/20 cursor-pointer"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#050912] py-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
              E
            </div>
            <div>
              <div className="text-white font-bold">EduCore by Uchetech Studiosng</div>
              <p className="text-[11px] text-slate-500">Learning. Locally. Intelligently.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => setShowAboutModal(true)} className="hover:text-white transition-colors">
              About this project
            </button>
            <button onClick={() => onLaunchDemo('admin')} className="hover:text-white transition-colors">
              Admin Demo
            </button>
            <button onClick={() => onLaunchDemo('teacher')} className="hover:text-white transition-colors">
              Teacher Demo
            </button>
            <button onClick={() => onLaunchDemo('student')} className="hover:text-white transition-colors">
              Student Demo
            </button>
            <Link to="/portfolio" className="text-teal-400 hover:underline">
              Uchetech Portfolio
            </Link>
          </div>

          <div className="text-slate-500 text-[11px]">
            © 2026 Uchetech Studiosng · All rights reserved.
          </div>
        </div>
      </footer>

      {/* About this Project Discreet Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b132b] border border-slate-700 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center">
                  <Info size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">About EduCore</h3>
                  <div className="text-[10px] text-teal-400 font-mono">Portfolio Demonstration Project</div>
                </div>
              </div>
              <button 
                onClick={() => setShowAboutModal(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
              <p>
                EduCore is a demonstration project by <strong>Uchetech Studiosng</strong> exploring how schools and learning centres can deploy a centralized education platform on local infrastructure.
              </p>
              <p>
                The concept combines LMS functionality, CBT, educational resources, student management, analytics and AI-assisted learning.
              </p>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-[11px] font-bold text-slate-200">Technical Details:</div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-teal-300 border border-slate-700 text-[10px]">React</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-teal-300 border border-slate-700 text-[10px]">TypeScript</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-teal-300 border border-slate-700 text-[10px]">Tailwind CSS</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-teal-300 border border-slate-700 text-[10px]">Modern Web Architecture</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-teal-300 border border-slate-700 text-[10px]">Recharts</span>
                </div>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <div className="text-[11px] font-bold text-slate-200 mb-1">Project Category:</div>
                <div className="text-slate-400 text-[11px]">
                  Education Technology · LMS · CBT · AI Solutions · On-Premise Systems
                </div>
              </div>

              <div className="text-[11px] text-slate-400 italic">
                Note: All student, teacher, and test data shown in this demonstration are fictional and engineered strictly to illustrate system architecture and user experience.
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => {
                  setShowAboutModal(false);
                  onLaunchDemo('admin');
                }}
                className="px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                Launch Admin Demonstration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

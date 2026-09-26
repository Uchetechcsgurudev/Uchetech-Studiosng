import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  FolderArchive,
  Award,
  Sparkles,
  School,
  CalendarCheck,
  BarChart3,
  Shield,
  Server,
  Settings,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HardDrive,
  Cpu,
  Wifi,
  Database,
  Send,
  RefreshCw,
  LogOut,
  Bell,
  Menu,
  X,
  FileText,
  Video,
  FileCheck,
  AlertCircle
} from 'lucide-react';
import { 
  INITIAL_STUDENTS, 
  INITIAL_TEACHERS, 
  INITIAL_COURSES, 
  INITIAL_RESOURCES, 
  SAMPLE_CBT_EXAM, 
  AI_KNOWLEDGE_BASE,
  Student, 
  Teacher, 
  Course, 
  Resource, 
  Exam 
} from './EduCoreData';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface EduCoreAppProps {
  initialRole?: 'admin' | 'teacher' | 'student';
  onBackToLanding: () => void;
}

export const EduCoreApp: React.FC<EduCoreAppProps> = ({ 
  initialRole = 'admin', 
  onBackToLanding 
}) => {
  // Navigation & Role State
  const [role, setRole] = useState<'admin' | 'teacher' | 'student'>(initialRole);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Data State
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [teachers, setTeachers] = useState<Teacher[]>(INITIAL_TEACHERS);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [resources, setResources] = useState<Resource[]>(INITIAL_RESOURCES);
  const [exam, setExam] = useState<Exam>(SAMPLE_CBT_EXAM);

  // Student Filter / Search
  const [studentSearch, setStudentSearch] = useState('');
  const [studentClassFilter, setStudentClassFilter] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', class: 'SS2 Gold', email: '', guardianName: '', guardianPhone: '' });

  // Teacher Modals
  const [showAddTeacherModal, setShowAddTeacherModal] = useState(false);
  const [newTeacher, setNewTeacher] = useState({ name: '', email: '', subject: 'Computer Science', qualification: 'B.Sc Computer Science' });

  // Course Modal
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: '', code: '', instructor: 'Engr. Fatima Usman', class: 'SS2 Gold', category: 'Technology' });

  // Resource Filter & Modal
  const [resourceCategory, setResourceCategory] = useState<string>('All');
  const [resourceSearch, setResourceSearch] = useState('');
  const [showUploadResourceModal, setShowUploadResourceModal] = useState(false);
  const [previewResource, setPreviewResource] = useState<Resource | null>(null);

  // CBT Test Simulation State
  const [cbtActive, setCbtActive] = useState(false);
  const [cbtQuestionIdx, setCbtQuestionIdx] = useState(0);
  const [cbtAnswers, setCbtAnswers] = useState<Record<number, number>>({});
  const [cbtTimeLeft, setCbtTimeLeft] = useState(15 * 60);
  const [cbtCompleted, setCbtCompleted] = useState(false);
  const [cbtResult, setCbtResult] = useState<{ score: number; percentage: number; correct: number; incorrect: number } | null>(null);

  // AI Assistant Chat State
  const [aiMessages, setAiMessages] = useState<{ sender: 'user' | 'ai'; text: string; time: string }[]>([
    {
      sender: 'ai',
      text: 'Hello! I am EduCore AI, your on-premise learning assistant. How can I help you with your studies or curriculum today?',
      time: 'Just now'
    }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Server Status Simulated Pulse
  const [serverPing, setServerPing] = useState(3.4);
  const [serverLogs, setServerLogs] = useState<string[]>([
    '[14:20:01] Nginx reverse-proxy listening on 192.168.1.100:8080 (Gigabit LAN)',
    '[14:20:04] PostgreSQL local engine: 1,420 student records indexed',
    '[14:20:12] Local offline CBT worker thread pool: 4 active runners ready',
    '[14:20:25] AI embeddings vector store: 42 curriculum chapters indexed offline',
    '[14:21:00] LAN broadcast heartbeat: 48 campus access points synchronized'
  ]);

  // Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Timer for CBT
  useEffect(() => {
    let timer: any;
    if (cbtActive && !cbtCompleted && cbtTimeLeft > 0) {
      timer = setInterval(() => {
        setCbtTimeLeft(prev => {
          if (prev <= 1) {
            handleFinishCbt();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cbtActive, cbtCompleted, cbtTimeLeft]);

  // Start CBT
  const handleStartCbt = () => {
    setCbtActive(true);
    setCbtCompleted(false);
    setCbtQuestionIdx(0);
    setCbtAnswers({});
    setCbtTimeLeft(15 * 60);
    showToast('Mock Exam Started. Timer is running.');
  };

  // Finish CBT & Grade
  const handleFinishCbt = () => {
    let correct = 0;
    exam.questions.forEach((q, idx) => {
      if (cbtAnswers[idx] === q.correctAnswer) {
        correct++;
      }
    });
    const percentage = Math.round((correct / exam.questions.length) * 100);
    setCbtResult({
      score: correct * 10,
      percentage,
      correct,
      incorrect: exam.questions.length - correct
    });
    setCbtCompleted(true);
    showToast(`Exam submitted! Score: ${percentage}%`);
  };

  // Send AI Message
  const handleSendAi = (customQuery?: string) => {
    const textToSend = customQuery || aiInput;
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user' as const, text: textToSend, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setAiMessages(prev => [...prev, userMsg]);
    if (!customQuery) setAiInput('');
    setAiLoading(true);

    setTimeout(() => {
      const lower = textToSend.toLowerCase();
      let match = AI_KNOWLEDGE_BASE.find(item => item.keywords.some(k => lower.includes(k)));
      let replyText = match 
        ? match.answer 
        : `That's a thoughtful question regarding **"${textToSend}"**. 

Based on the local EduCore curriculum index:
1. Review the foundational principles in your course notes under Unit 2.
2. Practice breaking the problem down into core definitions and formulas.
3. Test your understanding by taking the relevant CBT practice drill in the CBT tab.

Would you like me to generate 3 quick revision flashcards or outline a practice study guide on this?`;

      setAiMessages(prev => [...prev, {
        sender: 'ai',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setAiLoading(false);
    }, 600);
  };

  // Filtered Students
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(studentSearch.toLowerCase()) || 
                          s.studentId.toLowerCase().includes(studentSearch.toLowerCase());
    const matchesClass = studentClassFilter === 'All' || s.class === studentClassFilter;
    return matchesSearch && matchesClass;
  });

  // Filtered Resources
  const filteredResources = resources.filter(r => {
    const matchesCat = resourceCategory === 'All' || r.category === resourceCategory;
    const matchesSearch = r.title.toLowerCase().includes(resourceSearch.toLowerCase()) ||
                          r.subject.toLowerCase().includes(resourceSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Navigation Items for Admin
  const adminNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users, badge: students.length },
    { id: 'teachers', label: 'Teachers', icon: GraduationCap, badge: teachers.length },
    { id: 'courses', label: 'Courses', icon: BookOpen, badge: courses.length },
    { id: 'resources', label: 'Learning Resources', icon: FolderArchive, badge: resources.length },
    { id: 'cbt', label: 'CBT & Assessments', icon: Award },
    { id: 'ai', label: 'AI Learning Assistant', icon: Sparkles, highlight: true },
    { id: 'classes', label: 'Classes & Streams', icon: School },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'roles', label: 'Users & Roles', icon: Shield },
    { id: 'server', label: 'Server Status', icon: Server, ping: true },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Enrollment Chart Data
  const enrollmentTrend = [
    { month: 'May', enrolled: 1210, attendance: 94 },
    { month: 'Jun', enrolled: 1280, attendance: 95 },
    { month: 'Jul', enrolled: 1340, attendance: 93 },
    { month: 'Aug', enrolled: 1390, attendance: 96 },
    { month: 'Sep', enrolled: 1420, attendance: 97 },
  ];

  // Score Distribution Data
  const scoreData = [
    { range: '0-49%', count: 48 },
    { range: '50-64%', count: 210 },
    { range: '65-79%', count: 580 },
    { range: '80-89%', count: 412 },
    { range: '90-100%', count: 170 },
  ];

  return (
    <div className="flex h-screen bg-[#070d19] text-slate-100 font-sans overflow-hidden">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2.5 bg-teal-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-2xl text-xs animate-bounce">
          <CheckCircle2 size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)} 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Main Sidebar */}
      <aside className={`
        fixed lg:static top-0 bottom-0 left-0 z-40
        w-64 bg-[#0a1224] border-r border-slate-800 flex flex-col justify-between
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand & App Switcher */}
        <div>
          <div className="h-16 px-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center text-white font-black text-sm">
                E
              </div>
              <div>
                <span className="font-black text-sm tracking-tight text-white block">EduCore</span>
                <span className="text-[10px] text-teal-400 font-mono">192.168.1.100 (LAN)</span>
              </div>
            </div>
            <button 
              onClick={() => setSidebarOpen(false)} 
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Role Indicator Banner */}
          <div className="px-4 py-2.5 bg-slate-900/80 border-b border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Current Role:</span>
            <div className="flex items-center gap-1 font-bold text-teal-400 uppercase text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              <span>{role}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-0.5 overflow-y-auto max-h-[calc(100vh-210px)] text-xs">
            {role === 'student' ? (
              // Student Dedicated Navigation
              <>
                <button
                  onClick={() => { setActiveTab('student-portal'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'student-portal' || activeTab === 'dashboard' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <LayoutDashboard size={16} />
                  <span>My Learning</span>
                </button>
                <button
                  onClick={() => { setActiveTab('cbt'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'cbt' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Award size={16} />
                  <span>CBT Exams & Tests</span>
                </button>
                <button
                  onClick={() => { setActiveTab('resources'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'resources' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <FolderArchive size={16} />
                  <span>Offline Library</span>
                </button>
                <button
                  onClick={() => { setActiveTab('ai'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'ai' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-teal-400 hover:bg-slate-800/60'
                  }`}
                >
                  <Sparkles size={16} />
                  <span>EduCore AI Tutor</span>
                </button>
              </>
            ) : role === 'teacher' ? (
              // Teacher Dedicated Navigation
              <>
                <button
                  onClick={() => { setActiveTab('teacher-portal'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'teacher-portal' || activeTab === 'dashboard' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <LayoutDashboard size={16} />
                  <span>Teacher Portal</span>
                </button>
                <button
                  onClick={() => { setActiveTab('students'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'students' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Users size={16} />
                  <span>My Class Students</span>
                </button>
                <button
                  onClick={() => { setActiveTab('courses'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'courses' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <BookOpen size={16} />
                  <span>My Courses</span>
                </button>
                <button
                  onClick={() => { setActiveTab('cbt'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'cbt' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Award size={16} />
                  <span>Assessments & CBT</span>
                </button>
                <button
                  onClick={() => { setActiveTab('resources'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'resources' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <FolderArchive size={16} />
                  <span>Upload Resource</span>
                </button>
                <button
                  onClick={() => { setActiveTab('ai'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                    activeTab === 'ai' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-teal-400 hover:bg-slate-800/60'
                  }`}
                >
                  <Sparkles size={16} />
                  <span>Lesson Generator (AI)</span>
                </button>
              </>
            ) : (
              // Admin Full Navigation
              adminNav.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`
                      w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all text-left
                      ${isActive 
                        ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20' 
                        : item.highlight 
                          ? 'text-teal-400 hover:bg-slate-800/60' 
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={16} className={isActive ? 'text-slate-950' : item.highlight ? 'text-teal-400' : 'text-slate-400'} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                        isActive ? 'bg-slate-950 text-white' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    {item.ping && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    )}
                  </button>
                );
              })
            )}
          </nav>
        </div>

        {/* Bottom Server Health & Exit */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/60">
          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-2">
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Server size={12} className="text-emerald-400" />
                Local Server: Online
              </span>
              <span className="text-emerald-400 font-mono font-bold">{serverPing}ms</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[68%]" />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>Storage 68%</span>
              <span>RAM 61%</span>
            </div>
          </div>

          <button
            onClick={onBackToLanding}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <LogOut size={14} />
            <span>Return to Landing Page</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-[#0a1224]/80 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-slate-800 text-slate-300"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white capitalize flex items-center gap-2">
                <span>{activeTab.replace('-', ' ')}</span>
                <span className="hidden sm:inline text-xs text-slate-400 font-normal">· EduCore Local LMS</span>
              </h1>
            </div>
          </div>

          {/* Quick Role Switcher Pill for Demo Evaluators */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs">
              <span className="text-[10px] text-slate-400 px-2 hidden sm:inline">Role View:</span>
              <button
                onClick={() => { setRole('admin'); setActiveTab('dashboard'); showToast('Switched to Administrator view'); }}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  role === 'admin' ? 'bg-teal-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Admin
              </button>
              <button
                onClick={() => { setRole('teacher'); setActiveTab('teacher-portal'); showToast('Switched to Teacher portal'); }}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  role === 'teacher' ? 'bg-teal-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Teacher
              </button>
              <button
                onClick={() => { setRole('student'); setActiveTab('student-portal'); showToast('Switched to Student portal (Chinedu Okafor)'); }}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  role === 'student' ? 'bg-teal-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Student
              </button>
            </div>

            <div className="h-6 w-px bg-slate-800 hidden sm:block" />

            <button
              onClick={() => showToast('Local Network: Gigabit LAN connected. No cloud sync required.')}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-teal-400 hover:bg-slate-800 transition-colors"
              title="System Notifications"
            >
              <Bell size={16} />
            </button>
          </div>
        </header>

        {/* Scrollable Dashboard Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#070d19]">
          
          {/* TAB 1: ADMIN DASHBOARD */}
          {activeTab === 'dashboard' && role === 'admin' && (
            <div className="space-y-6">
              {/* Top Statistics KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Total Students</div>
                  <div className="text-2xl font-black text-white font-mono">{students.length * 236}</div>
                  <div className="text-[10px] text-teal-400 mt-1">98.4% Enrolled</div>
                </div>
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Active Teachers</div>
                  <div className="text-2xl font-black text-teal-400 font-mono">48</div>
                  <div className="text-[10px] text-slate-400 mt-1">100% On-Campus</div>
                </div>
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Courses</div>
                  <div className="text-2xl font-black text-white font-mono">{courses.length}</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Active Syllabus</div>
                </div>
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Learning Resources</div>
                  <div className="text-2xl font-black text-blue-400 font-mono">640</div>
                  <div className="text-[10px] text-slate-400 mt-1">Videos, PDFs & Notes</div>
                </div>
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">CBT Attempts</div>
                  <div className="text-2xl font-black text-amber-400 font-mono">3,890</div>
                  <div className="text-[10px] text-emerald-400 mt-1">100% Auto-Graded</div>
                </div>
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Avg Student Score</div>
                  <div className="text-2xl font-black text-emerald-400 font-mono">74.6%</div>
                  <div className="text-[10px] text-teal-400 mt-1">+3.2% vs Last Term</div>
                </div>
              </div>

              {/* System Status Cards Strip */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Server size={16} />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">Server Status</div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      ONLINE
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                    <Database size={16} />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">Database</div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      CONNECTED
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Wifi size={16} />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">Local Network</div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      ACTIVE (LAN)
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">AI Engine</div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      READY
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl flex items-center gap-3 col-span-2 md:col-span-1">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <HardDrive size={16} />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">Storage</div>
                    <div className="text-xs font-bold text-white font-mono">68% (170 GB Free)</div>
                  </div>
                </div>
              </div>

              {/* Charts Grid */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Enrollment Trend Chart */}
                <div className="bg-[#0b132b] border border-slate-800 p-5 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-white">Student Enrollment & Attendance Trend</h3>
                      <p className="text-xs text-slate-400">Term 1 2026/2027 Cohort Trajectory</p>
                    </div>
                    <span className="text-xs font-mono text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                      LAN Synced
                    </span>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={enrollmentTrend}>
                        <defs>
                          <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                        <YAxis stroke="#64748b" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '11px' }} />
                        <Area type="monotone" dataKey="enrolled" stroke="#14b8a6" strokeWidth={2} fillOpacity={1} fill="url(#enrollGrad)" name="Active Students" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Assessment Score Distribution */}
                <div className="bg-[#0b132b] border border-slate-800 p-5 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-white">Assessment Performance Distribution</h3>
                      <p className="text-xs text-slate-400">All SS1 - SS3 Mock Exam Results</p>
                    </div>
                    <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                      Mean: 74.6%
                    </span>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={scoreData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="range" stroke="#64748b" fontSize={11} />
                        <YAxis stroke="#64748b" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '11px' }} />
                        <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Students Count" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Recent Activity Feed & Fast Actions */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-[#0b132b] border border-slate-800 p-5 rounded-2xl">
                  <h3 className="text-sm font-bold text-white mb-4">Recent Academic & System Activity</h3>
                  <div className="space-y-3">
                    {[
                      { icon: Users, color: 'text-teal-400 bg-teal-500/10', title: 'Student Enrolled', desc: 'Chinedu Okafor enrolled into SS2 Gold by Principal Admin.', time: '12 mins ago' },
                      { icon: BookOpen, color: 'text-blue-400 bg-blue-500/10', title: 'New Course Module Created', desc: 'Engr. Fatima Usman added "Unit 3: Computer Networking" to CSC 201.', time: '40 mins ago' },
                      { icon: Award, color: 'text-amber-400 bg-amber-500/10', title: 'CBT Exam Completed', desc: 'Daniel Uche completed Computer Studies Mock with 94% score.', time: '1 hour ago' },
                      { icon: FolderArchive, color: 'text-purple-400 bg-purple-500/10', title: 'Offline Resource Uploaded', desc: 'Circle Theorems Video Lecture (185 MB) uploaded to Mathematics folder.', time: '2 hours ago' },
                      { icon: GraduationCap, color: 'text-emerald-400 bg-emerald-500/10', title: 'Teacher Account Provisioned', desc: 'Dr. Samuel Adeyemi assigned to Basic Science and Physics.', time: 'Yesterday' },
                    ].map((act, i) => {
                      const Icon = act.icon;
                      return (
                        <div key={i} className="flex items-start justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                          <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-lg ${act.color} flex items-center justify-center shrink-0 mt-0.5`}>
                              <Icon size={16} />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white">{act.title}</div>
                              <div className="text-xs text-slate-400 mt-0.5">{act.desc}</div>
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono shrink-0 ml-3">{act.time}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Navigation Cards */}
                <div className="bg-[#0b132b] border border-slate-800 p-5 rounded-2xl flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white mb-2">Administrative Shortcuts</h3>
                    <p className="text-xs text-slate-400 mb-4">Direct triggers for common management tasks.</p>

                    <div className="space-y-2">
                      <button 
                        onClick={() => { setActiveTab('students'); setShowAddStudentModal(true); }}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left text-xs font-semibold text-slate-200 flex items-center justify-between transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Plus size={14} className="text-teal-400" />
                          Enroll New Student
                        </span>
                        <ChevronRight size={14} className="text-slate-500" />
                      </button>

                      <button 
                        onClick={() => { setActiveTab('courses'); setShowAddCourseModal(true); }}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left text-xs font-semibold text-slate-200 flex items-center justify-between transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <BookOpen size={14} className="text-blue-400" />
                          Create New Course
                        </span>
                        <ChevronRight size={14} className="text-slate-500" />
                      </button>

                      <button 
                        onClick={() => { setActiveTab('cbt'); handleStartCbt(); }}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left text-xs font-semibold text-slate-200 flex items-center justify-between transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Award size={14} className="text-amber-400" />
                          Launch Mock CBT Exam
                        </span>
                        <ChevronRight size={14} className="text-slate-500" />
                      </button>

                      <button 
                        onClick={() => setActiveTab('server')}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left text-xs font-semibold text-slate-200 flex items-center justify-between transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Server size={14} className="text-emerald-400" />
                          Inspect On-Premise Metrics
                        </span>
                        <ChevronRight size={14} className="text-slate-500" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 p-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-xs">
                    <span className="font-bold text-teal-300 block mb-1">Self-Hosted Integrity</span>
                    <p className="text-[11px] text-slate-400">
                      EduCore is functioning 100% on the internal school network (192.168.1.100). All data is saved on local drives.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: STUDENT MANAGEMENT */}
          {activeTab === 'students' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Student Management Roster</h2>
                  <p className="text-xs text-slate-400">View, search, enroll, and manage student academic profiles.</p>
                </div>
                <button
                  onClick={() => setShowAddStudentModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Enroll Student</span>
                </button>
              </div>

              {/* Filters & Search Bar */}
              <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#0b132b] p-3 rounded-2xl border border-slate-800">
                <div className="relative flex-1 w-full">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search by student name or ID (e.g. Chinedu, EDC/2026/041)..."
                    value={studentSearch}
                    onChange={e => setStudentSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter size={15} className="text-slate-500" />
                  <select
                    value={studentClassFilter}
                    onChange={e => setStudentClassFilter(e.target.value)}
                    className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-teal-500"
                  >
                    <option value="All">All Classes</option>
                    <option value="SS1 Diamond">SS1 Diamond</option>
                    <option value="SS2 Gold">SS2 Gold</option>
                    <option value="SS3 Science">SS3 Science</option>
                  </select>
                </div>
              </div>

              {/* Student Table */}
              <div className="bg-[#0b132b] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider font-semibold">
                      <tr>
                        <th className="py-3.5 px-4">Student ID</th>
                        <th className="py-3.5 px-4">Student Name</th>
                        <th className="py-3.5 px-4">Class</th>
                        <th className="py-3.5 px-4">Email</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4">Avg Score</th>
                        <th className="py-3.5 px-4">Last Active</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredStudents.map(student => (
                        <tr key={student.id} className="hover:bg-slate-900/40 transition-colors">
                          <td className="py-3.5 px-4 font-mono text-teal-400 font-semibold">{student.studentId}</td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img 
                                src={student.avatar} 
                                alt={student.name} 
                                className="w-7 h-7 rounded-full object-cover border border-slate-700"
                              />
                              <span className="font-bold text-white">{student.name}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-300">{student.class}</td>
                          <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">{student.email}</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <span className="w-1 h-1 rounded-full bg-emerald-400" />
                              {student.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono font-bold text-slate-200">{student.avgScore}%</td>
                          <td className="py-3.5 px-4 text-slate-400">{student.lastActive}</td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => setSelectedStudent(student)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 transition-colors"
                                title="View Full Profile"
                              >
                                <Eye size={13} />
                              </button>
                              <button
                                onClick={() => showToast(`Edit form opened for ${student.name}`)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 transition-colors"
                                title="Edit Record"
                              >
                                <Edit size={13} />
                              </button>
                              <button
                                onClick={() => {
                                  setStudents(students.filter(s => s.id !== student.id));
                                  showToast(`Archived student ${student.name}`);
                                }}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/40 text-rose-400 transition-colors"
                                title="Archive Student"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Pagination */}
                <div className="px-4 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Showing {filteredStudents.length} of {students.length} students</span>
                  <div className="flex items-center gap-2">
                    <button className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-50" disabled>
                      Previous
                    </button>
                    <span className="px-2 text-white font-mono">1</span>
                    <button className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-50" disabled>
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TEACHER MANAGEMENT */}
          {activeTab === 'teachers' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Academic Faculty & Teachers</h2>
                  <p className="text-xs text-slate-400">Manage teaching assignments, courses, and class authorizations.</p>
                </div>
                <button
                  onClick={() => setShowAddTeacherModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add Faculty Member</span>
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {teachers.map(teacher => (
                  <div key={teacher.id} className="bg-[#0b132b] border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700 transition-all">
                    <div className="flex items-center gap-3 mb-4">
                      <img 
                        src={teacher.avatar} 
                        alt={teacher.name} 
                        className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-white">{teacher.name}</h4>
                        <span className="text-[10px] text-teal-400 font-mono">{teacher.teacherId}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-slate-300 mb-4 border-t border-b border-slate-800 py-3">
                      <div>
                        <span className="text-slate-400 text-[10px] block">Qualification:</span>
                        <span className="text-slate-200 font-medium">{teacher.qualification}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Assigned Subjects:</span>
                        <span className="text-slate-200 font-medium">{teacher.subjects.join(', ')}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Classes:</span>
                        <span className="text-slate-200 font-medium">{teacher.assignedClasses.join(', ')}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[10px] text-emerald-400 font-semibold">{teacher.lastActive}</span>
                      <button
                        onClick={() => showToast(`Opening profile for ${teacher.name}`)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-semibold transition-colors"
                      >
                        Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: COURSE MANAGEMENT */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Course Management (LMS)</h2>
                  <p className="text-xs text-slate-400">Curricula, lesson plans, assigned educators, and student completion tracking.</p>
                </div>
                <button
                  onClick={() => setShowAddCourseModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Create New Course</span>
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {courses.map(course => (
                  <div key={course.id} className="bg-[#0b132b] border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-teal-500/40 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-teal-400">
                          {course.code}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">
                          {course.class}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-1.5">{course.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">
                        {course.description}
                      </p>

                      <div className="space-y-2 mb-5">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Syllabus Completion</span>
                          <span className="font-mono text-teal-400 font-bold">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                          <div className="bg-teal-500 h-full rounded-full transition-all duration-500" style={{ width: `${course.progress}%` }} />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 mb-4">
                        <div>
                          <span className="text-slate-400 block text-[10px]">Instructor:</span>
                          <span className="font-medium text-slate-200">{course.instructor}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">Lessons:</span>
                          <span className="font-medium text-slate-200">{course.lessonsCount} Modules</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-mono">{course.studentsCount} Students</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => showToast(`Editing syllabus for ${course.title}`)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                        >
                          Syllabus
                        </button>
                        <button
                          onClick={() => showToast(`Resource upload opened for ${course.title}`)}
                          className="px-2.5 py-1 rounded bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 transition-colors"
                        >
                          Add Lesson
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: LEARNING RESOURCE LIBRARY */}
          {activeTab === 'resources' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Offline Learning Resource Library</h2>
                  <p className="text-xs text-slate-400">High-speed local storage: Textbooks, video masterclasses, and past papers.</p>
                </div>
                <button
                  onClick={() => setShowUploadResourceModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Upload Resource</span>
                </button>
              </div>

              {/* Storage Meter */}
              <div className="bg-[#0b132b] p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <HardDrive size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Local SSD Resource Storage</div>
                    <div className="text-[11px] text-slate-400">142.4 GB used of 250 GB campus quota · Zero data bundle charges</div>
                  </div>
                </div>
                <div className="w-full sm:w-64 bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-amber-400 h-full w-[56.8%]" />
                </div>
              </div>

              {/* Category Pills & Search */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex flex-wrap gap-1.5 bg-[#0b132b] p-1.5 rounded-xl border border-slate-800">
                  {['All', 'PDF', 'Video', 'Audio', 'Documents', 'Past Questions'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setResourceCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        resourceCategory === cat ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative flex-1">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search resources by title or subject..."
                    value={resourceSearch}
                    onChange={e => setResourceSearch(e.target.value)}
                    className="w-full bg-[#0b132b] border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Resources List */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredResources.map(res => (
                  <div key={res.id} className="bg-[#0b132b] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-700 transition-all">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          res.category === 'Video' ? 'bg-rose-500/20 text-rose-300' :
                          res.category === 'Audio' ? 'bg-amber-500/20 text-amber-300' :
                          res.category === 'PDF' ? 'bg-blue-500/20 text-blue-300' :
                          'bg-teal-500/20 text-teal-300'
                        }`}>
                          {res.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{res.size}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white mb-1">{res.title}</h4>
                      <p className="text-xs text-slate-400 mb-3 line-clamp-2">{res.description}</p>
                      
                      <div className="text-[10px] text-slate-400 space-y-1 mb-4">
                        <div>Subject: <strong className="text-slate-300">{res.subject}</strong> · {res.class}</div>
                        <div>File: <span className="font-mono text-slate-400">{res.fileName}</span></div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                      <span className="text-[10px] text-slate-400 font-mono">{res.downloads} LAN downloads</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setPreviewResource(res)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-semibold"
                        >
                          Preview
                        </button>
                        <button
                          onClick={() => showToast(`Downloaded "${res.fileName}" instantly via local Gigabit LAN`)}
                          className="px-2.5 py-1 rounded bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold flex items-center gap-1"
                        >
                          <Download size={12} />
                          <span>Get</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: CBT & ASSESSMENT SYSTEM */}
          {activeTab === 'cbt' && (
            <div className="space-y-6">
              {!cbtActive ? (
                // CBT Admin / Portal Overview
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-white">Computer-Based Testing (CBT) Center</h2>
                      <p className="text-xs text-slate-400">Zero-latency exam deployment, question banks, and automated grading.</p>
                    </div>
                    <button
                      onClick={() => showToast('New CBT Exam creator opened')}
                      className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                    >
                      <Plus size={16} />
                      <span>Schedule New Exam</span>
                    </button>
                  </div>

                  {/* Active CBT Exam Card */}
                  <div className="bg-gradient-to-r from-slate-900 to-[#0b132b] border border-teal-500/30 rounded-3xl p-6 sm:p-8 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-mono font-bold">
                        ACTIVE SCHEDULED MOCK EXAM
                      </span>
                      <span className="text-xs text-slate-400 font-mono">Exam Code: EDC-CBT-2026-SS2</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
                      {exam.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mb-6">
                      Covers Computer System Architecture, Local Area Networking (LAN), Star/Mesh Topologies, CPU cache memory, and Relational Databases.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-t border-b border-slate-800 mb-6 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Duration:</span>
                        <strong className="text-white text-sm font-mono">{exam.durationMinutes} Minutes</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Questions:</span>
                        <strong className="text-white text-sm font-mono">{exam.questions.length} Items</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Target Class:</span>
                        <strong className="text-teal-400 text-sm font-mono">{exam.class}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Lab Status:</span>
                        <strong className="text-emerald-400 text-sm font-mono">100% Ready (Offline)</strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        onClick={handleStartCbt}
                        className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-teal-500/25 flex items-center gap-2 cursor-pointer"
                      >
                        <span>Start Interactive CBT Mock Exam</span>
                        <ArrowRight size={16} />
                      </button>
                      <button
                        onClick={() => showToast('Question bank viewer opened')}
                        className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                      >
                        Edit Question Bank
                      </button>
                    </div>
                  </div>

                  {/* Past Exam Results Table */}
                  <div className="bg-[#0b132b] border border-slate-800 rounded-2xl p-5">
                    <h4 className="text-sm font-bold text-white mb-3">Recent Class Assessment Results</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-900/60 text-slate-400 border-b border-slate-800 text-[10px] uppercase">
                          <tr>
                            <th className="py-2.5 px-3">Student Name</th>
                            <th className="py-2.5 px-3">Subject</th>
                            <th className="py-2.5 px-3">Score</th>
                            <th className="py-2.5 px-3">Status</th>
                            <th className="py-2.5 px-3">Date Completed</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                          {students.slice(0, 4).map(st => (
                            <tr key={st.id}>
                              <td className="py-2.5 px-3 font-semibold text-white">{st.name}</td>
                              <td className="py-2.5 px-3 text-slate-300">Computer Studies Mock</td>
                              <td className="py-2.5 px-3 font-mono font-bold text-teal-400">{st.avgScore}%</td>
                              <td className="py-2.5 px-3">
                                <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400">PASSED</span>
                              </td>
                              <td className="py-2.5 px-3 text-slate-400">2026-09-22</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : cbtCompleted && cbtResult ? (
                // CBT Result Analysis Screen
                <div className="max-w-2xl mx-auto bg-[#0b132b] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-teal-500/20 text-teal-400 mx-auto flex items-center justify-center">
                    <Award size={36} />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold tracking-widest text-teal-400">Examination Submitted</span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">CBT Performance Analysis</h3>
                    <p className="text-xs text-slate-400 mt-1">Computer Studies — SS2 Mock Examination</p>
                  </div>

                  {/* Score Dial */}
                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 max-w-sm mx-auto">
                    <div className="text-5xl font-black text-white font-mono">{cbtResult.percentage}%</div>
                    <div className="text-xs text-slate-400 mt-1">Final Graded Score</div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-left text-xs">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 text-[10px] block">Correct Answers:</span>
                      <strong className="text-emerald-400 font-mono text-sm">{cbtResult.correct} / {exam.questions.length}</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 text-[10px] block">Incorrect Answers:</span>
                      <strong className="text-rose-400 font-mono text-sm">{cbtResult.incorrect}</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 text-[10px] block">Time Used:</span>
                      <strong className="text-slate-200 font-mono text-sm">
                        {Math.floor((15 * 60 - cbtTimeLeft) / 60)}m {((15 * 60 - cbtTimeLeft) % 60)}s
                      </strong>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-left text-xs text-slate-300">
                    <span className="font-bold text-white block mb-1">Diagnostic Review:</span>
                    Excellent grasp of Local Area Network (LAN) topologies and server architecture concepts. Review cache memory latency formulas prior to term finals.
                  </div>

                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => setCbtActive(false)}
                      className="px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs"
                    >
                      Return to CBT Center
                    </button>
                    <button
                      onClick={handleStartCbt}
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                    >
                      Retake Mock
                    </button>
                  </div>
                </div>
              ) : (
                // Live Student CBT Screen with Timer
                <div className="max-w-3xl mx-auto bg-[#0b132b] border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                  {/* Top Bar with Live Timer */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-teal-400 tracking-wider">EduCore CBT Engine</span>
                      <h4 className="text-sm font-bold text-white">{exam.title}</h4>
                    </div>

                    <div className="flex items-center gap-2 bg-slate-900 px-3.5 py-1.5 rounded-xl border border-slate-800 font-mono text-xs">
                      <Clock size={14} className="text-amber-400" />
                      <span className="text-slate-400">Time Left:</span>
                      <span className="text-amber-400 font-bold">
                        {Math.floor(cbtTimeLeft / 60)}:{cbtTimeLeft % 60 < 10 ? `0${cbtTimeLeft % 60}` : cbtTimeLeft % 60}
                      </span>
                    </div>
                  </div>

                  {/* Question Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Question {cbtQuestionIdx + 1} of {exam.questions.length}</span>
                      <span>{Math.round(((cbtQuestionIdx + 1) / exam.questions.length) * 100)}% Completed</span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-teal-500 h-full transition-all duration-300"
                        style={{ width: `${((cbtQuestionIdx + 1) / exam.questions.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Question Content */}
                  <div className="py-2">
                    <p className="text-base sm:text-lg font-semibold text-white leading-relaxed">
                      {exam.questions[cbtQuestionIdx].question}
                    </p>
                  </div>

                  {/* Options List */}
                  <div className="space-y-3">
                    {exam.questions[cbtQuestionIdx].options.map((opt, optIdx) => {
                      const isSelected = cbtAnswers[cbtQuestionIdx] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => {
                            setCbtAnswers({ ...cbtAnswers, [cbtQuestionIdx]: optIdx });
                          }}
                          className={`
                            w-full p-4 rounded-xl text-left text-xs sm:text-sm font-medium border transition-all flex items-center gap-3 cursor-pointer
                            ${isSelected 
                              ? 'bg-teal-500/20 border-teal-500 text-white font-semibold shadow-md shadow-teal-500/10' 
                              : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:border-slate-700'
                            }
                          `}
                        >
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-mono shrink-0 ${
                            isSelected ? 'bg-teal-500 border-teal-400 text-slate-950 font-bold' : 'border-slate-700 text-slate-400'
                          }`}>
                            {String.fromCharCode(65 + optIdx)}
                          </div>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Question Palette Shortcuts */}
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
                    <button
                      onClick={() => setCbtQuestionIdx(prev => Math.max(0, prev - 1))}
                      disabled={cbtQuestionIdx === 0}
                      className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white disabled:opacity-40"
                    >
                      Previous
                    </button>

                    <div className="flex gap-1 overflow-x-auto py-1">
                      {exam.questions.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCbtQuestionIdx(i)}
                          className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all ${
                            cbtQuestionIdx === i
                              ? 'bg-teal-500 text-slate-950'
                              : cbtAnswers[i] !== undefined
                                ? 'bg-teal-950/60 border border-teal-500/40 text-teal-300'
                                : 'bg-slate-900 text-slate-500 border border-slate-800'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>

                    {cbtQuestionIdx < exam.questions.length - 1 ? (
                      <button
                        onClick={() => setCbtQuestionIdx(prev => prev + 1)}
                        className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 text-xs font-bold hover:bg-teal-400"
                      >
                        Next
                      </button>
                    ) : (
                      <button
                        onClick={handleFinishCbt}
                        className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black"
                      >
                        Submit Exam
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 7: AI LEARNING ASSISTANT ("EduCore AI") */}
          {activeTab === 'ai' && (
            <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col bg-[#0b132b] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="p-4 sm:p-5 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-slate-950 font-bold">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-bold text-white">EduCore AI</h2>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20">
                        Intelligent Learning Assistant
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">Offline knowledge index · Nigerian Curriculum Tutor</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setAiMessages([{
                        sender: 'ai',
                        text: 'Chat cleared. How can I assist you with your courses or revision today?',
                        time: 'Just now'
                      }]);
                      showToast('Conversation cleared');
                    }}
                    className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700"
                  >
                    Clear Chat
                  </button>
                </div>
              </div>

              {/* Chat Message Scroll */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
                  <strong>Notice:</strong> This is an AI-assisted learning interface demonstration running on a simulated local knowledge base.
                </div>

                {aiMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] sm:max-w-xl rounded-2xl p-4 leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-teal-500 text-slate-950 font-medium rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none whitespace-pre-line'
                    }`}>
                      {msg.text}
                      <div className={`text-[10px] mt-2 font-mono ${msg.sender === 'user' ? 'text-teal-950/70' : 'text-slate-500'}`}>
                        {msg.time}
                      </div>
                    </div>
                  </div>
                ))}

                {aiLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 text-xs text-teal-400 flex items-center gap-2">
                      <RefreshCw size={14} className="animate-spin" />
                      <span>Synthesizing syllabus explanation...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Suggested Questions Pills */}
              <div className="px-4 py-2 bg-slate-900/60 border-t border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
                <span className="text-[10px] text-slate-500 shrink-0">Try asking:</span>
                {[
                  'Explain computer networking in simple terms.',
                  'Generate practice questions on binary arithmetic.',
                  'Summarize lesson on photosynthesis in plants.',
                  'Create revision notes on the 1999 Nigerian Constitution.'
                ].map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendAi(prompt)}
                    className="whitespace-nowrap px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] border border-slate-700 shrink-0 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Input Box */}
              <div className="p-4 bg-slate-900 border-t border-slate-800">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSendAi(); }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder="Ask a question, explain a topic, generate practice questions..."
                    value={aiInput}
                    onChange={e => setAiInput(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                  />
                  <button
                    type="submit"
                    disabled={!aiInput.trim() || aiLoading}
                    className="px-4 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold transition-all cursor-pointer"
                  >
                    <Send size={16} />
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 8: SERVER STATUS (CRITICAL SELF-HOSTED CAPABILITY) */}
          {activeTab === 'server' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Server size={22} className="text-teal-400" />
                    <span>EduCore On-Premise Server Status</span>
                  </h2>
                  <p className="text-xs text-slate-400">Real-time local hardware telemetry, LAN routing, and process monitoring.</p>
                </div>
                <div className="text-xs font-mono bg-teal-500/10 text-teal-300 border border-teal-500/20 px-3 py-1.5 rounded-xl">
                  Host: 192.168.1.100 · Port 8080
                </div>
              </div>

              {/* Live Metric Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Server State</div>
                  <div className="text-2xl font-black text-emerald-400 font-mono flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    ONLINE
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Uptime: 14 days 06 hours</div>
                </div>

                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">CPU Usage</div>
                  <div className="text-2xl font-black text-white font-mono">42%</div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-teal-400 h-full w-[42%]" />
                  </div>
                </div>

                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">RAM Consumption</div>
                  <div className="text-2xl font-black text-white font-mono">61%</div>
                  <div className="text-[10px] text-slate-400 mt-1">9.8 GB / 16.0 GB DDR4</div>
                </div>

                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Local SSD Storage</div>
                  <div className="text-2xl font-black text-amber-400 font-mono">68%</div>
                  <div className="text-[10px] text-slate-400 mt-1">340 GB of 500 GB used</div>
                </div>
              </div>

              {/* Network Architecture Visualization */}
              <div className="bg-[#0b132b] border border-slate-800 rounded-3xl p-6 sm:p-8">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="text-xs uppercase font-bold tracking-widest text-teal-400">Offline Topology</span>
                  <h3 className="text-xl font-bold text-white mt-1">Campus Local Network Architecture</h3>
                  <p className="text-xs text-slate-400">How EduCore functions completely isolated from public internet dependency.</p>
                </div>

                <div className="flex flex-col items-center space-y-4 max-w-2xl mx-auto">
                  {/* Layer 1: Users */}
                  <div className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs font-bold text-white uppercase tracking-wider">LOCAL USERS</div>
                    <div className="text-xs text-slate-400 mt-1">
                      Students in Computer Lab (40 PCs) · Teachers in Staff Room (Laptops) · Library Tablets (Wi-Fi)
                    </div>
                  </div>

                  <div className="text-teal-400 font-mono text-xs font-bold flex items-center gap-1">
                    ↓ Gigabit Ethernet Switch & Ubiquiti Campus Wi-Fi APs
                  </div>

                  {/* Layer 2: Network */}
                  <div className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                    <div className="text-xs font-bold text-white uppercase tracking-wider">LOCAL NETWORK (LAN)</div>
                    <div className="text-xs text-slate-400 mt-1">
                      Internal Subnet 192.168.1.0/24 · Local DHCP Server · Zero Bandwidth Metering
                    </div>
                  </div>

                  <div className="text-teal-400 font-mono text-xs font-bold flex items-center gap-1">
                    ↓ Port 8080 / Nginx Reverse Proxy
                  </div>

                  {/* Layer 3: Server */}
                  <div className="w-full p-5 rounded-2xl bg-gradient-to-r from-teal-950/40 via-slate-900 to-teal-950/40 border-2 border-teal-500/60 text-center shadow-xl">
                    <div className="inline-flex items-center gap-2 text-teal-300 font-black text-base">
                      <Server size={20} />
                      <span>EDUCORE ON-PREMISE SERVER (192.168.1.100)</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">Ubuntu Server 24.04 LTS · Node.js Core · Micro-Services</div>
                  </div>

                  {/* Layer 4: Services */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 w-full text-center text-xs">
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                      <Database size={16} className="text-teal-400 mx-auto mb-1" />
                      <div className="font-bold text-white">Database</div>
                      <div className="text-[10px] text-emerald-400">PostgreSQL</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                      <BookOpen size={16} className="text-blue-400 mx-auto mb-1" />
                      <div className="font-bold text-white">LMS</div>
                      <div className="text-[10px] text-emerald-400">Curricula</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                      <FolderArchive size={16} className="text-amber-400 mx-auto mb-1" />
                      <div className="font-bold text-white">Resources</div>
                      <div className="text-[10px] text-emerald-400">Local SSD</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                      <Award size={16} className="text-purple-400 mx-auto mb-1" />
                      <div className="font-bold text-white">CBT Core</div>
                      <div className="text-[10px] text-emerald-400">&lt; 5ms Latency</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 col-span-2 sm:col-span-1">
                      <Sparkles size={16} className="text-teal-400 mx-auto mb-1" />
                      <div className="font-bold text-white">AI Assistant</div>
                      <div className="text-[10px] text-emerald-400">Local Index</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-400">
                  <span className="font-semibold text-slate-300">Notice:</span> Demo environment — server metrics shown are simulated to illustrate enterprise on-premise monitoring capability.
                </div>
              </div>

              {/* Console Telemetry Logs */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-slate-300">
                <div className="text-[10px] uppercase font-bold text-teal-400 mb-2">Live Host Telemetry Stream</div>
                <div className="space-y-1">
                  {serverLogs.map((log, i) => (
                    <div key={i} className="text-[11px] text-slate-400">{log}</div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: STUDENT PORTAL (EXPERIENCE AS A STUDENT) */}
          {(activeTab === 'student-portal' || (role === 'student' && activeTab === 'dashboard')) && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-teal-950/40 via-slate-900 to-[#0b132b] border border-teal-500/20 rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase font-bold text-teal-400 tracking-wider">Student Portal · SS2 Gold</span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">Welcome back, Chinedu Okafor!</h2>
                    <p className="text-xs text-slate-400 mt-1">Student ID: EDC/2026/041 · Apex Comprehensive Academy, Abuja</p>
                  </div>
                  <button
                    onClick={() => { setActiveTab('cbt'); handleStartCbt(); }}
                    className="px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 shrink-0 cursor-pointer"
                  >
                    <Award size={16} />
                    <span>Take SS2 Mock CBT</span>
                  </button>
                </div>
              </div>

              {/* Top Student KPI Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Enrolled Courses</div>
                  <div className="text-2xl font-black text-white font-mono">6</div>
                  <div className="text-[10px] text-teal-400 mt-1">All Term 1 Subjects</div>
                </div>
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Completed Lessons</div>
                  <div className="text-2xl font-black text-teal-400 font-mono">42</div>
                  <div className="text-[10px] text-slate-400 mt-1">Out of 58 modules</div>
                </div>
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Pending Assessments</div>
                  <div className="text-2xl font-black text-amber-400 font-mono">1</div>
                  <div className="text-[10px] text-amber-300 mt-1">Computer Studies Mock</div>
                </div>
                <div className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Average Score</div>
                  <div className="text-2xl font-black text-emerald-400 font-mono">84%</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Top 5% of class</div>
                </div>
              </div>

              {/* My Courses Progress */}
              <div className="bg-[#0b132b] border border-slate-800 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white mb-4">My Enrolled Courses & Progress</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { title: 'Computer Science (CSC 201)', teacher: 'Engr. Fatima Usman', progress: 85, next: 'Unit 4: Data Security' },
                    { title: 'Mathematics (MTH 201)', teacher: 'Mr. Babatunde Alabi', progress: 74, next: 'Circle Theorems Proofs' },
                    { title: 'English Language (ENG 201)', teacher: 'Mrs. Grace Okon', progress: 90, next: 'Formal Argumentative Essays' },
                    { title: 'Web Development (WBD 301)', teacher: 'Uchechukwu O.', progress: 60, next: 'CSS Flexbox Layouts' },
                  ].map((c, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="text-sm font-bold text-white">{c.title}</div>
                          <div className="text-xs text-slate-400">{c.teacher}</div>
                        </div>
                        <span className="text-xs font-mono font-bold text-teal-400">{c.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden mb-3">
                        <div className="bg-teal-500 h-full rounded-full" style={{ width: `${c.progress}%` }} />
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 text-[11px]">Next: <strong className="text-slate-200">{c.next}</strong></span>
                        <button 
                          onClick={() => showToast(`Opened lesson for ${c.title}`)}
                          className="text-teal-400 hover:underline font-semibold"
                        >
                          Continue →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 10: TEACHER PORTAL */}
          {(activeTab === 'teacher-portal' || (role === 'teacher' && activeTab === 'dashboard')) && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-teal-950/40 via-slate-900 to-[#0b132b] border border-teal-500/20 rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase font-bold text-teal-400 tracking-wider">Faculty Portal</span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">Engr. Fatima Usman</h2>
                    <p className="text-xs text-slate-400 mt-1">Department of Computer Studies & Digital Technologies</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowUploadResourceModal(true)}
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
                    >
                      Upload Lesson PDF
                    </button>
                    <button
                      onClick={() => showToast('New Assessment builder opened')}
                      className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs"
                    >
                      Create Assessment
                    </button>
                  </div>
                </div>
              </div>

              {/* My Assigned Classes */}
              <div className="grid sm:grid-cols-3 gap-4">
                {['SS1 Diamond (42 Students)', 'SS2 Gold (48 Students)', 'SS3 Science (38 Students)'].map((cls, i) => (
                  <div key={i} className="bg-[#0b132b] border border-slate-800 p-4 rounded-2xl">
                    <div className="text-xs text-slate-400 mb-1">Class Stream</div>
                    <div className="text-base font-bold text-white">{cls}</div>
                    <div className="mt-3 flex justify-between items-center text-xs">
                      <span className="text-teal-400 font-mono">100% Attendance</span>
                      <button 
                        onClick={() => showToast(`Roster loaded for ${cls}`)}
                        className="text-xs text-slate-300 hover:text-white underline"
                      >
                        View Class
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 11: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">Institutional Performance Analytics</h2>
                <p className="text-xs text-slate-400">Cohort data, attendance trends, and CBT diagnostic benchmarks.</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-[#0b132b] border border-slate-800 p-5 rounded-2xl">
                  <h3 className="text-sm font-bold text-white mb-4">Subject Mastery Distribution</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { subject: 'Comp Science', score: 86 },
                        { subject: 'Maths', score: 74 },
                        { subject: 'English', score: 81 },
                        { subject: 'Basic Sci', score: 78 },
                        { subject: 'Web Dev', score: 89 },
                        { subject: 'Data Proc', score: 82 },
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="subject" stroke="#64748b" fontSize={10} />
                        <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '11px' }} />
                        <Bar dataKey="score" fill="#14b8a6" radius={[6, 6, 0, 0]} name="Average Score %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-[#0b132b] border border-slate-800 p-5 rounded-2xl">
                  <h3 className="text-sm font-bold text-white mb-4">Resource Download Volume by Format</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie 
                          data={[
                            { name: 'PDF Handbooks', value: 45 },
                            { name: 'Video Lectures', value: 30 },
                            { name: 'Past Questions', value: 15 },
                            { name: 'Audio Drills', value: 10 }
                          ]} 
                          cx="50%" 
                          cy="50%" 
                          outerRadius={80} 
                          fill="#8884d8" 
                          dataKey="value"
                          label
                        >
                          <Cell fill="#14b8a6" />
                          <Cell fill="#3b82f6" />
                          <Cell fill="#f59e0b" />
                          <Cell fill="#a855f7" />
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '11px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 12: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">EduCore System Configuration</h2>
                <p className="text-xs text-slate-400">Institutional branding, local network settings, and security controls.</p>
              </div>

              <div className="bg-[#0b132b] border border-slate-800 rounded-2xl p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-white mb-3">School Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Institution Name</label>
                      <input 
                        type="text" 
                        defaultValue="Apex Comprehensive Academy, Abuja" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Academic Session</label>
                      <input 
                        type="text" 
                        defaultValue="2026/2027 Academic Session (Term 1)" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <h3 className="text-sm font-bold text-white mb-3">Local Network (LAN) Settings</h3>
                  <div className="grid sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Static Host IP</label>
                      <input 
                        type="text" 
                        defaultValue="192.168.1.100" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-teal-400 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Subnet Mask</label>
                      <input 
                        type="text" 
                        defaultValue="255.255.255.0" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Gateway</label>
                      <input 
                        type="text" 
                        defaultValue="192.168.1.1" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={() => showToast('Settings saved to local config.json')}
                    className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* FALLBACK / OTHER TABS (Classes, Attendance, Roles) */}
          {(activeTab === 'classes' || activeTab === 'attendance' || activeTab === 'roles') && (
            <div className="bg-[#0b132b] border border-slate-800 rounded-2xl p-8 text-center max-w-xl mx-auto space-y-4">
              <School size={36} className="text-teal-400 mx-auto" />
              <h3 className="text-lg font-bold text-white capitalize">{activeTab} Management Module</h3>
              <p className="text-xs text-slate-400">
                All 12 class streams and user roles are synchronized with the local SQLite/PostgreSQL schema.
              </p>
              <button
                onClick={() => setActiveTab('dashboard')}
                className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: ADD STUDENT */}
      {showAddStudentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b132b] border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Enroll New Student</h3>
              <button onClick={() => setShowAddStudentModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <form onSubmit={e => {
              e.preventDefault();
              const created: Student = {
                id: `std-${Date.now()}`,
                name: newStudent.name,
                studentId: `EDC/2026/0${students.length + 41}`,
                class: newStudent.class,
                email: newStudent.email || `${newStudent.name.toLowerCase().replace(/\s+/g, '.')}@student.local`,
                status: 'Active',
                lastActive: 'Just now',
                avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
                attendanceRate: 100,
                avgScore: 80,
                enrolledCourses: ['Computer Science', 'Mathematics', 'English Language'],
                recentScores: [{ subject: 'Computer Studies', score: 85, date: '2026-09-26' }],
                guardianName: newStudent.guardianName || 'Guardian',
                guardianPhone: newStudent.guardianPhone || '+234 800 000 0000'
              };
              setStudents([created, ...students]);
              setShowAddStudentModal(false);
              setNewStudent({ name: '', class: 'SS2 Gold', email: '', guardianName: '', guardianPhone: '' });
              showToast(`Enrolled student ${created.name} (${created.studentId})`);
            }} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1">Student Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Fatima Yusuf"
                  value={newStudent.name}
                  onChange={e => setNewStudent({ ...newStudent, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="text-slate-300 block mb-1">Class Assigned</label>
                <select
                  value={newStudent.class}
                  onChange={e => setNewStudent({ ...newStudent, class: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="SS1 Diamond">SS1 Diamond</option>
                  <option value="SS2 Gold">SS2 Gold</option>
                  <option value="SS3 Science">SS3 Science</option>
                </select>
              </div>
              <div>
                <label className="text-slate-300 block mb-1">Parent / Guardian Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Alhaji Yusuf Mohammed"
                  value={newStudent.guardianName}
                  onChange={e => setNewStudent({ ...newStudent, guardianName: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-teal-500"
                />
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowAddStudentModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 font-bold"
                >
                  Enroll
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VIEW STUDENT PROFILE */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b132b] border border-slate-700 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <img 
                  src={selectedStudent.avatar} 
                  alt={selectedStudent.name}
                  className="w-12 h-12 rounded-full object-cover border border-teal-500/40"
                />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedStudent.name}</h3>
                  <div className="text-xs text-teal-400 font-mono">{selectedStudent.studentId} · {selectedStudent.class}</div>
                </div>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Attendance Rate:</span>
                <strong className="text-emerald-400 font-mono text-sm">{selectedStudent.attendanceRate}%</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Average Score:</span>
                <strong className="text-teal-400 font-mono text-sm">{selectedStudent.avgScore}%</strong>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-300 mb-2">Enrolled Courses:</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedStudent.enrolledCourses.map((c, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-teal-300 text-[11px]">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-300 mb-2">Recent CBT Assessment Scores:</div>
              <div className="space-y-1.5 text-xs">
                {selectedStudent.recentScores.map((sc, i) => (
                  <div key={i} className="flex justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                    <span className="text-slate-300">{sc.subject}</span>
                    <span className="font-mono font-bold text-teal-400">{sc.score}% ({sc.date})</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs text-slate-400 pt-2 border-t border-slate-800">
              Guardian: <strong className="text-slate-200">{selectedStudent.guardianName}</strong> ({selectedStudent.guardianPhone})
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-5 py-2 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PREVIEW RESOURCE */}
      {previewResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b132b] border border-slate-700 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-teal-400" />
                <h3 className="text-sm font-bold text-white">{previewResource.title}</h3>
              </div>
              <button onClick={() => setPreviewResource(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-2">
              <div><strong>Subject:</strong> {previewResource.subject} · {previewResource.class}</div>
              <div><strong>Category:</strong> {previewResource.category}</div>
              <div><strong>File Name:</strong> <span className="font-mono text-teal-300">{previewResource.fileName}</span></div>
              <div><strong>Size:</strong> {previewResource.size} (Stored locally on campus micro-server)</div>
              <div><strong>Description:</strong> {previewResource.description}</div>
            </div>

            <div className="p-8 rounded-xl bg-slate-950/80 border border-dashed border-slate-800 text-center">
              <p className="text-xs text-slate-400 italic">
                Offline High-Definition Preview Mode: Ready for campus browser rendering without internet.
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[10px] text-emerald-400">Status: Verified Local Copy</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setPreviewResource(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    showToast(`Downloaded ${previewResource.fileName} directly via LAN`);
                    setPreviewResource(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                >
                  <Download size={13} />
                  <span>Download Local Copy</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

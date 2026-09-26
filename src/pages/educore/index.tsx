import React, { useState } from 'react';
import { EduCoreLanding } from './EduCoreLanding';
import { EduCoreApp } from './EduCoreApp';
import { GraduationCap, Lock, Mail, ArrowRight, UserCheck, KeyRound } from 'lucide-react';
import { SEO } from '../../components/SEO';

export const EduCorePage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'landing' | 'app'>('landing');
  const [currentRole, setCurrentRole] = useState<'admin' | 'teacher' | 'student'>('admin');
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('admin@educore.local');
  const [loginPassword, setLoginPassword] = useState('demo123');
  const [rememberMe, setRememberMe] = useState(true);

  const handleLaunchDemo = (role: 'admin' | 'teacher' | 'student' = 'admin') => {
    setCurrentRole(role);
    setViewMode('app');
    window.scrollTo(0, 0);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let selectedRole: 'admin' | 'teacher' | 'student' = 'admin';
    if (loginEmail.includes('teacher')) selectedRole = 'teacher';
    else if (loginEmail.includes('student')) selectedRole = 'student';
    
    setCurrentRole(selectedRole);
    setShowLoginModal(false);
    setViewMode('app');
    window.scrollTo(0, 0);
  };

  const selectPresetCredential = (email: string, role: 'admin' | 'teacher' | 'student') => {
    setLoginEmail(email);
    setLoginPassword('demo123');
    setCurrentRole(role);
  };

  return (
    <>
      <SEO 
        title="EduCore | Offline Education & LMS Platform | Uchetech Studios"
        description="EduCore is a self-hosted on-premise education platform, CBT examination system, and AI-assisted LMS designed for schools in Nigeria to operate without internet dependency."
        keywords="EduCore, Offline LMS Nigeria, Self-Hosted Education Platform Abuja, CBT System Nigeria, On-Premise School Software"
        url="https://www.uchetechstudiosng.com.ng/portfolio/educore"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Portfolio", url: "/portfolio" },
          { name: "EduCore", url: "/portfolio/educore" }
        ]}
      />

      {viewMode === 'landing' ? (
        <EduCoreLanding 
          onLaunchDemo={handleLaunchDemo}
          onOpenLogin={() => setShowLoginModal(true)}
        />
      ) : (
        <EduCoreApp 
          initialRole={currentRole}
          onBackToLanding={() => setViewMode('landing')}
        />
      )}

      {/* Demo Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0b132b] border border-slate-700 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-sm"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">EduCore Gateway</h3>
                <p className="text-xs text-slate-400">Campus Intranet Sign In (192.168.1.100)</p>
              </div>
            </div>

            {/* Quick Demo Credentials Switcher */}
            <div className="mb-5 p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                Click demo role to auto-fill credentials:
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => selectPresetCredential('admin@educore.local', 'admin')}
                  className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all ${
                    loginEmail.includes('admin') ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Admin
                </button>
                <button
                  type="button"
                  onClick={() => selectPresetCredential('teacher@educore.local', 'teacher')}
                  className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all ${
                    loginEmail.includes('teacher') ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Teacher
                </button>
                <button
                  type="button"
                  onClick={() => selectPresetCredential('student@educore.local', 'student')}
                  className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all ${
                    loginEmail.includes('student') ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Student
                </button>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 block mb-1.5 font-medium">Email or Username</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-white focus:outline-none focus:border-teal-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 block mb-1.5 font-medium">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-white focus:outline-none focus:border-teal-500 font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="rounded bg-slate-900 border-slate-700 text-teal-500"
                  />
                  <span>Remember me</span>
                </label>
                <button 
                  type="button" 
                  onClick={() => alert('Demo environment: Passwords can be reset via the Admin Users & Roles tab.')} 
                  className="text-teal-400 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <span>Sign In to EduCore</span>
                <ArrowRight size={16} />
              </button>

              <div className="text-[11px] text-slate-500 text-center pt-2">
                Connected to Local Node: <strong className="text-slate-400 font-mono">192.168.1.100</strong>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

import React, { useState } from 'react';
import { StockFlowLanding } from './StockFlowLanding';
import { StockFlowApp } from './StockFlowApp';
import { Boxes, Lock, Mail, ArrowRight } from 'lucide-react';
import { SEO } from '../../components/SEO';

export const StockFlowPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'landing' | 'app'>('landing');
  const [currentRole, setCurrentRole] = useState<'admin' | 'manager' | 'cashier' | 'inventory'>('admin');
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Form State
  const [loginEmail, setLoginEmail] = useState('admin@stockflow.local');
  const [loginPassword, setLoginPassword] = useState('demo123');
  const [rememberMe, setRememberMe] = useState(true);

  const handleLaunchDemo = (role: 'admin' | 'manager' | 'cashier' | 'inventory' = 'admin') => {
    setCurrentRole(role);
    setViewMode('app');
    window.scrollTo(0, 0);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let selectedRole: 'admin' | 'manager' | 'cashier' | 'inventory' = 'admin';
    if (loginEmail.includes('cashier')) selectedRole = 'cashier';
    else if (loginEmail.includes('manager')) selectedRole = 'manager';
    else if (loginEmail.includes('inventory')) selectedRole = 'inventory';

    setCurrentRole(selectedRole);
    setShowLoginModal(false);
    setViewMode('app');
    window.scrollTo(0, 0);
  };

  const selectPresetCredential = (email: string, role: 'admin' | 'manager' | 'cashier' | 'inventory') => {
    setLoginEmail(email);
    setLoginPassword('demo123');
    setCurrentRole(role);
  };

  return (
    <>
      <SEO 
        title="StockFlow Pro | Inventory & POS Management System | Uchetech Studios"
        description="StockFlow Pro is a modern point of sale, inventory tracking, invoice generator, and business management web application built by Uchetech Studiosng."
        keywords="StockFlow Pro, POS System Nigeria, Inventory Management Software Abuja, Retail POS Software, SME Business Software Nigeria"
        url="https://www.uchetechstudiosng.com.ng/portfolio/stockflow"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Portfolio", url: "/portfolio" },
          { name: "StockFlow Pro", url: "/portfolio/stockflow" }
        ]}
      />

      {viewMode === 'landing' ? (
        <StockFlowLanding 
          onLaunchDemo={handleLaunchDemo}
          onOpenLogin={() => setShowLoginModal(true)}
        />
      ) : (
        <StockFlowApp 
          initialRole={currentRole}
          onBackToLanding={() => setViewMode('landing')}
        />
      )}

      {/* Demo Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0b1323] border border-slate-700 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-sm"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 font-black shadow-lg">
                <Boxes size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">StockFlow Pro Sign In</h3>
                <p className="text-xs text-slate-400">Store Management Access</p>
              </div>
            </div>

            {/* Role Credentials Pill Switcher */}
            <div className="mb-5 p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                Click demo role to auto-fill credentials:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => selectPresetCredential('admin@stockflow.local', 'admin')}
                  className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all ${
                    loginEmail.includes('admin') ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Admin
                </button>
                <button
                  type="button"
                  onClick={() => selectPresetCredential('manager@stockflow.local', 'manager')}
                  className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all ${
                    loginEmail.includes('manager') ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Manager
                </button>
                <button
                  type="button"
                  onClick={() => selectPresetCredential('cashier@stockflow.local', 'cashier')}
                  className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all ${
                    loginEmail.includes('cashier') ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Cashier
                </button>
                <button
                  type="button"
                  onClick={() => selectPresetCredential('inventory@stockflow.local', 'inventory')}
                  className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all ${
                    loginEmail.includes('inventory') ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Inventory
                </button>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 block mb-1.5 font-medium">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 font-mono"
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
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="rounded bg-slate-900 border-slate-700 text-emerald-500"
                  />
                  <span>Remember me</span>
                </label>
                <button 
                  type="button" 
                  onClick={() => alert('Demo Mode: Click any role button above to auto-authenticate.')} 
                  className="text-emerald-400 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <span>Log In to Dashboard</span>
                <ArrowRight size={16} />
              </button>

              <div className="text-[11px] text-slate-500 text-center pt-2">
                Demo Account: <strong className="text-slate-400 font-mono">admin@stockflow.local</strong> / <strong className="text-slate-400 font-mono">demo123</strong>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

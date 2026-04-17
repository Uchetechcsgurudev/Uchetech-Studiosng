import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  Shield, 
  Database, 
  Globe, 
  Bell, 
  Lock, 
  Cloud, 
  Terminal,
  Save,
  RefreshCcw,
  Zap,
  Eye,
  EyeOff
} from 'lucide-react';
import { SEO } from '../../components/SEO';

export const SettingsPage = () => {
  const [showApiKey, setShowApiKey] = useState(false);

  return (
    <div className="space-y-12">
      <SEO title="System Settings | Admin" description="Platform configuration" />
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <Settings className="text-gray-400" /> Platform Configuration
          </h1>
          <p className="text-gray-500 font-medium tracking-tight">Manage core system variables and administrative security</p>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-brand-blue text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-brand-blue/20 hover:scale-[1.02] transition-all">
          <Save size={20} /> Deploy Changes
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* AI Settings */}
          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center">
                <Zap size={24} />
              </div>
              <h3 className="text-2xl font-black text-gray-900">AI Intelligence Core</h3>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[32px] border border-gray-100">
                <div>
                  <h4 className="font-bold text-gray-900">Global Processing Model</h4>
                  <p className="text-xs text-gray-500">Select active Gemini engine for image analysis</p>
                </div>
                <select className="bg-white px-4 py-2 border border-gray-100 rounded-xl text-xs font-black uppercase tracking-widest outline-none">
                  <option>Gemini 1.5 Pro</option>
                  <option>Gemini 1.5 Flash</option>
                  <option>Stable Diffusion XL</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[32px] border border-gray-100">
                <div>
                  <h4 className="font-bold text-gray-900">High-Fidelity Mode</h4>
                  <p className="text-xs text-gray-500">Prioritize quality over processing speed</p>
                </div>
                <div className="w-14 h-8 bg-brand-blue rounded-full p-1 cursor-pointer">
                  <div className="w-6 h-6 bg-white rounded-full translate-x-6" />
                </div>
              </div>
            </div>
          </div>

          {/* Security Config */}
          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-red-100 text-brand-red rounded-2xl flex items-center justify-center">
                <Shield size={24} />
              </div>
              <h3 className="text-2xl font-black text-gray-900">Security & Infrastructure</h3>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Platform Secret Key</label>
                <div className="relative">
                  <input 
                    type={showApiKey ? 'text' : 'password'} 
                    readOnly
                    value="sk_test_51MzE4cUSLke8S8v88J8k8J8k8J8k8J8k8J8k"
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-xs font-mono font-bold outline-none"
                  />
                  <button 
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-all"
                  >
                    {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <button className="flex items-center justify-center gap-3 py-4 border-2 border-gray-100 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 transition-all">
                  <RefreshCcw size={18} /> Rotate Keys
                </button>
                <button className="flex items-center justify-center gap-3 py-4 border-2 border-gray-100 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 transition-all">
                  <Cloud size={18} /> Cloud Status
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-brand-dark p-10 rounded-[48px] text-white overflow-hidden relative">
            <Terminal className="absolute -bottom-4 -right-4 text-white/10" size={140} />
            <h3 className="text-xl font-bold mb-6">System Health</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">Node Version</span>
                <span className="font-mono">v20.12.2</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">DB Engine</span>
                <span className="font-mono">Firestore Ent</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">Uptime</span>
                <span className="font-mono text-green-400">99.98%</span>
              </div>
            </div>
            <div className="mt-10 pt-8 border-t border-white/10">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Real-time Pulse Active</span>
               </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Backup Registry</h3>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">Automated snapshots are taken every 24 hours at 00:00 UTC. Previous 30 days are retained.</p>
            <button className="w-full py-4 bg-gray-50 text-brand-dark border border-gray-100 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-100 transition-all">
              Initialize Snapshots
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

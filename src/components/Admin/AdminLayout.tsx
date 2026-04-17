import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  Activity, 
  Cpu, 
  CreditCard, 
  Coins, 
  FileText, 
  BarChart3, 
  Bell, 
  Settings,
  LogOut,
  Menu,
  X,
  User as UserIcon
} from 'lucide-react';
import { useFirebase } from '../FirebaseProvider';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin', role: 'Support' },
  { icon: Users, label: 'Users', path: '/admin/users', role: 'Support' },
  { icon: ShieldCheck, label: 'Auth Logs', path: '/admin/auth-logs', role: 'Admin' },
  { icon: Activity, label: 'Activity Logs', path: '/admin/activity-logs', role: 'Support' },
  { icon: Cpu, label: 'Processing', path: '/admin/processing', role: 'Support' },
  { icon: CreditCard, label: 'Payments', path: '/admin/payments', role: 'Admin' },
  { icon: Coins, label: 'Credits', path: '/admin/credits', role: 'Admin' },
  { icon: FileText, label: 'Files', path: '/admin/files', role: 'Support' },
  { icon: BarChart3, label: 'Analytics', path: '/admin/analytics', role: 'Support' },
  { icon: Bell, label: 'Notifications', path: '/admin/notifications', role: 'Admin' },
  { icon: Settings, label: 'Settings', path: '/admin/settings', role: 'Super Admin' },
];

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { profile, logout, isSuperAdmin, isAdmin, isSupport } = useFirebase();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const checkRole = (required: string) => {
    if (required === 'Super Admin') return isSuperAdmin;
    if (required === 'Admin') return isAdmin;
    return isSupport;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-brand-dark text-white flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center font-black text-white">
              US
            </div>
            <div>
              <span className="block text-xl font-bold tracking-tight">Admin Portal</span>
              <span className="block text-[10px] uppercase tracking-widest text-brand-blue font-black">Control Center</span>
            </div>
          </div>
          <button className="lg:hidden text-white/60 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-6 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            checkRole(item.role) && (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all group
                  ${isActive 
                    ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'}
                `}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon size={20} className="shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className="p-4 bg-white/5 rounded-[24px] mb-4 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-brand-blue/20 rounded-xl flex items-center justify-center text-brand-blue overflow-hidden ring-2 ring-brand-blue/30">
                {profile?.name ? (
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=0066FF&color=fff`} alt={profile.name} />
                ) : (
                  <UserIcon size={20} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm truncate">{profile?.name || 'Admin User'}</p>
                <p className="text-[10px] text-brand-blue font-black uppercase tracking-widest truncate">{profile?.role}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 text-xs font-bold rounded-xl hover:bg-red-500 hover:text-white transition-all"
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-30">
          <button className="lg:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-lg" onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} />
          </button>

          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input 
                type="text" 
                placeholder="Search resources, logs, or users..." 
                className="block w-full pl-10 pr-3 py-2 bg-gray-100 border-none rounded-2xl text-sm placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-brand-blue/20 transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2.5 text-gray-400 hover:text-brand-blue hover:bg-brand-blue/5 rounded-xl transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-red rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-gray-100 mx-2" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-900 leading-none mb-1">Engr. Ikechukwu</p>
                <p className="text-[10px] font-black text-brand-blue uppercase tracking-widest">{profile?.role}</p>
              </div>
              <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-brand-blue/20 shadow-sm">
                <img 
                  src="https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg" 
                  alt="Admin" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Viewport */}
        <main className="flex-1 p-6 md:p-10">
          {children}
        </main>
      </div>
    </div>
  );
};

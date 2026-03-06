import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  TrendingUp, 
  Eye, 
  MousePointer2,
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalVisits: 0,
    activeUsers: 0,
    conversionRate: 0,
    avgSessionTime: '0m 0s',
    recentLeads: []
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const statsRes = await fetch('/api/stats');
        const statsData = await statsRes.json();
        
        const leadsRes = await fetch('/api/leads');
        const leadsData = await leadsRes.json();
        
        setStats(prev => ({
          ...prev,
          totalVisits: statsData.totalVisits,
          recentLeads: leadsData.slice(0, 5)
        }));
      } catch (err) {
        console.error('Failed to fetch admin data:', err);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-dark text-white flex flex-col p-6 fixed h-full">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center font-black text-white">
            US
          </div>
          <span className="text-xl font-bold tracking-tight">Admin Panel</span>
        </div>

        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-brand-blue rounded-xl font-bold transition-all">
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl font-bold text-gray-400 hover:text-white transition-all">
            <Users size={20} /> Leads
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl font-bold text-gray-400 hover:text-white transition-all">
            <BarChart3 size={20} /> Analytics
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl font-bold text-gray-400 hover:text-white transition-all">
            <Settings size={20} /> Settings
          </button>
        </nav>

        <button className="flex items-center gap-3 px-4 py-3 text-red-400 font-bold hover:bg-red-400/10 rounded-xl transition-all">
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">System Tracking Dashboard</h1>
            <p className="text-gray-500">Welcome back, Ikechukwu. Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900">Engr. Ikechukwu</p>
              <p className="text-xs text-brand-blue font-bold uppercase">Super Admin</p>
            </div>
            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden border-2 border-brand-blue">
              <img 
                src="https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg" 
                alt="Admin" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <Eye size={24} />
              </div>
              <span className="flex items-center gap-1 text-green-500 text-sm font-bold">
                <ArrowUpRight size={16} /> +12%
              </span>
            </div>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-1">Total Visits</p>
            <h3 className="text-3xl font-black text-gray-900">{stats.totalVisits.toLocaleString()}</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                <Users size={24} />
              </div>
              <span className="flex items-center gap-1 text-green-500 text-sm font-bold">
                <ArrowUpRight size={16} /> +5%
              </span>
            </div>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-1">Active Users</p>
            <h3 className="text-3xl font-black text-gray-900">{stats.activeUsers}</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
                <TrendingUp size={24} />
              </div>
              <span className="flex items-center gap-1 text-red-500 text-sm font-bold">
                <ArrowDownRight size={16} /> -2%
              </span>
            </div>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-1">Conversion Rate</p>
            <h3 className="text-3xl font-black text-gray-900">{stats.conversionRate}%</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
                <Clock size={24} />
              </div>
              <span className="flex items-center gap-1 text-green-500 text-sm font-bold">
                <ArrowUpRight size={16} /> +18%
              </span>
            </div>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-1">Avg. Session</p>
            <h3 className="text-3xl font-black text-gray-900">{stats.avgSessionTime}</h3>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Recent Leads */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Recent Leads</h3>
              <button className="text-brand-blue font-bold text-sm hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Name</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Service</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {stats.recentLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-5">
                        <p className="font-bold text-gray-900">{lead.name}</p>
                        <p className="text-xs text-gray-500">{lead.email}</p>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-sm font-semibold text-gray-600">{lead.service}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          lead.status === 'New' ? 'bg-blue-100 text-blue-600' :
                          lead.status === 'Contacted' ? 'bg-orange-100 text-orange-600' :
                          'bg-green-100 text-green-600'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <button className="p-2 hover:bg-gray-200 rounded-lg transition-all">
                          <MousePointer2 size={18} className="text-gray-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-brand-dark text-white py-4 rounded-2xl font-bold hover:bg-brand-blue transition-all">
                  Create New Lead
                </button>
                <button className="w-full border-2 border-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                  Generate Report
                </button>
                <button className="w-full border-2 border-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                  Update Academy Content
                </button>
              </div>
            </div>

            <div className="bg-brand-blue p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
              <TrendingUp className="absolute -bottom-4 -right-4 text-white/10" size={120} />
              <h3 className="text-xl font-bold mb-2">System Health</h3>
              <p className="text-white/80 text-sm mb-6">All systems are operational. Tracking is active across 12 endpoints.</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest">Live Monitoring</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

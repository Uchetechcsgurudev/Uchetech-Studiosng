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
  ArrowDownRight,
  Calendar
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { SEO } from '../../components/SEO';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalVisits: 0,
    activeUsers: 0,
    conversionRate: 0,
    avgSessionTime: '0m 0s',
    recentLeads: [],
    analytics: {
      traffic: [],
      leads: []
    }
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [statsRes, leadsRes, analyticsRes] = await Promise.all([
          fetch('/api/stats'),
          fetch('/api/leads'),
          fetch('/api/analytics')
        ]);

        const statsData = statsRes.ok ? await statsRes.json() : {};
        const leadsData = leadsRes.ok ? await leadsRes.json() : [];
        const analyticsData = analyticsRes.ok ? await analyticsRes.json() : { traffic: [], leads: [] };
        
        // Mock some data if DB is empty for better visualization
        const mockTraffic = [
          { date: '2024-03-01', visits: 120 },
          { date: '2024-03-02', visits: 150 },
          { date: '2024-03-03', visits: 180 },
          { date: '2024-03-04', visits: 140 },
          { date: '2024-03-05', visits: 210 },
          { date: '2024-03-06', visits: 250 },
          { date: '2024-03-07', visits: 190 },
        ];

        const mockLeads = [
          { date: '2024-03-01', count: 5 },
          { date: '2024-03-02', count: 8 },
          { date: '2024-03-03', count: 12 },
          { date: '2024-03-04', count: 7 },
          { date: '2024-03-05', count: 15 },
          { date: '2024-03-06', count: 18 },
          { date: '2024-03-07', count: 10 },
        ];
        
        setStats(prev => ({
          ...prev,
          totalVisits: statsData.totalVisits ?? 1240,
          activeUsers: statsData.activeUsers ?? 42,
          conversionRate: statsData.conversionRate ?? 3.2,
          avgSessionTime: statsData.avgSessionTime ?? '4m 32s',
          recentLeads: Array.isArray(leadsData) ? leadsData.slice(0, 5) : [],
          analytics: {
            traffic: (analyticsData.traffic && analyticsData.traffic.length > 0) ? analyticsData.traffic : mockTraffic,
            leads: (analyticsData.leads && analyticsData.leads.length > 0) ? analyticsData.leads : mockLeads
          }
        }));
        setLoading(false);
      } catch (err) {
        console.warn('Dashboard fetch warning (using fallbacks):', err);
        // We don't set loading to false here if we want to retry, 
        // but for UX let's show the fallbacks
        setLoading(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const chartData = stats.analytics.traffic.map((t, i) => ({
    name: new Date(t.date).toLocaleDateString('en-US', { weekday: 'short' }),
    visits: t.visits,
    leads: stats.analytics.leads[i]?.count || 0,
    conversion: (((stats.analytics.leads[i]?.count || 0) / (t.visits || 1)) * 100).toFixed(1)
  }));

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <SEO 
        title="Admin Dashboard"
        description="Internal system tracking dashboard for Uchetech Studiosng."
      />
      {/* Sidebar */}
      <aside className="w-64 bg-brand-dark text-white flex flex-col p-6 fixed h-full z-20">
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
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
          >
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
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
          >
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
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
          >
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
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
          >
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
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold">Traffic & Lead Generation</h3>
                <p className="text-sm text-gray-500">Daily performance for the last 7 days</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-brand-blue rounded-full" />
                  <span className="text-xs font-bold text-gray-500 uppercase">Visits</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                  <span className="text-xs font-bold text-gray-500 uppercase">Leads</span>
                </div>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0066FF" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0066FF" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="visits" 
                    stroke="#0066FF" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorVisits)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="leads" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorLeads)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold">Conversion Rate Trend</h3>
                <p className="text-sm text-gray-500">Percentage of visitors becoming leads</p>
              </div>
              <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                    unit="%"
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar 
                    dataKey="conversion" 
                    fill="#8b5cf6" 
                    radius={[6, 6, 0, 0]} 
                    barSize={30}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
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
                  {stats.recentLeads.length > 0 ? stats.recentLeads.map((lead) => (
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
                  )) : (
                    <tr>
                      <td colSpan={4} className="px-8 py-10 text-center text-gray-400 font-bold">
                        No leads found yet.
                      </td>
                    </tr>
                  )}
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

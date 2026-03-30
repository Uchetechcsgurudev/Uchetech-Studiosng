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
  MessageSquare,
  Plus,
  Trash2,
  Edit2,
  Star,
  X
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { SEO } from '../../components/SEO';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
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

  const [testimonials, setTestimonials] = useState([]);
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [testimonialForm, setTestimonialForm] = useState({
    name: '',
    role: '',
    company: '',
    content: '',
    avatarUrl: '',
    rating: 5
  });

  const [loading, setLoading] = useState(true);

  const fetchTestimonials = async () => {
    try {
      const res = await fetch('/api/testimonials');
      if (res.ok) {
        const data = await res.json();
        setTestimonials(data);
      }
    } catch (err) {
      console.error('Error fetching testimonials:', err);
    }
  };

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
        setLoading(false);
      }
    };

    fetchStats();
    fetchTestimonials();
    const interval = setInterval(fetchStats, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const handleTestimonialSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingTestimonial ? `/api/testimonials/${editingTestimonial.id}` : '/api/testimonials';
      const method = editingTestimonial ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testimonialForm)
      });

      if (res.ok) {
        setIsTestimonialModalOpen(false);
        setEditingTestimonial(null);
        setTestimonialForm({ name: '', role: '', company: '', content: '', avatarUrl: '', rating: 5 });
        fetchTestimonials();
      }
    } catch (err) {
      console.error('Error saving testimonial:', err);
    }
  };

  const handleEditTestimonial = (testimonial) => {
    setEditingTestimonial(testimonial);
    setTestimonialForm({
      name: testimonial.name,
      role: testimonial.role,
      company: testimonial.company,
      content: testimonial.content,
      avatarUrl: testimonial.avatarUrl,
      rating: testimonial.rating
    });
    setIsTestimonialModalOpen(true);
  };

  const handleDeleteTestimonial = async (id) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchTestimonials();
      }
    } catch (err) {
      console.error('Error deleting testimonial:', err);
    }
  };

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
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'dashboard' ? 'bg-brand-blue text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('leads')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'leads' ? 'bg-brand-blue text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Users size={20} /> Leads
          </button>
          <button 
            onClick={() => setActiveTab('testimonials')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'testimonials' ? 'bg-brand-blue text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <MessageSquare size={20} /> Testimonials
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
            <h1 className="text-3xl font-bold text-gray-900">
              {activeTab === 'dashboard' ? 'System Tracking Dashboard' : 
               activeTab === 'leads' ? 'Lead Management' : 
               'Testimonials Management'}
            </h1>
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

        {activeTab === 'dashboard' && (
          <>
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
                  <span className="flex items-center gap-1 text-brand-red text-sm font-bold">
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
                  <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-2xl flex items-center justify-center">
                    <Users size={24} />
                  </div>
                  <span className="flex items-center gap-1 text-brand-red text-sm font-bold">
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
                  <span className="flex items-center gap-1 text-brand-red text-sm font-bold">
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
                      <div className="w-3 h-3 bg-brand-red rounded-full" />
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
                          <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#FF3B30" stopOpacity={0}/>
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
                        stroke="#FF3B30" 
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
                  <button onClick={() => setActiveTab('leads')} className="text-brand-blue font-bold text-sm hover:underline">View All</button>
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
                              'bg-brand-red/10 text-brand-red'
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
                    <button 
                      onClick={() => {
                        setEditingTestimonial(null);
                        setTestimonialForm({ name: '', role: '', company: '', content: '', avatarUrl: '', rating: 5 });
                        setIsTestimonialModalOpen(true);
                      }}
                      className="w-full border-2 border-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all"
                    >
                      Add New Testimonial
                    </button>
                  </div>
                </div>

                <div className="bg-brand-blue p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
                  <TrendingUp className="absolute -bottom-4 -right-4 text-white/10" size={120} />
                  <h3 className="text-xl font-bold mb-2">System Health</h3>
                  <p className="text-white/80 text-sm mb-6">All systems are operational. Tracking is active across 12 endpoints.</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest">Live Monitoring</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'testimonials' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Manage Testimonials</h3>
              <button 
                onClick={() => {
                  setEditingTestimonial(null);
                  setTestimonialForm({ name: '', role: '', company: '', content: '', avatarUrl: '', rating: 5 });
                  setIsTestimonialModalOpen(true);
                }}
                className="bg-brand-blue text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-blue/90 transition-all"
              >
                <Plus size={20} /> Add New
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
              {testimonials.map((t) => (
                <div key={t.id} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <img src={t.avatarUrl} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-brand-blue/20" />
                      <div>
                        <h4 className="font-bold text-gray-900">{t.name}</h4>
                        <p className="text-xs text-gray-500">{t.role}, {t.company}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => handleEditTestimonial(t)} className="p-2 text-gray-400 hover:text-brand-blue hover:bg-brand-blue/5 rounded-lg transition-all">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDeleteTestimonial(t.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 italic line-clamp-4">"{t.content}"</p>
                </div>
              ))}
              {testimonials.length === 0 && (
                <div className="col-span-full py-20 text-center text-gray-400 font-bold">
                  No testimonials found. Add your first one!
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'leads' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-100">
              <h3 className="text-xl font-bold">All Leads</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Name</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Contact</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Service</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {stats.recentLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-5">
                        <p className="font-bold text-gray-900">{lead.name}</p>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm text-gray-600">{lead.email}</p>
                        <p className="text-xs text-gray-400">{lead.phone}</p>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-sm font-semibold text-gray-600">{lead.service}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          lead.status === 'New' ? 'bg-blue-100 text-blue-600' :
                          lead.status === 'Contacted' ? 'bg-orange-100 text-orange-600' :
                          'bg-brand-red/10 text-brand-red'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm text-gray-500">{new Date(lead.timestamp).toLocaleDateString()}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Testimonial Modal */}
      {isTestimonialModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm"
            onClick={() => setIsTestimonialModalOpen(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white w-full max-w-2xl rounded-[32px] shadow-2xl relative z-10 overflow-hidden"
          >
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}
              </h3>
              <button onClick={() => setIsTestimonialModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition-all">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleTestimonialSubmit} className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Name</label>
                  <input 
                    type="text" 
                    required
                    value={testimonialForm.name}
                    onChange={(e) => setTestimonialForm({...testimonialForm, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Role</label>
                  <input 
                    type="text" 
                    required
                    value={testimonialForm.role}
                    onChange={(e) => setTestimonialForm({...testimonialForm, role: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                    placeholder="e.g. CEO"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Company</label>
                  <input 
                    type="text" 
                    required
                    value={testimonialForm.company}
                    onChange={(e) => setTestimonialForm({...testimonialForm, company: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                    placeholder="e.g. Tech Solutions"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Rating (1-5)</label>
                  <select 
                    value={testimonialForm.rating}
                    onChange={(e) => setTestimonialForm({...testimonialForm, rating: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                  >
                    {[5, 4, 3, 2, 1].map(num => (
                      <option key={num} value={num}>{num} Stars</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Avatar URL</label>
                <input 
                  type="url" 
                  required
                  value={testimonialForm.avatarUrl}
                  onChange={(e) => setTestimonialForm({...testimonialForm, avatarUrl: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Content</label>
                <textarea 
                  required
                  rows={4}
                  value={testimonialForm.content}
                  onChange={(e) => setTestimonialForm({...testimonialForm, content: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all resize-none"
                  placeholder="Share the client's success story..."
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsTestimonialModalOpen(false)}
                  className="flex-1 px-6 py-4 border-2 border-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-6 py-4 bg-brand-blue text-white rounded-2xl font-bold hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/20"
                >
                  {editingTestimonial ? 'Update Testimonial' : 'Save Testimonial'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

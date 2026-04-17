import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  BarChart3, 
  TrendingUp, 
  Eye, 
  MousePointer2,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Zap,
  DollarSign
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
import { collection, query, orderBy, limit, onSnapshot, getCountFromServer } from 'firebase/firestore';
import { db } from '../../firebase';
import { SEO } from '../../components/SEO';

export const AdminDashboard = () => {
  const [metrics, setMetrics] = useState({
    totalUsers: 0,
    newUsersToday: 0,
    imagesProcessed: 0,
    revenue: 0,
    activeSupportJobs: 0,
  });

  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Real-time snapshot for statistics
    const fetchCounts = async () => {
      const usersSnap = await getCountFromServer(collection(db, 'users'));
      const jobsSnap = await getCountFromServer(collection(db, 'processing_jobs'));
      
      setMetrics(prev => ({
        ...prev,
        totalUsers: usersSnap.data().count,
        imagesProcessed: jobsSnap.data().count
      }));
    };

    fetchCounts();

    // Listen for recent activity
    const q = query(collection(db, 'activity_logs'), orderBy('timestamp', 'desc'), limit(10));
    const unsubscribeActivity = onSnapshot(q, (snapshot) => {
      const activities = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRecentActivity(activities);
      setLoading(false);
    });

    return () => unsubscribeActivity();
  }, []);

  const mockChartData = [
    { name: 'Mon', users: 400, jobs: 240 },
    { name: 'Tue', users: 300, jobs: 139 },
    { name: 'Wed', users: 200, jobs: 980 },
    { name: 'Thu', users: 278, jobs: 390 },
    { name: 'Fri', users: 189, jobs: 480 },
    { name: 'Sat', users: 239, jobs: 380 },
    { name: 'Sun', users: 349, jobs: 430 },
  ];

  const StatCard = ({ title, value, icon: Icon, trend, colorClass }: any) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-8 rounded-[38px] shadow-sm border border-gray-100 flex flex-col justify-between"
    >
      <div className="flex justify-between items-start mb-6">
        <div className={`p-4 rounded-2xl ${colorClass}`}>
          <Icon size={24} />
        </div>
        <div className="flex items-center gap-1 text-brand-red text-sm font-bold bg-brand-red/5 px-2 py-1 rounded-full">
          <ArrowUpRight size={16} /> {trend}%
        </div>
      </div>
      <div>
        <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-4xl font-black text-gray-900">{value}</h3>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-10">
      <SEO title="Dashboard | Admin" description="System Overview" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Users" 
          value={metrics.totalUsers.toLocaleString()} 
          icon={Users} 
          trend="12" 
          colorClass="bg-brand-blue/10 text-brand-blue"
        />
        <StatCard 
          title="Jobs Processed" 
          value={metrics.imagesProcessed.toLocaleString()} 
          icon={Zap} 
          trend="24" 
          colorClass="bg-brand-red/10 text-brand-red"
        />
        <StatCard 
          title="Revenue (USD)" 
          value="$12,450" 
          icon={DollarSign} 
          trend="8" 
          colorClass="bg-green-100 text-green-600"
        />
        <StatCard 
          title="Success Rate" 
          value="99.2%" 
          icon={TrendingUp} 
          trend="2" 
          colorClass="bg-purple-100 text-purple-600"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[48px] shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-2xl font-black text-gray-900">Platform Growth</h3>
              <p className="text-gray-500 text-sm">User registrations vs Job processing</p>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-brand-blue rounded-full" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Users</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-brand-red rounded-full" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Jobs</span>
              </div>
            </div>
          </div>
          
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066FF" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0066FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorJobs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#FF3B30" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 700 }}
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 700 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="users" 
                  stroke="#0066FF" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorUsers)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="jobs" 
                  stroke="#FF3B30" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorJobs)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[48px] shadow-sm border border-gray-100 flex flex-col">
          <div className="p-8 border-b border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold font-black uppercase tracking-tight">Recent Activity</h3>
              <Activity className="text-brand-blue" size={20} />
            </div>
            <p className="text-gray-400 text-xs">Live updates from system logs</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2 max-h-[500px] custom-scrollbar">
            {recentActivity.length > 0 ? recentActivity.map((activity) => (
              <div key={activity.id} className="p-4 rounded-[24px] hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                    {activity.action === 'signup' ? <Users size={18} /> : <Zap size={18} />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{activity.action}</p>
                    <p className="text-xs text-gray-500 truncate">{activity.user_id}</p>
                    <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase">
                      {new Date(activity.timestamp?.toDate()).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            )) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-10">
                <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mb-4">
                  <Activity size={32} />
                </div>
                <p className="text-gray-400 font-bold">No activity found</p>
              </div>
            )}
          </div>
          <button className="m-6 bg-gray-50 text-brand-blue py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-blue hover:text-white transition-all">
            View System Logs
          </button>
        </div>
      </div>
    </div>
  );
};

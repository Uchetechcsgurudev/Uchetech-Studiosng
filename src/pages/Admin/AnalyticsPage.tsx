import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock, 
  Globe, 
  Smartphone, 
  Monitor,
  ArrowUpRight,
  Target,
  Zap
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { SEO } from '../../components/SEO';

const deviceData = [
  { name: 'Desktop', value: 64, color: '#0066FF' },
  { name: 'Mobile', value: 31, color: '#FF3B30' },
  { name: 'Tablet', value: 5, color: '#1a1a1a' },
];

const trafficSource = [
  { name: 'Direct', value: 45, color: '#0066FF' },
  { name: 'Social', value: 25, color: '#8b5cf6' },
  { name: 'Search', value: 20, color: '#10b981' },
  { name: 'Referral', value: 10, color: '#f59e0b' },
];

export const AnalyticsPage = () => {
  return (
    <div className="space-y-12">
      <SEO title="Advanced Analytics | Admin" description="Platform performance analysis" />
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <BarChart3 className="text-brand-blue" /> Intelligent Analytics
          </h1>
          <p className="text-gray-500 font-medium">Deep dive into user behavior and system performance</p>
        </div>
        <div className="flex gap-4">
          <select className="px-6 py-3 bg-white border border-gray-100 rounded-2xl font-bold shadow-sm text-sm">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>Last 24 Hours</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Avg Session ID', value: '4m 32s', icon: Clock, trend: '+12%', color: 'text-brand-blue' },
          { label: 'Retention Rate', value: '78.4%', icon: Target, trend: '+5%', color: 'text-purple-600' },
          { label: 'Core Vitals', value: '98/100', icon: Zap, trend: 'Optimal', color: 'text-green-600' },
          { label: 'Active Sessions', value: '1,240', icon: Users, trend: '+42', color: 'text-brand-red' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[38px] border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-xl bg-gray-50 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full bg-gray-50 ${stat.color}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
            <h3 className="text-3xl font-black text-gray-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
          <h3 className="text-2xl font-black mb-10">User Engagement Pattern</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={Array.from({length: 30}, (_, i) => ({ day: i+1, active: Math.floor(Math.random()*400)+100, retention: Math.floor(Math.random()*200)+50 }))}>
                <defs>
                  <linearGradient id="anBlur" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066FF" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0066FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" hide />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0/0.1)'}} />
                <Area type="monotone" dataKey="active" stroke="#0066FF" strokeWidth={4} fill="url(#anBlur)" dot={false} />
                <Area type="monotone" dataKey="retention" stroke="#8b5cf6" strokeWidth={4} fill="transparent" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black mb-8">Device Distribution</h3>
            <div className="h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-gray-900">95%</span>
                <span className="text-[10px] font-black uppercase text-gray-400">Mobile + PC</span>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              {deviceData.map((d, i) => (
                <div key={i} className="flex justify-between items-center text-sm font-bold">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: d.color}} />
                    <span className="text-gray-600">{d.name}</span>
                  </div>
                  <span className="text-gray-900">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

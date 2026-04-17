import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  DollarSign, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Search,
  Download,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink
} from 'lucide-react';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../../firebase';
import { SEO } from '../../components/SEO';

export const PaymentsPage = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    monthlyRevenue: 12450.80,
    activeSubscriptions: 142,
    failureRate: 1.2
  });

  useEffect(() => {
    const q = query(collection(db, 'payments'), orderBy('timestamp', 'desc'), limit(100));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const paymentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPayments(paymentsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-10">
      <SEO title="Payments | Admin" description="Financial transactions management" />
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <DollarSign className="text-green-600" /> Financial Operations
          </h1>
          <p className="text-gray-500 font-medium">Tracking revenue and subscription efficiency</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl font-bold shadow-sm hover:shadow-md transition-all">
          <Download size={20} /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-brand-dark p-8 rounded-[48px] text-white relative overflow-hidden">
          <DollarSign className="absolute -bottom-4 -right-4 text-white/10" size={120} />
          <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Monthly Revenue</p>
          <div className="flex items-end gap-3">
            <h3 className="text-4xl font-black">${stats.monthlyRevenue.toLocaleString()}</h3>
            <span className="flex items-center gap-1 text-green-400 text-xs font-bold mb-1">
              <ArrowUpRight size={14} /> +12.5%
            </span>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Active Subscriptions</p>
          <div className="flex items-end gap-3">
            <h3 className="text-4xl font-black text-gray-900">{stats.activeSubscriptions}</h3>
            <span className="flex items-center gap-1 text-brand-blue text-xs font-bold mb-1">
              Premium Tier
            </span>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Payment Churn</p>
          <div className="flex items-end gap-3">
            <h3 className="text-4xl font-black text-brand-red">{stats.failureRate}%</h3>
            <span className="flex items-center gap-1 text-brand-red text-xs font-bold mb-1">
              <ArrowDownRight size={14} /> -0.2%
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[48px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
          <h3 className="text-xl font-black uppercase tracking-tight">Recent Transactions</h3>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input type="text" placeholder="Transaction ID..." className="pl-9 pr-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-brand-blue/20 outline-none w-48 shadow-sm" />
            </div>
            <button className="p-2 border border-gray-100 rounded-xl text-gray-400 hover:text-brand-blue bg-white shadow-sm"><Filter size={18} /></button>
          </div>
        </div>
        
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Order</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">User</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Amount</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Method</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 uppercase tracking-tight text-xs font-bold">
            {payments.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-5 text-brand-blue font-mono text-[10px]">#{p.id.substring(0, 8)}</td>
                <td className="px-8 py-5 text-gray-900">{p.user_id}</td>
                <td className="px-8 py-5 text-gray-900">${p.amount?.toFixed(2)}</td>
                <td className="px-8 py-5">
                  <span className={`flex items-center gap-1.5 ${
                    p.status === 'succeeded' ? 'text-green-600' : 
                    p.status === 'failed' ? 'text-brand-red' : 'text-orange-500'
                  }`}>
                    {p.status === 'succeeded' ? <CheckCircle2 size={14} /> : 
                     p.status === 'failed' ? <XCircle size={14} /> : <Clock size={14} />}
                    {p.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-gray-400 flex items-center gap-2">
                  <CreditCard size={14} /> {p.payment_method || 'Stripe'}
                </td>
                <td className="px-8 py-5 text-gray-400">{p.timestamp ? new Date(p.timestamp.toDate()).toLocaleDateString() : 'N/A'}</td>
              </tr>
            ))}
            {payments.length === 0 && (
              <tr>
                <td colSpan={6} className="px-8 py-20 text-center text-gray-400 font-bold">
                  No payment data found in current logs.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

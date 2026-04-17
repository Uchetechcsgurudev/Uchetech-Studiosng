import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Coins, 
  Search, 
  ArrowUpRight, 
  Plus, 
  User, 
  TrendingUp, 
  PieChart,
  Settings
} from 'lucide-react';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../../firebase';
import { SEO } from '../../components/SEO';

export const CreditsPage = () => {
  const [credits, setCredits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'credits'), orderBy('remaining_credits', 'desc'), limit(100));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const creditsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCredits(creditsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-10">
      <SEO title="Credits | Admin" description="User credit management" />
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <Coins className="text-brand-blue" /> Credit Economy
          </h1>
          <p className="text-gray-500 font-medium">Managing token balances and feature costs</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl font-bold shadow-sm hover:border-brand-blue transition-all">
            <Settings size={20} /> Pricing Rules
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-2xl font-bold shadow-lg shadow-brand-blue/20 hover:bg-brand-blue/90 transition-all">
            <Plus size={20} /> Grant Credits
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[48px] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100 bg-gray-50/30 flex justify-between items-center">
            <h3 className="text-xl font-black uppercase tracking-tight">Top Holders</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input type="text" placeholder="Search users..." className="pl-9 pr-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-brand-blue/20 outline-none shadow-sm" />
            </div>
          </div>
          <div className="p-4 space-y-2">
            {credits.map((item) => (
              <div key={item.id} className="p-6 rounded-[32px] hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue font-black">
                    {item.user_id?.substring(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 font-mono text-xs">{item.user_id}</h4>
                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Platform User</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-brand-blue">{item.remaining_credits}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Credits Left</p>
                </div>
              </div>
            ))}
            {credits.length === 0 && (
              <div className="py-20 text-center text-gray-400 font-bold">No credit records mapped yet</div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black uppercase tracking-tight mb-8">Feature Costs</h3>
            <div className="space-y-6">
              {[
                { feature: 'Background Removal', cost: 1, info: 'Per image' },
                { feature: 'AI Upscaling', cost: 2, info: 'Per image' },
                { feature: 'Premium Export', cost: 5, info: 'Single download' },
                { feature: 'Bulk Processing', cost: 10, info: 'Up to 50 images' }
              ].map((f, i) => (
                <div key={i} className="flex items-center justify-between border-b border-gray-50 pb-6 last:border-0 last:pb-0">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-brand-blue">
                      <TrendingUp size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{f.feature}</h4>
                      <p className="text-xs text-gray-400">{f.info}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-gray-900">{f.cost}</span>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Credits</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-blue p-10 rounded-[48px] text-white shadow-xl shadow-brand-blue/20 relative overflow-hidden">
             <PieChart className="absolute -bottom-4 -right-4 text-white/10" size={140} />
             <h3 className="text-2xl font-black mb-2">Usage Insights</h3>
             <p className="text-white/80 text-sm mb-10 leading-relaxed">Credits are primarily spent on AI Upscaling (54%) and Background Removal (32%). 14% of usage comes from bulk operations.</p>
             <button className="bg-white text-brand-blue px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">Analyze Patterns</button>
          </div>
        </div>
      </div>
    </div>
  );
};

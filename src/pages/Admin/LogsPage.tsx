import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Activity, 
  Search, 
  Filter, 
  Clock, 
  Smartphone, 
  Globe, 
  User,
  AlertTriangle,
  Info,
  CheckCircle2,
  Lock,
  History
} from 'lucide-react';
import { collection, query, orderBy, onSnapshot, limit, where } from 'firebase/firestore';
import { db } from '../../firebase';
import { SEO } from '../../components/SEO';

interface LogsPageProps {
  type: 'auth' | 'activity';
}

export const LogsPage: React.FC<LogsPageProps> = ({ type }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [logLimit, setLogLimit] = useState(50);

  useEffect(() => {
    const collectionName = type === 'auth' ? 'auth_logs' : 'activity_logs';
    const q = query(collection(db, collectionName), orderBy('timestamp', 'desc'), limit(logLimit));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const logsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setLogs(logsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [type, logLimit]);

  const getLogIcon = (log: any) => {
    if (type === 'auth') {
      switch (log.type) {
        case 'signup': return <User className="text-brand-blue" size={18} />;
        case 'login': return <Lock className="text-green-500" size={18} />;
        case 'failed': return <AlertTriangle className="text-brand-red" size={18} />;
        default: return <History className="text-gray-400" size={18} />;
      }
    } else {
      switch (log.action) {
        case 'upload': return <Info className="text-brand-blue" size={18} />;
        case 'download': return <CheckCircle2 className="text-green-500" size={18} />;
        case 'remove_bg': return <Activity className="text-purple-500" size={18} />;
        default: return <Activity className="text-gray-400" size={18} />;
      }
    }
  };

  const filteredLogs = logs.filter(log => 
    log.user_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.action?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <SEO title={`${type === 'auth' ? 'Auth' : 'Activity'} Logs | Admin`} description="System Audit Logs" />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-100 flex items-center gap-3">
            {type === 'auth' ? <ShieldCheck className="text-brand-blue" /> : <Activity className="text-brand-red" />}
            {type === 'auth' ? 'Authentication Logs' : 'Activity Logs'}
          </h1>
          <p className="text-gray-500 font-medium">Tracking all system events in real-time</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search logs..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-blue/20 outline-none w-64 shadow-sm"
            />
          </div>
          <button className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-brand-blue transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[48px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Event</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">User ID</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Details</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Timestamp</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Origin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase tracking-tight text-xs font-bold">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                        {getLogIcon(log)}
                      </div>
                      <span className="text-gray-900">{type === 'auth' ? log.type : log.action}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-gray-500 font-mono text-[10px]">
                    {log.user_id}
                  </td>
                  <td className="px-8 py-5">
                    <div className="max-w-xs truncate text-gray-400">
                      {log.device || log.metadata ? JSON.stringify(log.device || log.metadata) : 'N/A'}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Clock size={12} />
                      {log.timestamp ? new Date(log.timestamp.toDate()).toLocaleString() : 'N/A'}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Globe size={12} />
                      {log.ip_address || 'Cloud'}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="max-w-xs mx-auto">
                      <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                        <History size={32} />
                      </div>
                      <p className="text-gray-400 font-bold">No logs found in this period</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-center">
          <button 
            onClick={() => setLogLimit(prev => prev + 50)}
            className="text-brand-blue font-bold text-sm hover:underline"
          >
            Load 50 More Logs
          </button>
        </div>
      </div>
    </div>
  );
};

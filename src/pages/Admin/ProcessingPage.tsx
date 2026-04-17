import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Cpu, 
  RotateCcw, 
  XCircle, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Database,
  Timer
} from 'lucide-react';
import { collection, query, orderBy, onSnapshot, limit, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { SEO } from '../../components/SEO';

export const ProcessingPage = () => {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    success: 0,
    failed: 0,
    avgTime: 0
  });

  useEffect(() => {
    const q = query(collection(db, 'processing_jobs'), orderBy('timestamp', 'desc'), limit(100));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setJobs(jobsData);
      
      // Calculate summary
      const summary = jobsData.reduce((acc: any, job: any) => {
        acc.total++;
        acc[job.status] = (acc[job.status] || 0) + 1;
        if (job.status === 'success' && job.processing_time) {
          acc.totalTime += job.processing_time;
          acc.successCount++;
        }
        return acc;
      }, { total: 0, pending: 0, processing: 0, success: 0, failed: 0, totalTime: 0, successCount: 0 });

      setStats({
        total: summary.total,
        pending: (summary.pending || 0) + (summary.processing || 0),
        success: summary.success,
        failed: summary.failed,
        avgTime: summary.successCount ? (summary.totalTime / summary.successCount).toFixed(2) : 0
      });

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const retryJob = async (jobId: string) => {
    try {
      const jobRef = doc(db, 'processing_jobs', jobId);
      await updateDoc(jobRef, {
        status: 'pending',
        error_message: null,
        timestamp: new Date()
      });
    } catch (error) {
      console.error("Error retrying job:", error);
    }
  };

  const cancelJob = async (jobId: string) => {
    try {
      const jobRef = doc(db, 'processing_jobs', jobId);
      await updateDoc(jobRef, {
        status: 'failed',
        error_message: 'Cancelled by administrator'
      });
    } catch (error) {
      console.error("Error cancelling job:", error);
    }
  };

  return (
    <div className="space-y-10">
      <SEO title="Processing Monitor | Admin" description="Monitor AI processing tasks" />
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <Cpu className="text-brand-red" /> Processing Monitor
          </h1>
          <p className="text-gray-500 font-medium">Real-time status of AI computing tasks</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Queue Load</p>
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-black text-gray-900">{stats.pending}</h3>
            <span className="text-brand-blue font-bold text-xs">Queued Jobs</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Throughput</p>
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-black text-green-600">{stats.success}</h3>
            <span className="text-green-500 font-bold text-xs">Success</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Avg Speed</p>
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-black text-gray-900">{stats.avgTime}s</h3>
            <span className="text-gray-400 font-bold text-xs">Per task</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Failure Rate</p>
          <div className="flex justify-between items-end">
            <h3 className="text-3xl font-black text-brand-red">{((stats.failed / (stats.total || 1)) * 100).toFixed(1)}%</h3>
            <span className="text-brand-red font-bold text-xs">Error margin</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[48px] shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Job Entry</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Duration</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">User</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 uppercase tracking-tight text-xs font-bold">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      job.status === 'success' ? 'bg-green-100 text-green-600' : 
                      job.status === 'failed' ? 'bg-red-100 text-red-600' : 'bg-brand-blue/10 text-brand-blue'
                    }`}>
                      <Database size={16} />
                    </div>
                    <div>
                      <p className="text-gray-900 font-mono text-[10px]">{job.id.substring(0, 12)}...</p>
                      <p className="text-[8px] text-gray-400">{job.timestamp ? new Date(job.timestamp.toDate()).toLocaleString() : 'N/A'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2">
                    {job.status === 'success' ? <CheckCircle2 size={14} className="text-green-500" /> : 
                     job.status === 'failed' ? <AlertCircle size={14} className="text-red-500" /> : 
                     <Clock size={14} className="text-brand-blue animate-pulse" />}
                    <span className={
                      job.status === 'success' ? 'text-green-600' : 
                      job.status === 'failed' ? 'text-red-600' : 'text-brand-blue'
                    }>{job.status}</span>
                  </div>
                  {job.error_message && (
                    <p className="text-[10px] text-red-400 mt-1 max-w-[200px] truncate normal-case">{job.error_message}</p>
                  )}
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2 text-gray-500">
                    <Timer size={14} />
                    {job.processing_time ? `${job.processing_time}s` : '---'}
                  </div>
                </td>
                <td className="px-8 py-5 text-gray-400 font-mono text-[10px]">
                  {job.user_id}
                </td>
                <td className="px-8 py-5">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => retryJob(job.id)}
                      disabled={job.status !== 'failed'}
                      className="p-2 text-gray-400 hover:text-brand-blue disabled:opacity-30 disabled:hover:text-gray-400 transition-all font-bold"
                      title="Retry Job"
                    >
                      <RotateCcw size={18} />
                    </button>
                    <button 
                      onClick={() => cancelJob(job.id)}
                      disabled={job.status !== 'pending' && job.status !== 'processing'}
                      className="p-2 text-gray-400 hover:text-brand-red disabled:opacity-30 disabled:hover:text-gray-400 transition-all font-bold"
                      title="Cancel Job"
                    >
                      <XCircle size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center text-gray-400 font-bold">
                  No active processing jobs monitored
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

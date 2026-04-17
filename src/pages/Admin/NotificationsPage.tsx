import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Send, 
  Users, 
  User, 
  Globe, 
  Clock, 
  Trash2, 
  AlertCircle,
  Megaphone,
  CheckCircle2,
  X
} from 'lucide-react';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';
import { SEO } from '../../components/SEO';

export const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'announcement',
    target: 'all',
    target_uid: ''
  });

  useEffect(() => {
    const q = query(collection(db, 'notifications'), orderBy('created_at', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotifications(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'notifications'), {
        ...formData,
        target_users: formData.target === 'all' ? 'all' : formData.target_uid,
        created_at: serverTimestamp()
      });
      setIsModalOpen(false);
      setFormData({ title: '', message: '', type: 'announcement', target: 'all', target_uid: '' });
    } catch (error) {
      console.error("Error sending notification:", error);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'notifications', id));
    } catch (error) {
      console.error("Error deleting notification:", error);
    }
  };

  return (
    <div className="space-y-12">
      <SEO title="Notifications | Admin" description="System notifications and outreach" />
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <Bell className="text-brand-red" /> Communications
          </h1>
          <p className="text-gray-500 font-medium tracking-tight">Manage system-wide broadcasts and targeted alerts</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-8 py-4 bg-brand-dark text-white rounded-2xl font-bold shadow-xl hover:bg-brand-blue transition-all"
        >
          <Send size={20} /> New Broadcast
        </button>
      </div>

      <div className="bg-white rounded-[48px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-100 bg-gray-50/30">
          <h3 className="text-xl font-black uppercase tracking-tight">Recent Broadcasts</h3>
        </div>
        
        <div className="divide-y divide-gray-50">
          {notifications.map((note) => (
            <div key={note.id} className="p-8 hover:bg-gray-50/50 transition-all group">
              <div className="flex justify-between items-start">
                <div className="flex gap-6 max-w-2xl">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    note.type === 'alert' ? 'bg-red-100 text-red-600' : 
                    note.type === 'update' ? 'bg-blue-100 text-brand-blue' : 'bg-purple-100 text-purple-600'
                  }`}>
                    <Megaphone size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-xl font-bold text-gray-900">{note.title}</h4>
                      <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${
                        note.target_users === 'all' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                      }`}>
                        {note.target_users === 'all' ? 'Global' : 'Targeted'}
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{note.message}</p>
                    <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Clock size={12} /> {note.created_at ? new Date(note.created_at.toDate()).toLocaleDateString() : 'Pending'}</span>
                      {note.target_users !== 'all' && <span className="flex items-center gap-1 font-mono text-brand-blue uppercase"><User size={12} /> {note.target_users}</span>}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => deleteNotification(note.id)}
                  className="p-3 text-gray-300 hover:text-brand-red hover:bg-red-50 rounded-2xl transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
          {notifications.length === 0 && (
            <div className="py-24 text-center">
              <div className="w-20 h-20 bg-gray-50 text-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bell size={40} />
              </div>
              <p className="text-gray-400 font-bold">No notifications sent yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Broadcast Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-[48px] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-10 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div>
                  <h3 className="text-3xl font-black text-gray-900">Push Broadcast</h3>
                  <p className="text-gray-500 text-sm font-medium">Send real-time alerts to users</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-400">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-10 space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Notification Title</label>
                    <input 
                      type="text" 
                      required
                      value={formData.title}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm font-bold"
                      placeholder="e.g. System Maintenance"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Category</label>
                    <select 
                      value={formData.type}
                      onChange={e => setFormData({...formData, type: e.target.value})}
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm font-bold"
                    >
                      <option value="announcement">Announcement</option>
                      <option value="update">System Update</option>
                      <option value="alert">Critical Alert</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Message Body</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm font-bold resize-none"
                    placeholder="Provide details about this broadcast..."
                  />
                </div>

                <div className="space-y-4 pt-4 border-t border-gray-100">
                   <div className="flex gap-6">
                     <label className="flex items-center gap-3 cursor-pointer">
                       <input type="radio" checked={formData.target === 'all'} onChange={() => setFormData({...formData, target: 'all'})} className="w-4 h-4 text-brand-blue accent-brand-blue" />
                       <span className="text-sm font-bold text-gray-700">Global (All Users)</span>
                     </label>
                     <label className="flex items-center gap-3 cursor-pointer">
                       <input type="radio" checked={formData.target === 'user'} onChange={() => setFormData({...formData, target: 'user'})} className="w-4 h-4 text-brand-blue accent-brand-blue" />
                       <span className="text-sm font-bold text-gray-700">Targeted (UID)</span>
                     </label>
                   </div>
                   
                   {formData.target === 'user' && (
                     <input 
                       type="text" 
                       required
                       value={formData.target_uid}
                       onChange={e => setFormData({...formData, target_uid: e.target.value})}
                       className="w-full px-6 py-4 bg-purple-50 border border-purple-100 rounded-2xl focus:ring-2 focus:ring-purple-200 outline-none text-sm font-mono font-bold"
                       placeholder="Enter User UID..."
                     />
                   )}
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="submit"
                    className="flex-1 bg-brand-blue text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-brand-blue/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    Send Broadcast Now
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  UserX, 
  UserCheck, 
  CreditCard, 
  Shield, 
  Trash2,
  Mail,
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  X,
  Plus,
  Users
} from 'lucide-react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc,
  where,
  limit,
  startAfter,
  getDocs
} from 'firebase/firestore';
import { db } from '../../firebase';
import { SEO } from '../../components/SEO';

export const UsersPage = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'premium' | 'banned'>('all');

  useEffect(() => {
    let q = query(collection(db, 'users'), orderBy('signup_date', 'desc'));

    if (filter === 'premium') {
      q = query(q, where('plan', '==', 'premium'));
    } else if (filter === 'banned') {
      q = query(q, where('is_banned', '==', true));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [filter]);

  const toggleBan = async (user: any) => {
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        is_banned: !user.is_banned
      });
      if (selectedUser?.uid === user.uid) {
        setSelectedUser({ ...selectedUser, is_banned: !user.is_banned });
      }
    } catch (error) {
      console.error("Error toggling ban:", error);
    }
  };

  const updateCredits = async (user: any, amount: number) => {
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        credits: (user.credits || 0) + amount
      });
      if (selectedUser?.uid === user.uid) {
        setSelectedUser({ ...selectedUser, credits: (user.credits || 0) + amount });
      }
    } catch (error) {
      console.error("Error updating credits:", error);
    }
  };

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <SEO title="User Management | Admin" description="Manage platform users" />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">User Management</h1>
          <p className="text-gray-500 font-medium">Monitoring {users.length} registered users</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search users..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-blue/20 outline-none w-64 shadow-sm"
            />
          </div>
          
          <select 
            value={filter}
            onChange={(e: any) => setFilter(e.target.value)}
            className="px-4 py-2 bg-white border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-blue/20 outline-none shadow-sm text-sm font-bold"
          >
            <option value="all">All Users</option>
            <option value="premium">Premium Only</option>
            <option value="banned">Banned Only</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-[48px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">User</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Plan</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Credits</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Joined</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredUsers.map((user) => (
                <tr 
                  key={user.id} 
                  className="hover:bg-gray-50 transition-colors cursor-pointer group"
                  onClick={() => {
                    setSelectedUser(user);
                    setIsModalOpen(true);
                  }}
                >
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue font-bold">
                        {user.name?.[0] || <UserIcon size={20} />}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 group-hover:text-brand-blue transition-colors">
                          {user.name || 'N/A'}
                        </p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      user.is_banned ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {user.is_banned ? 'Banned' : 'Active'}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      user.plan === 'premium' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {user.plan || 'Free'}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-1 font-bold text-gray-600">
                      <TrendingUp size={14} className="text-brand-blue" />
                      {user.credits || 0}
                    </div>
                  </td>
                  <td className="px-8 py-4 text-sm text-gray-400 font-medium">
                    {user.signup_date ? new Date(user.signup_date.toDate()).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-8 py-4">
                    <button className="p-2 hover:bg-white rounded-lg transition-all text-gray-400 hover:text-brand-blue">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center">
                    <div className="max-w-xs mx-auto">
                      <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users size={32} />
                      </div>
                      <p className="text-gray-400 font-bold">No users found matching your search</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Detail Modal */}
      <AnimatePresence>
        {isModalOpen && selectedUser && (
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
              <div className="p-10 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
                <div className="flex gap-6">
                  <div className="w-20 h-20 rounded-[32px] bg-brand-blue flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-brand-blue/20">
                    {selectedUser.name?.[0] || 'U'}
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 mb-1">{selectedUser.name || 'User'}</h3>
                    <p className="text-gray-500 font-medium flex items-center gap-2">
                      <Mail size={16} /> {selectedUser.email}
                    </p>
                    <div className="flex gap-2 mt-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        selectedUser.is_banned ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                      }`}>
                        {selectedUser.is_banned ? 'Banned' : 'Active'}
                      </span>
                      <span className="px-3 py-1 bg-brand-blue/10 text-brand-blue rounded-full text-[10px] font-black uppercase tracking-widest">
                        {selectedUser.role}
                      </span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition-all text-gray-400">
                  <X size={24} />
                </button>
              </div>

              <div className="p-10 space-y-10">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Activity</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 flex items-center gap-2"><Calendar size={14} /> Joined</span>
                        <span className="font-bold text-gray-900">{selectedUser.signup_date ? new Date(selectedUser.signup_date.toDate()).toLocaleDateString() : 'N/A'}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 flex items-center gap-2"><Clock size={14} /> Last Login</span>
                        <span className="font-bold text-gray-900">{selectedUser.last_login ? new Date(selectedUser.last_login.toDate()).toLocaleString() : 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Account</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 flex items-center gap-2"><CreditCard size={14} /> Plan</span>
                        <span className="font-bold text-purple-600 uppercase text-xs">{selectedUser.plan || 'free'}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 flex items-center gap-2"><Shield size={14} /> Credits</span>
                        <span className="font-bold text-brand-blue">{selectedUser.credits || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">Admin Actions</h4>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <button 
                      onClick={() => toggleBan(selectedUser)}
                      className={`flex flex-col items-center justify-center p-4 rounded-3xl border-2 transition-all gap-2 ${
                        selectedUser.is_banned 
                          ? 'border-green-100 bg-green-50 text-green-600 hover:bg-green-100' 
                          : 'border-red-100 bg-red-50 text-red-600 hover:bg-red-100'
                      }`}
                    >
                      {selectedUser.is_banned ? <UserCheck size={20} /> : <UserX size={20} />}
                      <span className="text-[10px] font-bold uppercase">{selectedUser.is_banned ? 'Unban' : 'Ban'}</span>
                    </button>
                    
                    <button 
                      onClick={() => updateCredits(selectedUser, 10)}
                      className="flex flex-col items-center justify-center p-4 rounded-3xl border-2 border-brand-blue/10 bg-brand-blue/5 text-brand-blue hover:bg-brand-blue/10 transition-all gap-2"
                    >
                      <Plus size={20} />
                      <span className="text-[10px] font-bold uppercase">+10 Credits</span>
                    </button>
                    
                    <button className="flex flex-col items-center justify-center p-4 rounded-3xl border-2 border-purple-100 bg-purple-50 text-purple-600 hover:bg-purple-100 transition-all gap-2">
                       <TrendingUp size={20} />
                       <span className="text-[10px] font-bold uppercase">Upgrade Plan</span>
                    </button>

                    <button className="flex flex-col items-center justify-center p-4 rounded-3xl border-2 border-gray-100 bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all gap-2">
                      <Trash2 size={20} />
                      <span className="text-[10px] font-bold uppercase">Delete User</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const UserIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);

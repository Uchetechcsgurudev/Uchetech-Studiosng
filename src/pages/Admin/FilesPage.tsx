import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Search, 
  Trash2, 
  Download, 
  Eye, 
  Filter, 
  HardDrive, 
  FileIcon,
  X,
  ExternalLink,
  Image as ImageIcon
} from 'lucide-react';
import { collection, query, orderBy, onSnapshot, limit, deleteDoc, doc } from 'firebase/firestore';
import { ref, deleteObject } from 'firebase/storage';
import { db, storage } from '../../firebase';
import { SEO } from '../../components/SEO';

export const FilesPage = () => {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState<any>(null);

  useEffect(() => {
    const q = query(collection(db, 'files'), orderBy('created_at', 'desc'), limit(100));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const filesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setFiles(filesData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const deleteFile = async (file: any) => {
    if (!confirm('Are you sure you want to permanently delete this file from storage and database?')) return;
    
    try {
      // 1. Delete from storage (original and processed)
      if (file.original_file_url) {
        const originalRef = ref(storage, file.original_file_url);
        await deleteObject(originalRef).catch(e => console.warn("Storage delete warn:", e));
      }
      if (file.processed_file_url) {
        const processedRef = ref(storage, file.processed_file_url);
        await deleteObject(processedRef).catch(e => console.warn("Storage delete warn:", e));
      }

      // 2. Delete from Firestore
      await deleteDoc(doc(db, 'files', file.id));
      setSelectedFile(null);
    } catch (error) {
      console.error("Error deleting file:", error);
    }
  };

  const totalStorage = (files.reduce((acc, f) => acc + (f.file_size || 0), 0) / (1024 * 1024)).toFixed(2);

  return (
    <div className="space-y-12">
      <SEO title="File Management | Admin" description="System storage monitoring" />
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <HardDrive className="text-brand-blue" /> Cloud Storage
          </h1>
          <p className="text-gray-500 font-medium tracking-tight">Utilized: <span className="text-brand-blue font-bold">{totalStorage} MB</span> across {files.length} active files</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="text" placeholder="Search filename..." className="pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-brand-blue/20 outline-none w-64 shadow-sm" />
          </div>
          <button className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-brand-blue shadow-sm transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {files.map((file) => (
          <motion.div 
            key={file.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative bg-white aspect-square rounded-[32px] border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer"
            onClick={() => setSelectedFile(file)}
          >
            {file.original_file_url && (file.id.includes('jpg') || file.id.includes('png')) ? (
              <img 
                src={file.original_file_url} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                alt="File" 
              />
            ) : (
              <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-300">
                <FileIcon size={48} />
              </div>
            )}
            <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/40 transition-all flex flex-col justify-end p-6">
              <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                <p className="text-[10px] text-white/60 font-black uppercase tracking-widest mb-1 truncate">{file.user_id}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold text-xs">{(file.file_size / 1024).toFixed(1)} KB</span>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/40 transition-all">
                      <Download size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        {files.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <HardDrive className="mx-auto text-gray-200 mb-4" size={64} />
            <p className="text-gray-400 font-bold">No files found in storage metadata</p>
          </div>
        )}
      </div>

      {/* File Preview Modal */}
      <AnimatePresence>
        {selectedFile && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-dark/80 backdrop-blur-md"
              onClick={() => setSelectedFile(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white w-full max-w-4xl rounded-[48px] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row h-full max-h-[80vh]">
                <div className="lg:flex-1 bg-gray-950 flex items-center justify-center p-4">
                  <img 
                    src={selectedFile.original_file_url} 
                    className="max-w-full max-h-full object-contain shadow-2xl" 
                    alt="Preview" 
                  />
                </div>
                <div className="w-full lg:w-80 bg-white border-l border-gray-100 flex flex-col">
                  <div className="p-8 border-b border-gray-100 flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight">File Details</h3>
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Properties & Actions</p>
                    </div>
                    <button onClick={() => setSelectedFile(null)} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-all">
                      <X size={20} />
                    </button>
                  </div>
                  
                  <div className="p-8 flex-1 space-y-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Owner</p>
                        <p className="text-xs font-mono font-bold text-brand-blue truncate">{selectedFile.user_id}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">File Size</p>
                        <p className="text-sm font-bold text-gray-900">{(selectedFile.file_size / (1024 * 1024)).toFixed(2)} MB</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Upload Date</p>
                        <p className="text-sm font-bold text-gray-900">{selectedFile.created_at ? new Date(selectedFile.created_at.toDate()).toLocaleString() : 'N/A'}</p>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 space-y-3">
                      <a 
                        href={selectedFile.original_file_url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gray-100 text-gray-900 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-brand-blue hover:text-white transition-all"
                      >
                         <ExternalLink size={16} /> Raw File
                      </a>
                      <button 
                        onClick={() => deleteFile(selectedFile)}
                        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-red-50 text-red-600 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all"
                      >
                         <Trash2 size={16} /> Delete Forever
                      </button>
                    </div>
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

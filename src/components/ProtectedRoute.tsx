import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useFirebase } from './FirebaseProvider';

export const ProtectedRoute: React.FC<{ 
  children: React.ReactNode;
  requiredRole?: 'Super Admin' | 'Admin' | 'Support';
}> = ({ children, requiredRole = 'Support' }) => {
  const { user, profile, loading, isSupport, isAdmin, isSuperAdmin, isMocked } = useFirebase();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  if (!user && !isMocked) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  const roleCheck = () => {
    if (requiredRole === 'Super Admin') return isSuperAdmin;
    if (requiredRole === 'Admin') return isAdmin;
    return isSupport;
  };

  if (!roleCheck()) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-500 mb-8">You do not have the necessary permissions to access this area.</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-brand-dark text-white py-4 rounded-2xl font-bold hover:bg-brand-blue transition-all"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

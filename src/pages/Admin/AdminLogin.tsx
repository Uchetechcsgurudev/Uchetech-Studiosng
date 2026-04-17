import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldAlert, LogIn } from 'lucide-react';
import { useFirebase } from '../../components/FirebaseProvider';
import { SEO } from '../../components/SEO';

export const AdminLogin = () => {
  const { user, login, mockLogin, loading, isAdmin, profile, isMocked } = useFirebase();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const from = (location.state as any)?.from?.pathname || '/admin';

  useEffect(() => {
    if ((user || isMocked) && profile) {
      if (isAdmin) {
        navigate(from, { replace: true });
      }
    }
  }, [user, profile, isAdmin, isMocked, navigate, from]);

  const handleMockLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await mockLogin(username, password);
    if (!success) {
      setError('Invalid admin credentials');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <SEO title="Admin Login" description="Secure access to the Uchetech Studiosng Admin Portal." />
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-red/10 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-brand-blue rounded-[32px] flex items-center justify-center text-white shadow-2xl shadow-brand-blue/30 scale-110">
            <ShieldAlert size={40} />
          </div>
        </div>
        <h2 className="text-center text-4xl font-black text-white tracking-tight mb-2">
          Admin Portal
        </h2>
        <p className="text-center text-gray-400 font-medium mb-12">
          Secure Control Center Access
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md py-12 px-10 rounded-[48px] border border-white/10 shadow-2xl"
        >
          {user && !isAdmin ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldAlert size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Insufficient Privileges</h3>
              <p className="text-gray-400 text-sm mb-8">
                Your account ({user.email}) does not have administrative access.
              </p>
              <button
                onClick={() => window.location.href = '/'}
                className="w-full bg-white/10 text-white py-4 rounded-2xl font-bold hover:bg-white/20 transition-all"
              >
                Back to Website
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-6">
                <p className="text-gray-300 text-center text-sm leading-relaxed mb-8">
                  Welcome to the Uchetech Studiosng Admin Portal. Please sign in with an authorized Google account to continue.
                </p>
                
                <button
                  onClick={login}
                  className="w-full flex items-center justify-center gap-4 bg-white text-brand-dark py-4 px-6 rounded-2xl font-bold hover:bg-gray-100 transition-all shadow-xl group"
                >
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
                  <span>Sign in with Google</span>
                </button>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-transparent px-2 text-gray-500 font-bold">Or legacy login</span>
                  </div>
                </div>

                <form onSubmit={handleMockLogin} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-blue/50"
                    />
                  </div>
                  <div>
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-blue/50"
                    />
                  </div>
                  {error && <p className="text-red-500 text-xs text-center font-bold">{error}</p>}
                  <button
                    type="submit"
                    className="w-full bg-brand-blue/20 text-brand-blue py-3 rounded-xl font-bold hover:bg-brand-blue hover:text-white transition-all border border-brand-blue/30"
                  >
                    Login with Credentials
                  </button>
                </form>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 text-center">
                <p className="text-gray-500 text-[10px] uppercase tracking-widest font-black">
                  Protected System
                </p>
              </div>
            </>
          )}
        </motion.div>
        
        <p className="mt-8 text-center text-xs text-gray-500 font-medium">
          Authorized personnel only. All access is logged and monitored.
        </p>
      </div>
    </div>
  );
};

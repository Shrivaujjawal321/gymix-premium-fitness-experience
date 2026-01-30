import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface AdminLoginPageProps {
  onLoginSuccess: () => void;
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLoginSuccess }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      onLoginSuccess();
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center p-6">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F97316] rounded-full blur-[200px] opacity-10" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F97316] rounded-full blur-[200px] opacity-5" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <img
            src="https://framerusercontent.com/images/32H3RhX6Z4I7BadkP74sgOIcDJA.svg"
            alt="Gymix Logo"
            className="h-12 mx-auto mb-4"
          />
          <p className="text-[#F97316] text-xs font-black uppercase tracking-[0.4em]">
            Admin Panel
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-[#1A1A1A] rounded-[2.5rem] p-10 border border-white/5 shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black uppercase mb-2">Welcome Back</h1>
            <p className="text-gray-500 text-sm">
              Sign in to access the admin dashboard
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3">
              <AlertCircle size={20} className="text-red-500 shrink-0" />
              <p className="text-red-500 text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Mail size={20} className="text-gray-500" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gymix.com"
                  required
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl pl-12 pr-4 py-4 text-white font-medium focus:border-[#F97316] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Lock size={20} className="text-gray-500" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl pl-12 pr-4 py-4 text-white font-medium focus:border-[#F97316] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#F97316] text-black py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-[#fb923c] transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-[#F97316]/20"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-4 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  Sign In <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest text-center mb-4">
              Demo Credentials
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#0D0D0D] p-3 rounded-lg border border-white/5">
                <p className="text-[#F97316] font-bold">Admin</p>
                <p className="text-gray-400">admin@gymix.com</p>
                <p className="text-gray-500">admin123</p>
              </div>
              <div className="bg-[#0D0D0D] p-3 rounded-lg border border-white/5">
                <p className="text-[#F97316] font-bold">Manager</p>
                <p className="text-gray-400">manager@gymix.com</p>
                <p className="text-gray-500">manager123</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back to site */}
        <div className="text-center mt-6">
          <a
            href="#HOME"
            className="text-gray-500 text-sm font-bold hover:text-[#F97316] transition-colors"
          >
            Back to Website
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;

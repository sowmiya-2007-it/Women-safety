import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Mail, Lock, LogIn, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('sriaarthi2702@gmail.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide email and password.');
      return;
    }

    setLoading(true);

    // ==========================================
    // FIREBASE AUTHENTICATION WILL BE ADDED HERE
    // ==========================================

    // Mock successful login delay
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <div className="min-h-screen pink-gradient flex flex-col justify-center p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 rounded-full bg-secondary/10 blur-3xl" />

      <div className="w-full max-w-md mx-auto space-y-6 z-10">
        {/* Brand identity */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl hero-gradient flex items-center justify-center text-white shadow-lg border border-white/20">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight text-gradient">
            Welcome to Women Safety AI
          </h2>
          <p className="text-xs text-gray-500">
            Secure Women Safety Dashboard Portal
          </p>
        </div>

        {/* Form panel with Glassmorphism styling */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-6 md:p-8 border border-white/50 shadow-xl"
        >
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary/80 uppercase tracking-widest pl-1">
                University Auth Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="login-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/65 border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800"
                  placeholder="name@college.edu"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold text-secondary/80 uppercase tracking-widest">
                  Secure Password
                </label>
                <Link
                  id="forgot-password-link"
                  to="/forgot-password"
                  className="text-[11px] font-bold text-primary hover:underline"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="login-password-input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/65 border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-rose-500 bg-rose-50/70 p-3 rounded-2xl border border-rose-100 text-center">
                {error}
              </p>
            )}

            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-2xl hero-gradient text-white text-sm font-bold tracking-wider hover:opacity-95 transition-all shadow-md active:scale-[0.98] disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2"
            >
              {loading ? (
                <span className="flex items-center space-x-2">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Authenticating...</span>
                </span>
              ) : (
                <>
                  <span>SECURE SIGN IN</span>
                  <LogIn className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Assist */}
          <div className="mt-4 p-2.5 rounded-xl bg-primary/5 border border-primary/5 flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <p className="text-[10px] text-gray-500 font-medium">
              Demo Credentials Loaded. Tap Sign In to proceed.
            </p>
          </div>
        </motion.div>

        <div className="text-center">
          <p className="text-xs text-gray-500">
            Don't have an account?{' '}
            <Link
              id="register-link"
              to="/register"
              className="font-bold text-primary hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

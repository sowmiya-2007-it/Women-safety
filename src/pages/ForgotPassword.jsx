import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Mail, KeyRound, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please provide your registered email address.');
      return;
    }

    setLoading(true);

    // ==========================================
    // FIREBASE AUTH PASSWORD RESET WILL GO HERE
    // ==========================================

    // Mock reset email link trigger
    setTimeout(() => {
      setLoading(false);
      setSuccess('A recovery dispatch link has been pushed to your email.');
    }, 1200);
  };

  return (
    <div className="min-h-screen pink-gradient flex flex-col justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 rounded-full bg-secondary/10 blur-3xl" />

      <div className="w-full max-w-md mx-auto space-y-6 z-10">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl hero-gradient flex items-center justify-center text-white shadow-lg border border-white/20">
            <KeyRound className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight text-gradient">
            Reset Safe Password
          </h2>
          <p className="text-xs text-gray-500">
            Recover access to your tracking console
          </p>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-6 md:p-8 border border-white/50 shadow-xl"
        >
          {success ? (
            <div className="space-y-4 text-center py-4">
              <div className="w-12 h-12 rounded-full bg-green-50 text-green-500 flex items-center justify-center mx-auto border border-green-100">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-gray-800">Dispatch Successful</h3>
              <p className="text-xs text-gray-500 leading-relaxed px-2">
                {success}
              </p>
              <div className="pt-2">
                <Link
                  id="forgot-back-to-login-success"
                  to="/login"
                  className="inline-flex items-center space-x-1 py-2 px-4 rounded-xl hero-gradient text-white text-xs font-bold shadow"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>BACK TO LOGIN</span>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleReset} className="space-y-4">
              <p className="text-xs text-gray-500 leading-relaxed text-center px-1">
                Provide your registered university student email below. We will dispatch a recovery link to restore security node credentials.
              </p>

              <div className="space-y-1">
                <label className="text-xs font-bold text-secondary/80 uppercase tracking-widest pl-1">
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="forgot-email-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/65 border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800"
                    placeholder="sriaarthi2702@gmail.com"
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
                id="forgot-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full py-3 px-6 rounded-2xl hero-gradient text-white text-sm font-bold tracking-wider hover:opacity-95 transition-all shadow-md active:scale-[0.98] disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <span>Dispatching Link...</span>
                ) : (
                  <span>DISPATCH RECOVERY LINK</span>
                )}
              </button>
            </form>
          )}
        </motion.div>

        {!success && (
          <div className="text-center">
            <Link
              id="forgot-back-to-login"
              to="/login"
              className="inline-flex items-center space-x-1.5 text-xs text-secondary font-bold hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Cancel & Back to Login</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

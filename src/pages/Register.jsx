import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, User, Mail, Lock, Phone, UserPlus, ArrowLeft } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !phone || !password || !emergencyPhone) {
      setError('Please fill in all details.');
      return;
    }

    setLoading(true);

    // =========================================================
    // FIREBASE AUTH & FIRESTORE INTEGRATION WILL BE ADDED HERE
    // =========================================================

    // Mock register
    setTimeout(() => {
      setLoading(false);
      setSuccess('Account created successfully! Let\'s sign you in.');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    }, 1200);
  };

  return (
    <div className="min-h-screen pink-gradient flex flex-col justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 rounded-full bg-secondary/10 blur-3xl" />

      <div className="w-full max-w-md mx-auto space-y-6 z-10 my-8">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl hero-gradient flex items-center justify-center text-white shadow-lg border border-white/20">
            <Shield className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight text-gradient">
            Create Women Safety AI Account
          </h2>
          <p className="text-xs text-gray-500">
            Configure your active tracking node
          </p>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-6 md:p-8 border border-white/50 shadow-xl"
        >
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary/80 uppercase tracking-widest pl-1">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="register-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/65 border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800"
                  placeholder="Aarthi Srinivasan"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary/80 uppercase tracking-widest pl-1">
                College Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="register-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/65 border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800"
                  placeholder="sriaarthi2702@gmail.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary/80 uppercase tracking-widest pl-1">
                Personal Contact Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="register-phone-input"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/65 border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800"
                  placeholder="+91 91234 56789"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary/80 uppercase tracking-widest pl-1">
                Primary Emergency Contact Phone
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="register-emergency-phone-input"
                  type="tel"
                  value={emergencyPhone}
                  onChange={(e) => setEmergencyPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/65 border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800"
                  placeholder="+91 98765 43210 (Dad)"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary/80 uppercase tracking-widest pl-1">
                Secure Account Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="register-password-input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/65 border border-primary/10 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium text-gray-800"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-rose-500 bg-rose-50/70 p-3 rounded-2xl border border-rose-100 text-center">
                {error}
              </p>
            )}

            {success && (
              <p className="text-xs font-semibold text-green-600 bg-green-50/70 p-3 rounded-2xl border border-green-100 text-center animate-pulse">
                {success}
              </p>
            )}

            <button
              id="register-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-2xl hero-gradient text-white text-sm font-bold tracking-wider hover:opacity-95 transition-all shadow-md active:scale-[0.98] disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2"
            >
              {loading ? (
                <span>Configuring Core...</span>
              ) : (
                <>
                  <span>CREATE MONITOR SYSTEM</span>
                  <UserPlus className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>

        <div className="text-center flex flex-col space-y-4">
          <p className="text-xs text-gray-500">
            Already have an active account?{' '}
            <Link
              id="register-back-to-login"
              to="/login"
              className="font-bold text-primary hover:underline"
            >
              Sign In
            </Link>
          </p>

          <Link
            id="register-back-btn"
            to="/login"
            className="inline-flex items-center justify-center space-x-1.5 text-xs text-secondary font-bold hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

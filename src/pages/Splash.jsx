import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldAlert, Cpu } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate initial loading sequence for 2.5 seconds
    const timer = setTimeout(() => {
      navigate('/welcome');
    }, 2800);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen pink-gradient flex flex-col items-center justify-between p-8 text-center relative overflow-hidden">
      {/* Background visual blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 rounded-full bg-secondary/10 blur-3xl" />

      {/* Spacing filler */}
      <div />

      {/* Central Content */}
      <div className="flex flex-col items-center space-y-6 max-w-sm z-10">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative flex items-center justify-center w-32 h-32"
        >
          {/* Pulsating Radar Ring */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-primary/20 blur-md"
          />
          
          <div className="w-24 h-24 rounded-3xl hero-gradient flex items-center justify-center text-white shadow-xl border-2 border-white/30 relative">
            <ShieldAlert className="w-12 h-12 animate-pulse" />
            <div className="absolute bottom-1 right-1 p-1 bg-white rounded-lg text-secondary">
              <Cpu className="w-3.5 h-3.5" />
            </div>
          </div>
        </motion.div>

        <div className="space-y-2">
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl font-black tracking-tight text-gradient"
          >
            Women Safety AI
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-[10px] font-bold text-secondary uppercase tracking-widest"
          >
            Defense Shield active
          </motion.p>
        </div>
      </div>

      {/* Project Metadata & Loading */}
      <div className="w-full max-w-sm space-y-6 z-10">
        <div className="space-y-1.5 px-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
            College Project Title
          </p>
          <p className="text-sm font-bold text-gray-800 leading-snug">
            AI-Enabled Real-Time Women Safety Monitoring and Emergency Alert System
          </p>
        </div>

        {/* Loading Indicator */}
        <div className="flex flex-col items-center space-y-2">
          <div className="w-48 h-1.5 bg-primary/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-1/2 h-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest animate-pulse">
            Booting Safety System...
          </span>
        </div>
      </div>
    </div>
  );
}

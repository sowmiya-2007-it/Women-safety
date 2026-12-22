import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export default function SOSButton({ mode = 'floating', onClick }) {
  const navigate = useNavigate();

  const handlePress = () => {
    if (onClick) {
      onClick();
    } else {
      navigate('/sos');
    }
  };

  if (mode === 'floating') {
    return (
      <div className="fixed bottom-20 right-6 z-40 md:hidden">
        <motion.button
          id="floating-sos-btn"
          onClick={handlePress}
          whileTap={{ scale: 0.9 }}
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(233, 30, 99, 0.4)',
              '0 0 0 15px rgba(233, 30, 99, 0)',
            ],
          }}
          transition={{
            boxShadow: {
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeOut',
            }
          }}
          className="w-16 h-16 rounded-full bg-primary hover:bg-primary-dark text-white flex flex-col items-center justify-center shadow-lg border-2 border-white focus:outline-none cursor-pointer"
        >
          <ShieldAlert className="w-8 h-8 animate-pulse" />
          <span className="text-[10px] font-extrabold uppercase tracking-wide">SOS</span>
        </motion.button>
      </div>
    );
  }

  // Hero Mode for the SOS Page
  return (
    <div className="flex flex-col items-center justify-center p-6 my-4">
      <div className="relative flex items-center justify-center w-64 h-64">
        {/* Pulsating Ring 1 */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          className="absolute inset-0 rounded-full bg-primary/20"
        />

        {/* Pulsating Ring 2 */}
        <motion.div
          animate={{
            scale: [1, 1.7, 1],
            opacity: [0.4, 0, 0.4],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeOut',
            delay: 0.8,
          }}
          className="absolute inset-0 rounded-full bg-primary/10"
        />

        {/* Pulsating Ring 3 */}
        <motion.div
          animate={{
            scale: [1, 2, 1],
            opacity: [0.2, 0, 0.2],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeOut',
            delay: 1.6,
          }}
          className="absolute inset-0 rounded-full bg-accent/5"
        />

        {/* Core SOS Button */}
        <motion.button
          id="hero-sos-btn"
          onClick={handlePress}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute w-48 h-48 rounded-full bg-gradient-to-br from-primary via-accent to-secondary text-white flex flex-col items-center justify-center shadow-2xl border-4 border-white focus:outline-none cursor-pointer z-10"
        >
          <ShieldAlert className="w-20 h-20 mb-1" />
          <span className="text-2xl font-black uppercase tracking-widest animate-pulse">
            TRIGGER
          </span>
          <span className="text-xs font-bold tracking-widest text-white/85">
            EMERGENCY SOS
          </span>
        </motion.button>
      </div>
      
      <p className="mt-8 text-xs text-gray-400 font-medium tracking-wide text-center uppercase">
        Hold or Tap to broadcast GPS coordinates & open live camera record
      </p>
    </div>
  );
}

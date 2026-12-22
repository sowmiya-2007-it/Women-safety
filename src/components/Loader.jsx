import { motion } from 'motion/react';
import { Shield } from 'lucide-react';

export default function Loader({ message = 'Loading System Core...', size = 'md' }) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-4">
      <div className="relative">
        {/* Outer pulsating circle */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`${sizeClasses[size]} rounded-full bg-primary/20 absolute inset-0 -m-2 blur-md`}
        />
        
        {/* Middle rotating circle */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
          className={`${sizeClasses[size]} rounded-full border-4 border-t-primary border-r-secondary border-b-accent border-l-transparent`}
        />

        {/* Center shield icon */}
        <div className="absolute inset-0 flex items-center justify-center text-primary">
          <Shield className={`${size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-6 h-6' : 'w-10 h-10'} animate-pulse`} />
        </div>
      </div>

      {message && (
        <p className="text-sm font-medium text-secondary/80 tracking-wide animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
}

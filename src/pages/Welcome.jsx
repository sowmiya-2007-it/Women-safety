import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, ShieldAlert, Eye, BrainCircuit, HeartHandshake } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const slides = [
    {
      title: 'One-Tap Urgent SOS Dispatch',
      description: 'Pulsating distress button broadcasts active coordinate lists to pre-saved family groups instantly.',
      icon: ShieldAlert,
      color: 'from-rose-500 to-pink-500',
    },
    {
      title: 'Stealth Emergency Recorder',
      description: 'Silently captures background video feeds and acoustic patterns during potential stress situations.',
      icon: Eye,
      color: 'from-purple-500 to-indigo-500',
    },
    {
      title: 'AI Smart Risk Assessment',
      description: 'Evaluates street safety scores, local transit routes, and nearest defense zones automatically.',
      icon: BrainCircuit,
      color: 'from-pink-500 to-purple-500',
    }
  ];

  const handleNext = () => {
    if (activeStep < slides.length - 1) {
      setActiveStep(prev => prev + 1);
    } else {
      navigate('/login');
    }
  };

  const Icon = slides[activeStep].icon;

  return (
    <div className="min-h-screen pink-gradient flex flex-col justify-between p-6 text-center overflow-hidden relative">
      <div className="absolute top-[-5%] right-[-5%] w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-[-5%] left-[-5%] w-64 h-64 rounded-full bg-secondary/5 blur-3xl" />

      {/* Header Info */}
      <div className="flex items-center justify-center space-x-2 pt-6">
        <div className="p-1 bg-primary text-white rounded-lg">
          <Shield className="w-5 h-5" />
        </div>
        <span className="text-sm font-bold uppercase tracking-widest text-secondary">
          Women Safety AI
        </span>
      </div>

      {/* Slide Carousel */}
      <div className="my-auto max-w-sm mx-auto flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center"
          >
            {/* Visual Icon Badge */}
            <div className={`w-28 h-28 rounded-full bg-gradient-to-tr ${slides[activeStep].color} text-white flex items-center justify-center shadow-xl mb-8 border-4 border-white/60`}>
              <Icon className="w-12 h-12" />
            </div>

            <h2 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight leading-tight px-4">
              {slides[activeStep].title}
            </h2>
            
            <p className="text-xs md:text-sm text-gray-500 mt-3 leading-relaxed px-6">
              {slides[activeStep].description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Bullet Indicators */}
        <div className="flex space-x-2 mt-8">
          {slides.map((_, idx) => (
            <button
              id={`welcome-indicator-${idx}`}
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeStep ? 'w-6 bg-primary' : 'w-2.5 bg-primary/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="w-full max-w-sm mx-auto space-y-3 pb-8">
        <button
          id="welcome-next-btn"
          onClick={handleNext}
          className="w-full py-3.5 px-6 rounded-full hero-gradient text-white text-sm font-bold tracking-wider hover:opacity-95 transition-all shadow-lg active:scale-95 cursor-pointer flex items-center justify-center space-x-2"
        >
          <span>{activeStep === slides.length - 1 ? 'GET STARTED' : 'CONTINUE'}</span>
        </button>

        <button
          id="welcome-skip-btn"
          onClick={() => navigate('/login')}
          className="w-full py-2.5 px-6 rounded-full text-secondary text-xs font-bold hover:bg-primary/5 transition-all cursor-pointer"
        >
          SKIP SETUP
        </button>
      </div>
    </div>
  );
}

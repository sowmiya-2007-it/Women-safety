import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, ShieldX, MapPin, Send, PhoneCall, CheckCircle, Navigation } from 'lucide-react';
import SOSButton from '../components/SOSButton';

export default function SOS() {
  const [sosState, setSosState] = useState('idle');
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { text: 'Compiling current GPS coordinates...', icon: MapPin, color: 'text-rose-500' },
    { text: 'Broadcasting live alert to rescue channels...', icon: Send, color: 'text-pink-500' },
    { text: 'Opening acoustic distress link line...', icon: PhoneCall, color: 'text-purple-500' }
  ];

  useEffect(() => {
    let timer;
    if (sosState === 'triggering') {
      if (currentStep < steps.length) {
        timer = setTimeout(() => {
          setCurrentStep(prev => prev + 1);
        }, 1200);
      } else {
        // Broadcast complete
        setSosState('complete');
      }
    }
    return () => clearTimeout(timer);
  }, [sosState, currentStep]);

  const handleStartSOS = () => {
    setSosState('triggering');
    setCurrentStep(0);
  };

  const handleCancelSOS = () => {
    setSosState('idle');
    setCurrentStep(0);
  };

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 flex flex-col justify-center items-center">
      <div className="max-w-md w-full bg-white/60 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/80 shadow-2xl text-center space-y-6">
        
        <AnimatePresence mode="wait">
          {sosState === 'idle' && (
            <motion.div
              key="sos-idle"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <div className="mx-auto w-12 h-12 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center border border-rose-100">
                  <ShieldAlert className="w-6 h-6 animate-pulse" />
                </div>
                <h2 className="text-xl font-black text-gray-800 tracking-tight">
                  Emergency Dispatch Center
                </h2>
                <p className="text-xs text-gray-500 leading-relaxed px-4">
                  Tapping the central button will instantly alert your emergency contacts, share your live location, and trigger backup services.
                </p>
              </div>

              {/* Large pulsating SOS button */}
              <SOSButton mode="hero" onClick={handleStartSOS} />
            </motion.div>
          )}

          {sosState === 'triggering' && (
            <motion.div
              key="sos-triggering"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="space-y-8 py-8"
            >
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-rose-500/20 animate-ping" />
                <div className="w-20 h-20 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-lg">
                  <ShieldAlert className="w-10 h-10 animate-pulse" />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-extrabold text-rose-600 animate-pulse uppercase tracking-widest">
                  ALARM BROADCAST IN PROGRESS
                </h3>
                
                {/* Steps indicators */}
                <div className="space-y-3.5 max-w-xs mx-auto text-left bg-white/70 p-4 rounded-2xl border border-primary/5 shadow-sm">
                  {steps.map((step, idx) => {
                    const StepIcon = step.icon;
                    const isDone = idx < currentStep;
                    const isActive = idx === currentStep;

                    return (
                      <div
                        key={idx}
                        className={`flex items-center space-x-3 transition-opacity duration-300 ${
                          isDone ? 'opacity-100 text-emerald-600 font-semibold' : isActive ? 'opacity-100 font-bold' : 'opacity-40'
                        }`}
                      >
                        {isDone ? (
                          <div className="w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                            <CheckCircle className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className={`p-1 rounded-lg ${isActive ? 'bg-primary/10 ' + step.color : 'bg-gray-100 text-gray-400'}`}>
                            <StepIcon className="w-4 h-4" />
                          </div>
                        )}
                        <span className="text-xs">{step.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cancel Alarm Button */}
              <button
                id="sos-cancel-trigger-btn"
                onClick={handleCancelSOS}
                className="py-3 px-6 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold tracking-wider hover:opacity-95 transition-all shadow cursor-pointer inline-flex items-center space-x-2"
              >
                <ShieldX className="w-4 h-4" />
                <span>CANCEL ALARM NOW</span>
              </button>
            </motion.div>
          )}

          {sosState === 'complete' && (
            <motion.div
              key="sos-complete"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="space-y-6 py-6"
            >
              <div className="w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg border-4 border-white animate-bounce">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-emerald-600">
                  ALERT SENT SUCCESSFULLY
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed px-2">
                  Emergency contacts have received high-priority audio sirens and live coordinate tracking tokens. GPS monitoring is active.
                </p>
              </div>

              {/* Status Board */}
              <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4 text-left space-y-2 max-w-xs mx-auto">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500">Receiver 1:</span>
                  <span className="font-bold text-gray-800">Dad (Status: Recieved)</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500">Receiver 2:</span>
                  <span className="font-bold text-gray-800">Mom (Status: Recieved)</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500">Local Authorities:</span>
                  <span className="font-bold text-rose-500">Alerted (ETA: 7m)</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col space-y-2">
                <button
                  id="sos-deactivate-btn"
                  onClick={handleCancelSOS}
                  className="w-full py-3 px-6 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold tracking-wider hover:opacity-95 transition-all shadow cursor-pointer flex items-center justify-center space-x-2"
                >
                  <ShieldX className="w-4 h-4" />
                  <span>DEACTIVATE ALERT (SAFE ZONE REACHED)</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

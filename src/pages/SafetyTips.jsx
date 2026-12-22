import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Train, Moon, Car, Lock, Compass, 
  Flame, ChevronDown, ChevronUp, ShieldCheck 
} from 'lucide-react';
import { safetyTips } from '../services/dummyData';

export default function SafetyTips() {
  const [expandedId, setExpandedId] = useState('1');

  const getIcon = (name) => {
    switch (name) {
      case 'Train':
        return Train;
      case 'Moon':
        return Moon;
      case 'Car':
        return Car;
      case 'Lock':
        return Lock;
      case 'Compass':
        return Compass;
      case 'Flame':
        return Flame;
      default:
        return BookOpen;
    }
  };

  const handleToggle = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Handbook title header card */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/10 p-4 rounded-3xl flex items-center space-x-3 text-secondary text-xs font-semibold">
          <BookOpen className="w-5 h-5 text-primary shrink-0 animate-bounce" />
          <p>Tactical Defense Handbook: Expertly compiled survival procedures for daily commutes and high-stress situations.</p>
        </div>

        {/* Safety tips accordion list */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold text-secondary/85 uppercase tracking-widest pl-1">
            Safety Handbooks
          </h3>

          <div className="space-y-3">
            {safetyTips.map((tip) => {
              const IconComp = getIcon(tip.iconName);
              const isExpanded = expandedId === tip.id;

              return (
                <div 
                  key={tip.id}
                  className="glass-card rounded-2xl border border-white/60 overflow-hidden hover:shadow-md transition-all duration-300"
                >
                  {/* Accordion Trigger Header */}
                  <button
                    id={`toggle-tip-${tip.id}`}
                    onClick={() => handleToggle(tip.id)}
                    className="w-full p-4 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-primary/10 to-secondary/10 flex items-center justify-center text-primary">
                        <IconComp className="w-5 h-5 stroke-[2.2px]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm md:text-base leading-snug tracking-tight">
                          {tip.title}
                        </h4>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                          Category: {tip.category}
                        </p>
                      </div>
                    </div>

                    <div className="p-1.5 rounded-full bg-primary/5 text-primary">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {/* Accordion Expandable steps list */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-gray-100/40 bg-white/40"
                      >
                        <div className="p-4 space-y-4">
                          <p className="text-xs text-gray-600 font-semibold leading-relaxed px-1">
                            {tip.description}
                          </p>
                          
                          <div className="space-y-2.5">
                            {tip.steps.map((step, idx) => (
                              <div 
                                key={idx} 
                                className="flex items-start space-x-3 p-3 bg-white/70 rounded-xl border border-primary/5 shadow-sm text-xs"
                              >
                                <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0 mt-0.5 text-[10px]">
                                  {idx + 1}
                                </div>
                                <p className="text-gray-700 leading-relaxed font-medium">
                                  {step}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center space-x-1.5 p-2 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 text-[10px] font-bold uppercase tracking-wider justify-center">
                            <ShieldCheck className="w-4 h-4" />
                            <span>Proactive Defense Standard Aligned</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

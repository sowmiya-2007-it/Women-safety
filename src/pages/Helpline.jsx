import { motion } from 'motion/react';
import { Phone, ShieldAlert, HeartPulse, UserCheck, Baby, Home } from 'lucide-react';
import { helplineNumbers } from '../services/dummyData';

export default function Helpline() {
  const handleCall = (num) => {
    window.location.href = `tel:${num}`;
  };

  const getIcon = (name) => {
    switch (name) {
      case 'ShieldAlert':
        return ShieldAlert;
      case 'UserCheck':
        return UserCheck;
      case 'Baby':
        return Baby;
      case 'HeartPulse':
        return HeartPulse;
      case 'Home':
        return Home;
      default:
        return Phone;
    }
  };

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Intro instructions */}
        <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-3xl flex items-start space-x-3 text-rose-700 text-xs font-semibold leading-relaxed">
          <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5 animate-pulse" />
          <p>These speed dials represent critical national security hotlines. In urgent situations, click to immediately trigger a phone call dispatcher. No internet connection is required for dialing.</p>
        </div>

        {/* Speed Dial Grid */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold text-secondary/85 uppercase tracking-widest pl-1">
            Official Emergency Hotlines
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {helplineNumbers.map((hl) => {
              const IconComp = getIcon(hl.iconName);
              
              return (
                <motion.div
                  key={hl.id}
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between border border-white/60 hover:shadow-md hover:border-primary/20 transition-all duration-300"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-rose-500/15 to-primary/10 flex items-center justify-center text-primary">
                      <IconComp className="w-5 h-5 stroke-[2.2px] animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm md:text-base tracking-tight leading-tight">
                        {hl.name}
                      </h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                        {hl.category}
                      </p>
                      <p className="text-sm font-black text-secondary font-mono mt-0.5 tracking-wider">
                        {hl.number}
                      </p>
                    </div>
                  </div>

                  <button
                    id={`dial-helpline-${hl.number}`}
                    onClick={() => handleCall(hl.number)}
                    className="p-3 rounded-full bg-rose-500 hover:bg-rose-600 text-white shadow-md active:scale-95 transition-all cursor-pointer"
                    title={`Call ${hl.name}`}
                  >
                    <Phone className="w-4 h-4 fill-white" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

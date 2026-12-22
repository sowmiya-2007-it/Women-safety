import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function FeatureCard({
  id,
  title,
  description,
  icon: Icon,
  path,
  accentColor = 'text-primary'
}) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Link
        id={`feature-card-${id}`}
        to={path}
        className="glass-card rounded-2xl p-4 flex flex-col justify-between h-full hover:shadow-md hover:border-primary/20 transition-all duration-300 border border-white/60 text-left"
      >
        <div className="space-y-3">
          {/* Circular Icon Badge */}
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr from-primary/10 to-secondary/10 flex items-center justify-center ${accentColor}`}>
            <Icon className="w-5 h-5 stroke-[2.2px]" />
          </div>
          
          <div>
            <h3 className="font-bold text-gray-800 text-sm md:text-base leading-snug tracking-tight">
              {title}
            </h3>
            <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Action cue */}
        <div className="mt-3 pt-2 border-t border-gray-100/30 flex items-center justify-between text-[11px] font-bold text-primary tracking-wide uppercase">
          <span>Access Monitor</span>
          <span>→</span>
        </div>
      </Link>
    </motion.div>
  );
}

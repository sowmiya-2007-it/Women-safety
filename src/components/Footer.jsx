import { ShieldAlert } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full py-6 px-4 border-t border-primary/5 bg-white/40 mt-12 pb-24 md:pb-8 text-center text-gray-500">
      <div className="max-w-md mx-auto space-y-2">
        <div className="flex items-center justify-center space-x-1 text-primary">
          <ShieldAlert className="w-4 h-4 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Women Safety AI Shield
          </span>
        </div>
        <p className="text-[11px] font-medium text-gray-400">
          AI-Enabled Real-Time Women Safety Monitoring and Emergency Alert System
        </p>
        <p className="text-[10px] text-gray-300">
          © 2026 Academic Capstone Project Demonstration. Built with React & JavaScript.
        </p>
      </div>
    </footer>
  );
}

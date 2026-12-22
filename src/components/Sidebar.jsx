import { Link, useLocation } from 'react-router-dom';
import { 
  Home, Users, MapPin, BrainCircuit, Activity, 
  Mic, Video, Phone, BookOpen, User, Settings, Info, Shield, ShieldCheck
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'Women Safety Dashboard', icon: Home },
    { path: '/emergency-contacts', label: 'Emergency Contacts', icon: Users },
    { path: '/live-location', label: 'Live GPS Tracking', icon: MapPin },
    { path: '/ai-analysis', label: 'AI Safety Monitor', icon: BrainCircuit },
    { path: '/safe-route', label: 'Safe Route Finder', icon: Activity },
    { path: '/audio-recorder', label: 'Audio Recorder', icon: Mic },
    { path: '/video-recorder', label: 'Video Recorder', icon: Video },
    { path: '/helpline', label: 'Emergency Helplines', icon: Phone },
    { path: '/safety-tips', label: 'Tactical Safety Tips', icon: BookOpen },
    { path: '/profile', label: 'User Profile Card', icon: User },
    { path: '/settings', label: 'System Settings', icon: Settings },
    { path: '/about', label: 'About Project', icon: Info },
  ];

  // Hide on auth/onboarding screens
  const hidePaths = ['/splash', '/', '/welcome', '/login', '/register', '/forgot-password', '/sos'];
  if (hidePaths.includes(location.pathname)) {
    return null;
  }

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-primary/10 h-[calc(100vh-65px)] sticky top-[65px] p-4 justify-between">
      <div className="space-y-6">
        <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 flex items-center space-x-3">
          <div className="p-2 bg-primary rounded-xl text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium">Guardian Status</p>
            <p className="text-sm font-bold text-gradient">AI Safety Monitoring Active</p>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-3 mb-2">
            System Modules
          </p>
          <div className="space-y-1 max-h-[50vh] overflow-y-auto pr-1">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  id={`sidebar-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary/10 text-primary scale-[1.02]'
                      : 'text-gray-600 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-primary/10 pt-4 text-center">
        <p className="text-[10px] font-medium text-gray-400">
          Women Safety Monitor v1.0.0
        </p>
        <p className="text-[9px] text-gray-300">
          Designed for College Presentation
        </p>
      </div>
    </aside>
  );
}

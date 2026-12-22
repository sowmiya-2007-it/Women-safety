import { Link, useLocation } from 'react-router-dom';
import { Shield, Home, Users, MapPin, BrainCircuit, Activity, Phone, Settings, Info } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/emergency-contacts', label: 'Contacts', icon: Users },
    { path: '/live-location', label: 'Live GPS', icon: MapPin },
    { path: '/ai-analysis', label: 'AI Monitor', icon: BrainCircuit },
    { path: '/safe-route', label: 'Safe Route', icon: Activity },
    { path: '/helpline', label: 'Helplines', icon: Phone },
    { path: '/settings', label: 'Settings', icon: Settings },
    { path: '/about', label: 'About', icon: Info },
  ];

  // Hide on auth screens
  const hidePaths = ['/splash', '/', '/welcome', '/login', '/register', '/forgot-password', '/sos'];
  if (hidePaths.includes(location.pathname)) {
    return null;
  }

  return (
    <nav className="hidden md:block bg-white border-b border-primary/10 py-3 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-primary text-white">
            <Shield className="w-6 h-6 animate-pulse" />
          </div>
          <span className="text-lg font-bold text-gradient">
            Women Safety AI
          </span>
        </Link>

        <div className="flex items-center space-x-1 lg:space-x-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                id={`navbar-item-${item.label.toLowerCase()}`}
                to={item.path}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary/10 text-primary scale-105'
                    : 'text-gray-500 hover:text-primary hover:bg-primary/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div>
          <Link
            to="/profile"
            className={`flex items-center space-x-2 p-1 px-3 rounded-full border transition-all ${
              location.pathname === '/profile'
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-gray-200 hover:border-primary text-gray-700'
            }`}
          >
            <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center font-bold text-xs text-primary overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=50&h=50" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-semibold">Aarthi</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

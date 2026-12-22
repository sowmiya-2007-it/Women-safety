import { Link, useLocation } from 'react-router-dom';
import { Home, Users, MapPin, Phone, User } from 'lucide-react';

export default function BottomNavigation() {
  const location = useLocation();

  const navItems = [
    {
      id: 'nav-dashboard',
      path: '/dashboard',
      label: 'Home',
      icon: Home,
    },
    {
      id: 'nav-contacts',
      path: '/emergency-contacts',
      label: 'Contacts',
      icon: Users,
    },
    {
      id: 'nav-location',
      path: '/live-location',
      label: 'Location',
      icon: MapPin,
    },
    {
      id: 'nav-helpline',
      path: '/helpline',
      label: 'Helplines',
      icon: Phone,
    },
    {
      id: 'nav-profile',
      path: '/profile',
      label: 'Profile',
      icon: User,
    }
  ];

  // Hide navigation on splash, welcome, login, register, forgot-password, and active SOS pages
  const hidePaths = ['/splash', '/', '/welcome', '/login', '/register', '/forgot-password', '/sos'];
  if (hidePaths.includes(location.pathname)) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-t border-primary/10 shadow-[0_-4px_16px_rgba(233,30,99,0.05)] px-2 py-2 md:py-3">
      <div className="max-w-md mx-auto flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.id}
              id={item.id}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 py-1 px-2 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'text-primary scale-105 font-semibold bg-primary/5' 
                  : 'text-gray-400 hover:text-secondary'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 transition-transform duration-200 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              <span className="text-[10px] md:text-xs tracking-wide">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

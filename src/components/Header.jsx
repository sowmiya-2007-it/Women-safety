import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ArrowLeft, Bell, Settings, ShieldAlert } from 'lucide-react';
import { getLocalNotifications } from '../services/dummyData';
import { useState, useEffect } from 'react';

export default function Header({ title, showBack }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // In production, Firebase Cloud Messaging or Firestore triggers real-time state updates here.
    const notifications = getLocalNotifications();
    const unread = notifications.filter(n => !n.read).length;
    setUnreadCount(unread);
  }, [location]);

  // Determine if we should show a back button based on path
  const isRootPage = ['/', '/welcome', '/dashboard', '/splash'].includes(location.pathname);
  const shouldShowBack = showBack !== undefined ? showBack : !isRootPage;

  // Custom page titles based on route if not provided
  const getPageTitle = () => {
    if (title) return title;
    const path = location.pathname;
    if (path === '/dashboard') return 'Women Safety Dashboard';
    if (path === '/emergency-contacts') return 'Emergency Contacts';
    if (path === '/live-location') return 'Live GPS Tracker';
    if (path === '/safe-route') return 'AI Safe Route';
    if (path === '/ai-analysis') return 'AI Core Monitor';
    if (path === '/audio-recorder') return 'AI Audio Safety Monitoring';
    if (path === '/video-recorder') return 'AI Video Safety Monitoring';
    if (path === '/helpline') return 'SOS Helplines';
    if (path === '/safety-tips') return 'Tactical Survival Tips';
    if (path === '/notifications') return 'Alerts & SOS Log';
    if (path === '/profile') return 'My Profile';
    if (path === '/settings') return 'System Configuration';
    if (path === '/about') return 'About Project';
    if (path === '/sos') return 'Active SOS Dispatch';
    return 'Women Safety Monitor';
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 py-3 bg-white/75 backdrop-blur-md border-b border-primary/10 shadow-sm flex items-center justify-between">
      <div className="flex items-center space-x-3">
        {shouldShowBack ? (
          <button
            id="header-back-btn"
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-primary/10 text-primary transition-colors focus:outline-none"
            aria-label="Go Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="flex items-center justify-center p-2 rounded-full bg-primary/10 text-primary">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
        )}
        <h1 className="text-lg font-bold tracking-tight text-gradient">
          {getPageTitle()}
        </h1>
      </div>

      <div className="flex items-center space-x-2">
        <Link
          id="header-notifications-link"
          to="/notifications"
          className="relative p-2 rounded-full hover:bg-primary/5 text-secondary transition-all"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-white ring-2 ring-white animate-bounce">
              {unreadCount}
            </span>
          )}
        </Link>
        
        <Link
          id="header-settings-link"
          to="/settings"
          className="p-2 rounded-full hover:bg-primary/5 text-secondary transition-all"
        >
          <Settings className="w-5 h-5 hover:rotate-45 transition-transform duration-300" />
        </Link>
      </div>
    </header>
  );
}

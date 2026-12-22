import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Bell, AlertOctagon, Info, ShieldCheck, Check, Trash2, MessageCircleWarning 
} from 'lucide-react';
import { getLocalNotifications, saveLocalNotifications } from '../services/dummyData';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    setNotifications(getLocalNotifications());
  }, []);

  const handleMarkAllRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    saveLocalNotifications(updated);
  };

  const handleToggleRead = (id) => {
    const updated = notifications.map(n => {
      if (n.id === id) return { ...n, read: !n.read };
      return n;
    });
    setNotifications(updated);
    saveLocalNotifications(updated);
  };

  const handleDelete = (id) => {
    const updated = notifications.filter(n => n.id !== id);
    setNotifications(updated);
    saveLocalNotifications(updated);
  };

  const getIcon = (type) => {
    switch (type) {
      case 'sos':
        return AlertOctagon;
      case 'alert':
        return MessageCircleWarning;
      case 'system':
        return ShieldCheck;
      default:
        return Info;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'sos':
        return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      case 'alert':
        return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'system':
        return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      default:
        return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between pl-1">
          <div className="flex items-center space-x-2 text-xs font-extrabold text-secondary uppercase tracking-widest">
            <Bell className="w-5 h-5 text-primary" />
            <span>Telemetry Alerts Feed</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="mark-all-read-btn"
              onClick={handleMarkAllRead}
              className="inline-flex items-center space-x-1 py-1.5 px-3 bg-white/60 hover:bg-white text-secondary text-[11px] font-bold rounded-xl border border-primary/5 shadow-sm transition-all cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>MARK ALL READ</span>
            </button>
          </div>
        </div>

        {/* Notifications list */}
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center text-gray-400 border border-white/50 space-y-3">
              <ShieldCheck className="w-12 h-12 mx-auto stroke-1 text-emerald-500 animate-pulse" />
              <h3 className="text-sm font-bold text-gray-800">Telemetry Feed Clean</h3>
              <p className="text-xs font-medium">No recent security alerts or SOS triggers logged.</p>
            </div>
          ) : (
            notifications.map((notif) => {
              const IconComp = getIcon(notif.type);
              const colorClasses = getTypeColor(notif.type);

              return (
                <div
                  key={notif.id}
                  className={`glass-card rounded-2xl p-4 flex items-start justify-between border transition-all duration-300 hover:shadow-sm ${
                    notif.read ? 'border-white/50 opacity-75' : 'border-primary/20 ring-1 ring-primary/5 shadow-inner'
                  }`}
                >
                  <div className="flex items-start space-x-3.5 mr-4">
                    {/* Visual Badge icon */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${colorClasses}`}>
                      <IconComp className="w-5 h-5" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h4 className={`text-xs md:text-sm tracking-tight leading-none ${notif.read ? 'text-gray-700 font-semibold' : 'text-gray-900 font-extrabold'}`}>
                          {notif.title}
                        </h4>
                        {!notif.read && (
                          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        )}
                      </div>
                      
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">
                        {notif.message}
                      </p>

                      <span className="inline-block text-[9px] font-mono font-bold text-gray-400 uppercase pt-1">
                        Log: {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • 2026
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 shrink-0">
                    <button
                      id={`toggle-read-notif-${notif.id}`}
                      onClick={() => handleToggleRead(notif.id)}
                      className="p-1.5 rounded-lg hover:bg-primary/5 text-gray-400 hover:text-primary transition-all cursor-pointer"
                      title={notif.read ? 'Mark Unread' : 'Mark Read'}
                    >
                      <Check className={`w-4 h-4 ${notif.read ? 'text-emerald-500' : ''}`} />
                    </button>
                    
                    <button
                      id={`delete-notif-${notif.id}`}
                      onClick={() => handleDelete(notif.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-all cursor-pointer"
                      title="Purge Alert"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}

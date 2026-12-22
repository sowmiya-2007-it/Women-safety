import { motion } from 'motion/react';
import { 
  MapPin, Users, BrainCircuit, Activity, 
  Mic, Video, Phone, BookOpen, Bell, User, 
  ShieldCheck, AlertTriangle, ChevronRight, Eye, Sparkles
} from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import SOSButton from '../components/SOSButton';
import { getLocalProfile } from '../services/dummyData';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [profileName, setProfileName] = useState('Aarthi Srinivasan');
  const [currentHour, setCurrentHour] = useState(1);

  useEffect(() => {
    const profile = getLocalProfile();
    setProfileName(profile.name);
    setCurrentHour(new Date().getHours());
  }, []);

  const getGreeting = () => {
    if (currentHour < 12) return 'Good Morning';
    if (currentHour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const featureCardsData = [
    {
      id: 'live-location',
      title: 'Live Location GPS',
      description: 'Track active coordinate streams and transmit links to parents in real-time.',
      icon: MapPin,
      path: '/live-location',
      accentColor: 'text-rose-500',
    },
    {
      id: 'emergency-contacts',
      title: 'Emergency Contacts',
      description: 'Add, edit, or configure rapid-dial family contacts and favorite guardians.',
      icon: Users,
      path: '/emergency-contacts',
      accentColor: 'text-amber-500',
    },
    {
      id: 'ai-analysis',
      title: 'AI Safety Monitor',
      description: 'Real-time street risk rating and closest security hubs analysis.',
      icon: BrainCircuit,
      path: '/ai-analysis',
      accentColor: 'text-purple-500',
    },
    {
      id: 'safe-route',
      title: 'AI Safe Route',
      description: 'Input destination to chart streets with lowest risk indexes.',
      icon: Activity,
      path: '/safe-route',
      accentColor: 'text-emerald-500',
    },
    {
      id: 'audio-recorder',
      title: 'Stealth Audio Recorder',
      description: 'Record ambient sounds. Acoustic stress trigger will sync with Cloud.',
      icon: Mic,
      path: '/audio-recorder',
      accentColor: 'text-indigo-500',
    },
    {
      id: 'video-recorder',
      title: 'AI Video Recorder',
      description: 'Stealth background video recording for concrete physical evidence.',
      icon: Video,
      path: '/video-recorder',
      accentColor: 'text-cyan-500',
    },
    {
      id: 'helpline',
      title: 'SOS Helplines',
      description: 'Instant national help nodes: 112, women helpline, child care dispatch.',
      icon: Phone,
      path: '/helpline',
      accentColor: 'text-red-500',
    },
    {
      id: 'safety-tips',
      title: 'Tactical Safety Tips',
      description: 'Quick survival workflows for public transits, night commute, and cabs.',
      icon: BookOpen,
      path: '/safety-tips',
      accentColor: 'text-sky-500',
    },
    {
      id: 'notifications',
      title: 'Alert Log & History',
      description: 'Review historic alerts, system dispatches, and secure zone checkpoints.',
      icon: Bell,
      path: '/notifications',
      accentColor: 'text-violet-500',
    },
    {
      id: 'profile',
      title: 'Profile & Medical Card',
      description: 'Blood group and emergency medical parameters for response crews.',
      icon: User,
      path: '/profile',
      accentColor: 'text-fuchsia-500',
    }
  ];

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Beautiful Hero Banner */}
        <motion.div
          initial={{ y: -15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="hero-gradient rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
        >
          {/* Absolute Background Graphics */}
          <div className="absolute right-[-20px] top-[-20px] w-48 h-48 rounded-full bg-white/5 blur-2xl pointer-events-none" />
          <div className="absolute left-[30%] bottom-[-50px] w-64 h-64 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 bg-white/10 w-fit px-3 py-1 rounded-full border border-white/15">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Guindy College Campus Node
                </span>
              </div>
              <h2 className="text-xl md:text-3xl font-extrabold tracking-tight pt-1">
                {getGreeting()}, {profileName.split(' ')[0]}!
              </h2>
              <p className="text-xs md:text-sm text-white/80 leading-relaxed max-w-xl">
                Your Women Safety System is fully compiled. Audio acoustic threshold checking and GPS geofence guards are active.
              </p>
            </div>

            <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 self-start md:self-auto shadow-inner">
              <div className="p-2.5 bg-emerald-500 rounded-xl text-white animate-pulse">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-emerald-200 uppercase tracking-widest leading-none">
                  AI Safety Monitoring active
                </p>
                <p className="text-base font-extrabold mt-0.5 leading-none">
                  SECURE & ALIGNED
                </p>
                <p className="text-[9px] text-white/60 mt-1 font-mono">
                  Accuracy: 5m • Audio: Monitoring
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Help Desk Alerts banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card rounded-2xl p-4 flex items-center justify-between border border-white/60">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-rose-50 text-rose-500">
                <AlertTriangle className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800">Emergency Alert</h4>
                <p className="text-xs text-gray-500">Security warns against isolation near Block D zone after 10 PM.</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>

          <div className="glass-card rounded-2xl p-4 flex items-center justify-between border border-white/60">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800">AI Emergency Monitoring</h4>
                <p className="text-xs text-gray-500">Acoustic sensors listening for distress keywords (e.g., "Help!").</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Features Card Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-extrabold text-secondary/80 uppercase tracking-widest">
              Emergency Services & Modules
            </h3>
            <span className="text-xs font-semibold text-primary">
              10 Subsystems Online
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {featureCardsData.map((card) => (
              <div key={card.id}>
                <FeatureCard
                  id={card.id}
                  title={card.title}
                  description={card.description}
                  icon={card.icon}
                  path={card.path}
                  accentColor={card.accentColor}
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Floating SOS button for Dashboard */}
      <SOSButton mode="floating" />
    </div>
  );
}

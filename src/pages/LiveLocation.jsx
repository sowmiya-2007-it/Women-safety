import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Share2, Compass, RefreshCw, Check, ShieldCheck } from 'lucide-react';
import { initialLocation } from '../services/dummyData';

export default function LiveLocation() {
  const [location, setLocation] = useState(initialLocation);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Simulated GPS signal refresh
  const handleRefresh = () => {
    setIsRefreshing(true);

    setTimeout(() => {
      // Slightly randomize coordinates to simulate walking delta
      const randomOffsetLat = (Math.random() - 0.5) * 0.002;
      const randomOffsetLng = (Math.random() - 0.5) * 0.002;
      
      setLocation(prev => ({
        ...prev,
        latitude: parseFloat((13.0827 + randomOffsetLat).toFixed(6)),
        longitude: parseFloat((80.2707 + randomOffsetLng).toFixed(6)),
        lastUpdated: 'Just now'
      }));
      setIsRefreshing(false);
    }, 1200);
  };

  const handleShare = () => {
    const shareLink = `${window.location.origin}/live-location?lat=${location.latitude}&lng=${location.longitude}`;
    navigator.clipboard.writeText(shareLink);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Main Content Split: map on top/left, coordinate controls on bottom/right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Interactive Mock Map Canvas (Takes 2 cols on lg screens) */}
          <div className="lg:col-span-2 glass-card rounded-3xl p-4 border border-white/60 shadow-xl overflow-hidden flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Active GPS Satellite Lock
                </span>
              </div>
              <button
                id="gps-refresh-btn"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="p-1.5 rounded-xl hover:bg-gray-100 text-secondary transition-all cursor-pointer"
                title="Force Refresh Coordinates"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {/* Mock Map Board */}
            <div className="relative h-72 md:h-96 w-full bg-[#E5E9F0] rounded-2xl overflow-hidden border border-gray-200 shadow-inner flex items-center justify-center">
              {/* Fake Street Grids as Visual Canvas Pattern */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                backgroundImage: 'radial-gradient(#1A0D22 1.5px, transparent 1.5px), radial-gradient(#1A0D22 1.5px, #E5E9F0 1.5px)',
                backgroundSize: '40px 40px',
                backgroundPosition: '0 0, 20px 20px'
              }} />
              
              {/* Fake Roads and Highways */}
              <div className="absolute top-1/3 left-0 right-0 h-4 bg-white shadow-sm rotate-6" />
              <div className="absolute top-0 bottom-0 left-1/3 w-6 bg-white shadow-sm -rotate-12" />
              <div className="absolute top-1/2 bottom-0 right-1/4 w-4 bg-white shadow-sm" />

              {/* Nearest Police station indicator */}
              <div className="absolute top-1/4 left-1/2 flex flex-col items-center">
                <div className="p-1.5 bg-primary text-white rounded-lg shadow-md scale-75 animate-bounce">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-[8px] font-bold text-gradient bg-white px-1.5 py-0.5 rounded shadow mt-1">
                  Guindy Police
                </span>
              </div>

              {/* Central Target Coordinates Ring (Pulsates) */}
              <div className="relative flex items-center justify-center">
                {/* Outermost Ring */}
                <motion.div
                  animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute w-24 h-24 rounded-full bg-primary/20 border border-primary/45"
                />
                
                {/* Inner Pulsating Target Area */}
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="absolute w-16 h-16 rounded-full bg-accent/15 border border-accent/40"
                />

                {/* Pin Core */}
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white border-2 border-white shadow-lg relative z-10 animate-pulse">
                  <Compass className="w-5 h-5 animate-spin-slow" />
                </div>
              </div>

              {/* Bottom location info overlay */}
              <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md rounded-xl p-3 border border-white/40 shadow-md">
                <div className="flex items-center space-x-2 text-[10px] font-bold text-primary uppercase tracking-widest mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Current Safety Beacon Address</span>
                </div>
                <p className="text-xs text-gray-800 font-medium leading-relaxed">
                  {location.address}
                </p>
              </div>
            </div>
          </div>

          {/* Location Details and Actions Drawer */}
          <div className="glass-card rounded-3xl p-6 border border-white/60 shadow-xl flex flex-col justify-between space-y-6 h-fit">
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="font-extrabold text-secondary tracking-tight">
                  Telemetry Feed
                </h3>
                <p className="text-xs text-gray-500">Coordinate log from mobile transceiver</p>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-gray-50/70 rounded-2xl border border-gray-100 flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-semibold">LATITUDE</span>
                  <span className="font-bold font-mono text-gray-800 bg-white px-2 py-1 rounded-lg border border-primary/5">
                    {location.latitude} ° N
                  </span>
                </div>

                <div className="p-3 bg-gray-50/70 rounded-2xl border border-gray-100 flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-semibold">LONGITUDE</span>
                  <span className="font-bold font-mono text-gray-800 bg-white px-2 py-1 rounded-lg border border-primary/5">
                    {location.longitude} ° E
                  </span>
                </div>

                <div className="p-3 bg-gray-50/70 rounded-2xl border border-gray-100 flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-semibold">ACCURACY</span>
                  <span className="font-bold text-emerald-600 bg-white px-2 py-1 rounded-lg border border-primary/5">
                    {location.accuracy}
                  </span>
                </div>

                <div className="p-3 bg-gray-50/70 rounded-2xl border border-gray-100 flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-semibold">REFRESH FEED</span>
                  <span className="font-semibold text-gray-500">
                    {location.lastUpdated}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3.5 pt-4">
              <div className="p-3 bg-primary/5 rounded-2xl border border-primary/5 flex items-start space-x-2.5">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
                  Pushing live location logs triggers family-level text broadcasts. Keep this tracking node active while commuting.
                </p>
              </div>

              <button
                id="share-location-btn"
                onClick={handleShare}
                className="w-full py-3 px-6 rounded-2xl hero-gradient text-white text-xs font-bold tracking-wider shadow cursor-pointer flex items-center justify-center space-x-2 uppercase"
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>COPIED SECURE TOKEN</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>SHARE LOCATION LINK</span>
                  </>
                )}
              </button>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}

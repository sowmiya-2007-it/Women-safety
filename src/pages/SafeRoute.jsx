import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Compass, ShieldCheck, Activity, AlertTriangle, Route } from 'lucide-react';
import { dummyRouteInfo } from '../services/dummyData';

export default function SafeRoute() {
  const [source, setSource] = useState(dummyRouteInfo.source);
  const [destination, setDestination] = useState(dummyRouteInfo.destination);
  const [routeData, setRouteData] = useState(dummyRouteInfo);
  const [isCharted, setIsCharted] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleChartRoute = (e) => {
    e.preventDefault();
    if (!source || !destination) return;
    
    setIsLoading(true);
    setRouteData(null);

    setTimeout(() => {
      // Calculate fake risk values based on inputs to make it feel super alive!
      const isSimpleCommute = source.toLowerCase().includes('metro') || destination.toLowerCase().includes('metro');
      setRouteData({
        source,
        destination,
        estimatedTime: isSimpleCommute ? '12 mins' : '22 mins',
        distance: isSimpleCommute ? '3.8 km' : '6.4 km',
        riskPercentage: isSimpleCommute ? 8 : 18,
        safetyRating: isSimpleCommute ? 4.9 : 4.4,
        alternativeRouteName: 'Secondary Side Streets Link',
        alternativeRiskPercentage: isSimpleCommute ? 32 : 55
      });
      setIsCharted(true);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Source & Destination Search Form */}
        <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-xl">
          <form onSubmit={handleChartRoute} className="space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-secondary uppercase tracking-widest border-b border-gray-100 pb-2">
              <Compass className="w-5 h-5 text-primary" />
              <span>Safe Route Navigation</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-0.5">
                  STARTING POINT (SOURCE)
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  <input
                    id="route-source-input"
                    type="text"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    placeholder="Enter starting location..."
                    className="w-full pl-10 pr-4 py-2.5 bg-white/65 border border-primary/5 rounded-2xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25 transition-all text-gray-800 font-medium"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-0.5">
                  END DESTINATION
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <input
                    id="route-dest-input"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Enter end destination..."
                    className="w-full pl-10 pr-4 py-2.5 bg-white/65 border border-primary/5 rounded-2xl text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25 transition-all text-gray-800 font-medium"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              id="chart-route-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-6 rounded-2xl hero-gradient text-white text-xs font-bold tracking-wider shadow cursor-pointer flex items-center justify-center space-x-1.5 uppercase"
            >
              {isLoading ? (
                <span>CHARTING SECURE ROUTE SYSTEM...</span>
              ) : (
                <>
                  <Route className="w-4 h-4 animate-pulse" />
                  <span>CHART SECURE PATHWAY</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Charting Results Segment */}
        {isLoading && (
          <div className="glass-card rounded-3xl p-12 border border-white/50 text-center space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-t-primary border-r-transparent animate-spin mx-auto" />
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider animate-pulse">
              AI Safe Route compiling crime rates, lighting grids, and transit densities...
            </p>
          </div>
        )}

        {isCharted && routeData && !isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Visual Route Canvas map mock */}
            <div className="lg:col-span-2 glass-card rounded-3xl p-4 border border-white/60 shadow-xl overflow-hidden flex flex-col justify-between space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-100 pb-2">
                <Activity className="w-4.5 h-4.5 text-primary" />
                <span>AI Risk Assessment Chart</span>
              </div>

              {/* Grid Canvas Road layout mock */}
              <div className="relative h-64 md:h-80 w-full bg-[#EAF0E9] rounded-2xl overflow-hidden border border-gray-200 flex items-center justify-center">
                <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
                  backgroundImage: 'radial-gradient(#1A0D22 1px, transparent 1px), radial-gradient(#1A0D22 1px, #EAF0E9 1px)',
                  backgroundSize: '30px 30px',
                  backgroundPosition: '0 0, 15px 15px'
                }} />

                {/* Road overlays */}
                <div className="absolute top-1/4 left-0 right-0 h-8 bg-white/75 rotate-3 shadow-inner flex items-center justify-center">
                  <span className="text-[7px] text-gray-400 uppercase tracking-widest font-bold">Arterial Highway</span>
                </div>
                
                {/* Safe Route highlight path line (Drawn in elegant green) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Safe Path line */}
                  <motion.path
                    d="M 15 20 Q 30 25, 45 45 T 85 80"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  />

                  {/* Alternative Bad Shortcut path line (Red, dotted) */}
                  <motion.path
                    d="M 15 20 L 50 65 L 85 80"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
                  />
                </svg>

                {/* Source marker */}
                <div className="absolute top-[14%] left-[10%] flex flex-col items-center">
                  <div className="p-1.5 bg-emerald-500 text-white rounded-full shadow-lg scale-90 animate-pulse">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[7px] font-bold bg-white/95 px-1 rounded shadow mt-0.5">Source</span>
                </div>

                {/* Danger zone overlay near bad shortcut */}
                <div className="absolute top-[55%] left-[45%] flex items-center space-x-1 bg-rose-50 border border-rose-200 text-rose-500 rounded-lg p-1.5 shadow scale-75">
                  <AlertTriangle className="w-3.5 h-3.5 animate-bounce" />
                  <span className="text-[8px] font-bold uppercase tracking-wider">Unlit Dark Zone</span>
                </div>

                {/* Destination marker */}
                <div className="absolute top-[75%] left-[80%] flex flex-col items-center">
                  <div className="p-1.5 bg-primary text-white rounded-full shadow-lg scale-90">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[7px] font-bold bg-white/95 px-1 rounded shadow mt-0.5">Adyar</span>
                </div>

                {/* Legend */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md rounded-lg p-2 border border-gray-100 text-[8px] font-semibold space-y-1 shadow">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-3 h-1 bg-emerald-500 rounded" />
                    <span className="text-emerald-600">AI Chosen Safe Route</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-3 h-1 bg-rose-500 border-t border-dashed border-rose-500 rounded" />
                    <span className="text-rose-500">Unlit Risk Shortcut</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Travel telemetry metadata */}
            <div className="glass-card rounded-3xl p-6 border border-white/60 shadow-xl flex flex-col justify-between space-y-6 h-fit">
              <div className="space-y-4">
                <div className="border-b border-gray-100 pb-3">
                  <h3 className="font-extrabold text-secondary tracking-tight">
                    Route Report
                  </h3>
                  <p className="text-xs text-gray-500">Commute stats from Safe Route</p>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex justify-between items-center text-xs">
                    <span className="text-emerald-700 font-bold">ESTIMATED TIME</span>
                    <span className="font-bold text-emerald-800 bg-white px-2.5 py-1 rounded-lg border border-emerald-100">
                      {routeData.estimatedTime}
                    </span>
                  </div>

                  <div className="p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex justify-between items-center text-xs">
                    <span className="text-emerald-700 font-bold">ROUTE DISTANCE</span>
                    <span className="font-bold text-emerald-800 bg-white px-2.5 py-1 rounded-lg border border-emerald-100">
                      {routeData.distance}
                    </span>
                  </div>

                  <div className="p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex justify-between items-center text-xs">
                    <span className="text-emerald-700 font-bold">AI ROUTE RISK</span>
                    <span className="font-bold text-emerald-600 bg-white px-2.5 py-1 rounded-lg border border-emerald-100 animate-pulse">
                      {routeData.riskPercentage} % (Low)
                    </span>
                  </div>

                  {/* Alternative risk indicator to show value of system */}
                  <div className="p-3 bg-rose-50/50 rounded-2xl border border-rose-100 flex justify-between items-center text-xs">
                    <span className="text-rose-700 font-bold">ALTERNATIVE ROUTE RISK</span>
                    <span className="font-bold text-rose-500 bg-white px-2.5 py-1 rounded-lg border border-rose-100">
                      {routeData.alternativeRiskPercentage} % (High)
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-primary/5 rounded-2xl border border-primary/5 flex items-start space-x-2">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5 animate-pulse" />
                <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
                  The AI chosen path utilizes high-density municipal light grids and commercial roadways to achieve a high safety score.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

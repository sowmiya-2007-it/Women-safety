import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BrainCircuit, ShieldCheck, AlertCircle, AlertTriangle, 
  MapPin, ShieldAlert, Navigation, Lightbulb, Compass 
} from 'lucide-react';
import { dummyAIReport } from '../services/dummyData';

export default function AIAnalysis() {
  const [selectedRisk, setSelectedRisk] = useState('Medium');

  // Simulated dynamic AI reports based on user risk selections
  const reports = {
    Safe: {
      riskLevel: 'Safe',
      safetyScore: 94,
      locationStatus: 'Well-lit urban pathway - High pedestrian activity - Active street commercial shops.',
      nearbyPoliceCount: 3,
      nearbyHospitalCount: 2,
      policeStations: [
        'Guindy Police Station (0.4 km)',
        'Saidapet Police Station (0.9 km)',
        'Airport Security Hub (2.1 km)'
      ],
      hospitals: [
        'Fortis Malar Hospital (1.1 km)',
        'Apollo Speciality Hospital (1.5 km)'
      ],
      recommendations: [
        'Pathways are highly secure. Continue your route confidently.',
        'No emergency backup activation required.',
        'Always good practice to stay alert anyway!'
      ],
      timestamp: 'Just now'
    },
    Medium: {
      riskLevel: 'Medium',
      safetyScore: 68,
      locationStatus: 'Active commute route - Moderate lighting - Low density residential street grids.',
      nearbyPoliceCount: 2,
      nearbyHospitalCount: 1,
      policeStations: [
        'Guindy Police Station (0.8 km)',
        'Saidapet Police Station (1.4 km)'
      ],
      hospitals: [
        'Fortis Malar Hospital (2.1 km)'
      ],
      recommendations: [
        'Share your live tracking link with at least two trusted contacts.',
        'Remain on the main arterial boulevard; avoid taking unlit inner alleyways.',
        'Prepare to turn on your stealth audio recorder.'
      ],
      timestamp: 'Just now'
    },
    High: {
      riskLevel: 'High',
      safetyScore: 35,
      locationStatus: 'Poorly lit suburban lane - Extremely low street density - Restricted exit points.',
      nearbyPoliceCount: 1,
      nearbyHospitalCount: 0,
      policeStations: [
        'Vadapalani Patrol Outpost (1.9 km)'
      ],
      hospitals: [],
      recommendations: [
        'IMMEDIATELY enter the closest active public store or coffee shop.',
        'Pulsating SOS trigger is prepared. Stand by to initiate broadcast.',
        'Stealth Video Monitoring has been auto-activated in the background.'
      ],
      timestamp: 'Just now'
    }
  };

  const report = reports[selectedRisk];

  const themeConfig = {
    Safe: {
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      icon: ShieldCheck,
      banner: 'from-emerald-500 to-teal-600',
    },
    Medium: {
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      icon: AlertTriangle,
      banner: 'from-amber-500 to-orange-600',
    },
    High: {
      color: 'text-rose-500',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      icon: ShieldAlert,
      banner: 'from-rose-500 to-red-600',
    }
  };

  const currentTheme = themeConfig[selectedRisk];
  const ThemeIcon = currentTheme.icon;

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Risk simulation toggles for evaluator convenience */}
        <div className="glass-card rounded-2xl p-4 border border-white/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <Compass className="w-5 h-5 text-primary shrink-0" />
            <span>Simulate Area Risk for Demo:</span>
          </div>
          <div className="flex space-x-2 w-full sm:w-auto">
            {['Safe', 'Medium', 'High'].map((lvl) => (
              <button
                key={lvl}
                id={`simulate-risk-${lvl.toLowerCase()}`}
                onClick={() => setSelectedRisk(lvl)}
                className={`flex-1 sm:flex-initial py-2 px-4 rounded-xl text-xs font-bold tracking-wide transition-all uppercase cursor-pointer ${
                  selectedRisk === lvl 
                    ? lvl === 'Safe' ? 'bg-emerald-500 text-white shadow-md' : lvl === 'Medium' ? 'bg-amber-500 text-white shadow-md' : 'bg-rose-500 text-white shadow-md'
                    : 'bg-white/50 text-gray-500 hover:bg-white/80'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Risk Meter Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* HUD Dial Score Indicator */}
          <div className="glass-card rounded-3xl p-6 border border-white/60 shadow-xl flex flex-col items-center justify-center space-y-4 text-center">
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* Outer circular progress track */}
              <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" stroke="rgba(0,0,0,0.05)" strokeWidth="6" fill="transparent" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="42" 
                  stroke={selectedRisk === 'Safe' ? '#10B981' : selectedRisk === 'Medium' ? '#F59E0B' : '#EF4444'} 
                  strokeWidth="7" 
                  fill="transparent" 
                  strokeDasharray="263.8"
                  strokeDashoffset={263.8 - (263.8 * report.safetyScore) / 100}
                  className="transition-all duration-800 ease-out"
                />
              </svg>

              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-gray-800">{report.safetyScore}%</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                  Safety score
                </span>
              </div>
            </div>

            <div className="space-y-1 w-full">
              <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${currentTheme.color} ${currentTheme.bg}`}>
                <ThemeIcon className="w-3.5 h-3.5" />
                <span>{report.riskLevel} RISK</span>
              </span>
              <p className="text-[10px] text-gray-400 font-medium">Updated 3s ago via Women Safety System</p>
            </div>
          </div>

          {/* AI Environment Log details */}
          <div className="md:col-span-2 glass-card rounded-3xl p-6 border border-white/60 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-secondary uppercase tracking-widest border-b border-gray-100 pb-2">
                <BrainCircuit className="w-4.5 h-4.5 text-primary" />
                <span>AI Street-Grid Environmental Diagnosis</span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-medium">
                {report.locationStatus}
              </p>
            </div>

            {/* Safety Suggestions */}
            <div className="space-y-2">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-secondary uppercase tracking-widest">
                <Lightbulb className="w-4 h-4 text-amber-500 animate-pulse" />
                <span>AI Tactical Suggestions</span>
              </div>
              
              <div className="space-y-2">
                {report.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-gray-600 bg-white/55 p-2 rounded-xl border border-primary/5">
                    <span className="text-primary font-bold">{idx + 1}.</span>
                    <span className="font-medium leading-relaxed">{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Nearby Police & Hospital Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Nearby Police Hubs */}
          <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-md space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-secondary uppercase tracking-widest border-b border-gray-100 pb-2">
              <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                <MapPin className="w-4 h-4" />
              </div>
              <span>Nearby Security Hubs ({report.nearbyPoliceCount})</span>
            </div>

            {report.policeStations.length === 0 ? (
              <p className="text-xs text-gray-400 font-medium py-2 text-center">No active police posts found in immediate radius.</p>
            ) : (
              <div className="space-y-2.5">
                {report.policeStations.map((station, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-white/50 border border-gray-100 rounded-2xl text-xs font-semibold text-gray-800">
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping" />
                      <span>{station}</span>
                    </div>
                    <button
                      id={`navigate-police-${idx}`}
                      className="px-3 py-1.5 rounded-lg bg-primary/5 hover:bg-primary/15 text-primary text-[10px] font-bold tracking-wider flex items-center space-x-1 cursor-pointer transition-all uppercase"
                      onClick={() => alert(`Simulating direction routing to ${station}...`)}
                    >
                      <Navigation className="w-3 h-3" />
                      <span>Directions</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Nearby Hospitals */}
          <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-md space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-secondary uppercase tracking-widest border-b border-gray-100 pb-2">
              <div className="p-1.5 bg-accent/10 rounded-lg text-accent">
                <MapPin className="w-4 h-4" />
              </div>
              <span>Nearby Hospital Nodes ({report.nearbyHospitalCount})</span>
            </div>

            {report.hospitals.length === 0 ? (
              <p className="text-xs text-gray-400 font-medium py-4 text-center">No hospitals detected in immediate vicinity.</p>
            ) : (
              <div className="space-y-2.5">
                {report.hospitals.map((hospital, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-white/50 border border-gray-100 rounded-2xl text-xs font-semibold text-gray-800">
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                      <span>{hospital}</span>
                    </div>
                    <button
                      id={`navigate-hospital-${idx}`}
                      className="px-3 py-1.5 rounded-lg bg-accent/5 hover:bg-accent/15 text-accent text-[10px] font-bold tracking-wider flex items-center space-x-1 cursor-pointer transition-all uppercase"
                      onClick={() => alert(`Simulating direction routing to ${hospital}...`)}
                    >
                      <Navigation className="w-3 h-3" />
                      <span>Directions</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

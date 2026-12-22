import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Moon, Sun, Globe, ToggleLeft, ToggleRight, Radio 
} from 'lucide-react';

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('English');
  const [sosAcoustic, setSosAcoustic] = useState(true);
  const [continuousGPS, setContinuousGPS] = useState(true);
  const [stealthVideo, setStealthVideo] = useState(false);

  // Apply dark mode theme simulation directly on body background for presentation evaluators!
  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
    const body = document.body;
    if (!darkMode) {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8 transition-colors duration-500 ${
      darkMode ? 'pink-gradient-dark text-white' : 'pink-gradient text-gray-800'
    }`}>
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Core Settings list grouped by panels */}
        <div className="space-y-6">
          
          {/* Theme & Language Configuration panel */}
          <div className={`glass-card rounded-3xl p-6 border shadow-xl space-y-4 ${
            darkMode ? 'glass-card-dark' : 'border-white/60'
          }`}>
            <div className="border-b border-gray-100/10 pb-2">
              <h3 className="text-xs font-extrabold text-primary uppercase tracking-widest pl-0.5">
                General Configuration
              </h3>
            </div>

            <div className="space-y-4">
              {/* Dark mode switch */}
              <div className="flex items-center justify-between p-3 bg-white/40 dark:bg-white/5 rounded-2xl border border-gray-100/10 text-xs">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary">
                    {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
                  </div>
                  <div>
                    <span className="font-bold block">Cosmic Dark Theme</span>
                    <span className="text-[10px] text-gray-400 font-medium">Adapts visual luminescence for night travel safety</span>
                  </div>
                </div>
                <button
                  id="settings-darkmode-toggle"
                  onClick={handleToggleDarkMode}
                  className="p-1 text-primary focus:outline-none cursor-pointer"
                >
                  {darkMode ? (
                    <ToggleRight className="w-10 h-10 text-primary" />
                  ) : (
                    <ToggleLeft className="w-10 h-10 text-gray-400" />
                  )}
                </button>
              </div>

              {/* Language Selection */}
              <div className="flex items-center justify-between p-3 bg-white/40 dark:bg-white/5 rounded-2xl border border-gray-100/10 text-xs">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-secondary/10 rounded-xl text-secondary">
                    <Globe className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-bold block">Dialect Language</span>
                    <span className="text-[10px] text-gray-400 font-medium">Text alerts and AI voice stress language</span>
                  </div>
                </div>
                <select
                  id="settings-lang-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-white/80 dark:bg-gray-800 p-2 rounded-xl text-xs font-bold border border-primary/5 focus:outline-none focus:ring-1 focus:ring-primary/25"
                >
                  <option value="English">English (US)</option>
                  <option value="Tamil">Tamil (தமிழ்)</option>
                  <option value="Hindi">Hindi (हिंदी)</option>
                  <option value="Telugu">Telugu (తెలుగు)</option>
                </select>
              </div>
            </div>
          </div>

          {/* AI Guardian Surveillance Settings */}
          <div className={`glass-card rounded-3xl p-6 border shadow-xl space-y-4 ${
            darkMode ? 'glass-card-dark' : 'border-white/60'
          }`}>
            <div className="border-b border-gray-100/10 pb-2">
              <h3 className="text-xs font-extrabold text-primary uppercase tracking-widest pl-0.5">
                Acoustic & GPS Guard Scales
              </h3>
            </div>

            <div className="space-y-3.5">
              {/* Acoustic word trigger check */}
              <div className="flex items-center justify-between p-2">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold block">Acoustic distress triggers</span>
                  <span className="text-[9px] text-gray-400 font-medium block">Listening for speech distress cues ("Help", "Scream")</span>
                </div>
                <button
                  id="settings-acoustic-toggle"
                  onClick={() => setSosAcoustic(!sosAcoustic)}
                  className="text-primary cursor-pointer focus:outline-none"
                >
                  {sosAcoustic ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-gray-400" />}
                </button>
              </div>

              {/* Continuous Geofencing */}
              <div className="flex items-center justify-between p-2">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold block">Continuous GPS coordinate Sync</span>
                  <span className="text-[9px] text-gray-400 font-medium block">Pushes real-time latitude streams to emergency rooms</span>
                </div>
                <button
                  id="settings-gps-toggle"
                  onClick={() => setContinuousGPS(!continuousGPS)}
                  className="text-primary cursor-pointer focus:outline-none"
                >
                  {continuousGPS ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-gray-400" />}
                </button>
              </div>

              {/* Stealth camera triggers */}
              <div className="flex items-center justify-between p-2">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold block">Stealth Camera Record Monitor</span>
                  <span className="text-[9px] text-gray-400 font-medium block">Launches background video capture immediately on alert</span>
                </div>
                <button
                  id="settings-stealth-toggle"
                  onClick={() => setStealthVideo(!stealthVideo)}
                  className="text-primary cursor-pointer focus:outline-none"
                >
                  {stealthVideo ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-gray-400" />}
                </button>
              </div>
            </div>
          </div>

          {/* System Permissions Indicator */}
          <div className={`glass-card rounded-3xl p-6 border shadow-xl space-y-4 ${
            darkMode ? 'glass-card-dark' : 'border-white/60'
          }`}>
            <div className="border-b border-gray-100/10 pb-2">
              <h3 className="text-xs font-extrabold text-primary uppercase tracking-widest pl-0.5">
                Transceiver Hardware permissions
              </h3>
            </div>

            <div className="space-y-2.5 text-xs font-semibold">
              <div className="flex items-center justify-between p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <div className="flex items-center space-x-2">
                  <Radio className="w-4 h-4 animate-pulse" />
                  <span>GPS Coordinate Transceiver</span>
                </div>
                <span className="text-[10px] font-bold">GRANTED</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <div className="flex items-center space-x-2">
                  <Radio className="w-4 h-4 animate-pulse" />
                  <span>Ambient Audio Transceiver</span>
                </div>
                <span className="text-[10px] font-bold">GRANTED</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/15 text-amber-600 dark:text-amber-400">
                <div className="flex items-center space-x-2">
                  <Radio className="w-4 h-4" />
                  <span>Visual Camera Transceiver</span>
                </div>
                <span className="text-[10px] font-bold">STANDBY</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Square, Play, Trash2, Disc, Clock, Calendar } from 'lucide-react';
import { dummyAudioRecordings } from '../services/dummyData';

export default function AudioRecorder() {
  const [recordings, setRecordings] = useState(dummyAudioRecordings);
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setTimer(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsRecording(true);
  };

  const handleStop = () => {
    setIsRecording(false);
    
    // Add new mock recording to list
    const newRec = {
      id: `a-${Date.now()}`,
      fileName: `AUDIO_${Date.now().toString().slice(-4)}.mp3`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      duration: formatTime(timer),
      size: `${(Math.random() * 2 + 0.5).toFixed(1)} MB`,
      url: '#'
    };

    setRecordings([newRec, ...recordings]);
  };

  const handleDelete = (id) => {
    setRecordings(recordings.filter(r => r.id !== id));
  };

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Main Acoustic Console card */}
        <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/60 shadow-xl flex flex-col items-center space-y-6 text-center">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-secondary tracking-tight">
              Acoustic Surveillance Monitor
            </h2>
            <p className="text-xs text-gray-500 max-w-md">
              Activates the device microphone to log ambient acoustics. The cloud-linked engine runs speech stress analysis on captured records.
            </p>
          </div>

          {/* Core Pulsating Visualizer */}
          <div className="relative w-44 h-44 flex items-center justify-center">
            
            {/* Animated Sound Waves (Visible when active) */}
            <AnimatePresence>
              {isRecording && (
                <>
                  <motion.span
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full bg-primary/20"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.7, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
                    className="absolute inset-0 rounded-full bg-accent/15"
                  />
                  <motion.span
                    animate={{ scale: [1, 2, 1], opacity: [0.15, 0, 0.15] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut', delay: 1 }}
                    className="absolute inset-0 rounded-full bg-secondary/10"
                  />
                </>
              )}
            </AnimatePresence>

            {/* Central Recording Trigger Button */}
            <button
              id={isRecording ? "stop-audio-rec-btn" : "start-audio-rec-btn"}
              onClick={isRecording ? handleStop : handleStart}
              className={`w-32 h-32 rounded-full flex flex-col items-center justify-center text-white shadow-2xl border-4 border-white focus:outline-none transition-all cursor-pointer relative z-10 ${
                isRecording 
                  ? 'bg-gradient-to-br from-rose-500 to-red-600' 
                  : 'bg-gradient-to-br from-primary to-secondary'
              }`}
            >
              {isRecording ? (
                <>
                  <Square className="w-10 h-10 mb-1.5 animate-pulse" />
                  <span className="text-[10px] font-black tracking-widest uppercase">STOP RECORD</span>
                </>
              ) : (
                <>
                  <Mic className="w-12 h-12 mb-1" />
                  <span className="text-[10px] font-black tracking-widest uppercase">TAP SURVEIL</span>
                </>
              )}
            </button>
          </div>

          {/* Time Counter Status HUD */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-center space-x-1.5 text-xs font-mono font-bold text-gray-700 bg-white/70 px-4 py-1.5 rounded-full border border-primary/5">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <span>ELAPSED: {formatTime(timer)}</span>
              {isRecording && (
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping shrink-0" />
              )}
            </div>
            
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none pt-1">
              {isRecording ? 'Surveillance Active • Acoustic Buffers Syncing' : 'System Idle • Tap to begin logs'}
            </p>
          </div>
        </div>

        {/* Saved Audio Recordings Log */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 text-xs font-extrabold text-secondary uppercase tracking-widest">
            <span>Acoustic Evidence Vault</span>
            <span className="text-primary">{recordings.length} Saved Records</span>
          </div>

          <div className="space-y-3">
            {recordings.length === 0 ? (
              <div className="glass-card rounded-3xl p-8 text-center text-gray-400 border border-white/50 space-y-2">
                <Disc className="w-10 h-10 mx-auto stroke-1" />
                <p className="text-xs font-medium">Surveillance vault empty. No saved stress logs.</p>
              </div>
            ) : (
              recordings.map((rec) => (
                <div
                  key={rec.id}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between border border-white/60 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-primary/10 to-secondary/10 flex items-center justify-center text-primary">
                      <Disc className="w-5 h-5 animate-spin-slow" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-800 tracking-tight">
                        {rec.fileName}
                      </h4>
                      <div className="flex items-center space-x-2 text-[10px] text-gray-500 font-medium mt-1">
                        <span className="flex items-center space-x-0.5">
                          <Calendar className="w-3 h-3" />
                          <span>{rec.timestamp}</span>
                        </span>
                        <span>•</span>
                        <span>Size: {rec.size}</span>
                        <span>•</span>
                        <span className="text-primary font-mono font-bold">{rec.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <button
                      id={`play-audio-${rec.id}`}
                      onClick={() => alert(`Playing audio clip: ${rec.fileName}`)}
                      className="p-2 rounded-xl bg-primary/5 hover:bg-primary/15 text-primary transition-all cursor-pointer"
                      title="Play Evidence"
                    >
                      <Play className="w-4 h-4 fill-current" />
                    </button>
                    <button
                      id={`delete-audio-${rec.id}`}
                      onClick={() => handleDelete(rec.id)}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-500 transition-all cursor-pointer"
                      title="Purge Record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

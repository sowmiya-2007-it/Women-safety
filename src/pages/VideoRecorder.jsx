import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, Square, Play, Trash2, Camera, ShieldCheck, Film, RefreshCw } from 'lucide-react';
import { dummyVideoRecordings } from '../services/dummyData';

export default function VideoRecorder() {
  const [recordings, setRecordings] = useState(dummyVideoRecordings);
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);
  
  // Real Camera stream refs
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [cameraError, setCameraError] = useState(false);

  // Auto initialize front camera feed
  useEffect(() => {
    async function startCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.warn('Webcam blocked or unavailable in container frame', err);
        setCameraError(true);
      }
    }
    
    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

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

    // Append mock video evidence card
    const newVideo = {
      id: `v-${Date.now()}`,
      fileName: `VIDEO_${Date.now().toString().slice(-4)}.mp4`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      duration: formatTime(timer),
      size: `${(Math.random() * 8 + 5).toFixed(1)} MB`,
      url: '#'
    };

    setRecordings([newVideo, ...recordings]);
  };

  const handleDelete = (id) => {
    setRecordings(recordings.filter(r => r.id !== id));
  };

  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Main Video Recorder split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Active Camera Viewport */}
          <div className="lg:col-span-2 glass-card rounded-3xl p-4 border border-white/60 shadow-xl overflow-hidden flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-700 uppercase tracking-wider">
                <Camera className="w-4.5 h-4.5 text-primary" />
                <span>Stealth Visual Feed</span>
              </div>
              <div className="flex items-center space-x-1.5 font-mono text-[10px] font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded-lg">
                <span className={`w-2.5 h-2.5 rounded-full bg-rose-500 ${isRecording ? 'animate-ping' : ''}`} />
                <span>{isRecording ? `REC: ${formatTime(timer)}` : 'STANDBY'}</span>
              </div>
            </div>

            {/* Video Box Canvas Viewport */}
            <div className="relative h-64 md:h-96 w-full bg-black rounded-2xl overflow-hidden border border-gray-800 shadow-inner flex items-center justify-center">
              
              {cameraError ? (
                /* Falling back to clean scanline visual if permissions are withheld */
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-3 bg-[#1A0D22]">
                  <div className="absolute inset-0 bg-radial-gradient from-transparent to-black pointer-events-none opacity-40" />
                  
                  {/* Cyber grid lines */}
                  <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                    backgroundImage: 'linear-gradient(rgba(18, 12, 31, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(18, 12, 31, 1) 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }} />

                  <RefreshCw className="w-12 h-12 text-primary animate-spin-slow mb-2" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">AI Guard Standby scanning</h4>
                  <p className="text-[10px] text-gray-400 max-w-xs leading-relaxed">
                    Camera permissions blocked or in sandbox iframe. Visual sensors remain primed to initiate background logs on SOS hook.
                  </p>
                </div>
              ) : (
                /* Live Webcam feed HTML5 canvas element */
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              )}

              {/* Watermark overlay */}
              <div className="absolute top-4 left-4 bg-black/60 px-3 py-1.5 rounded-lg border border-white/10 text-[9px] font-mono text-white/95 flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
                <span>CAMERA NODE • RESOLUTION: 1080P</span>
              </div>
            </div>

            {/* Start/Stop controller strip */}
            <div className="pt-2 flex space-x-3">
              <button
                id="video-rec-toggle"
                onClick={isRecording ? handleStop : handleStart}
                className={`flex-1 py-3.5 rounded-2xl text-xs font-bold tracking-wider cursor-pointer shadow-md flex items-center justify-center space-x-2 uppercase ${
                  isRecording 
                    ? 'bg-rose-600 text-white hover:bg-rose-700' 
                    : 'hero-gradient text-white hover:opacity-95'
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="w-4 h-4 animate-pulse" />
                    <span>STOP CAMERA CAPTURE</span>
                  </>
                ) : (
                  <>
                    <Video className="w-4 h-4" />
                    <span>START CAMERA CAPTURE</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Saved videos evidence list */}
          <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-xl space-y-4 h-fit">
            <div className="border-b border-gray-100 pb-3">
              <h3 className="font-extrabold text-secondary tracking-tight">
                Visual Evidence Vault
              </h3>
              <p className="text-xs text-gray-500">Secure logs with encrypted signature tokens</p>
            </div>

            <div className="space-y-3">
              {recordings.length === 0 ? (
                <div className="py-8 text-center text-gray-400 space-y-2">
                  <Film className="w-10 h-10 mx-auto stroke-1" />
                  <p className="text-xs font-medium">No visual evidence found.</p>
                </div>
              ) : (
                recordings.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-3 bg-white/55 border border-gray-100 rounded-2xl flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <Film className="w-4.5 h-4.5 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold text-gray-800 line-clamp-1">{rec.fileName}</h4>
                        <div className="flex items-center space-x-1.5 text-[9px] text-gray-500 font-semibold mt-1">
                          <span>{rec.timestamp.split(' ')[0]}</span>
                          <span>•</span>
                          <span className="text-primary font-mono font-extrabold">{rec.duration}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1">
                      <button
                        id={`play-video-${rec.id}`}
                        onClick={() => alert(`Simulating playback of video evidence: ${rec.fileName}`)}
                        className="p-1.5 rounded-lg bg-primary/5 text-primary text-[10px]"
                        title="Play"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                      <button
                        id={`delete-video-${rec.id}`}
                        onClick={() => handleDelete(rec.id)}
                        className="p-1.5 rounded-lg bg-rose-50 text-rose-500 text-[10px]"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-3 bg-primary/5 rounded-2xl border border-primary/5 flex items-start space-x-2 pt-4">
              <ShieldCheck className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
              <p className="text-[10px] text-gray-400 leading-relaxed font-semibold">
                Captured visual streams are bundled with GPS coordinate watermarks to compile concrete evidence packages.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

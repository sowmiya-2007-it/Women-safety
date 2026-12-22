import { motion } from 'motion/react';
import { BookOpen, Users, Award, ShieldAlert } from 'lucide-react';

export default function About() {
  return (
    <div className="pink-gradient min-h-[calc(100vh-65px)] pb-24 lg:pb-12 p-4 md:p-6 lg:p-8 text-gray-800">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* About App Banner */}
        <div className="hero-gradient rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-[-15px] top-[-15px] w-40 h-40 rounded-full bg-white/5 blur-2xl" />
          <div className="relative z-10 space-y-1.5">
            <span className="inline-block bg-white/10 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border border-white/15">
              Engineering Capstone Showcase
            </span>
            <h2 className="text-xl md:text-2xl font-black tracking-tight">
              AI-Enabled Real-Time Women Safety Monitoring and Emergency Alert System
            </h2>
            <p className="text-xs text-white/80 leading-relaxed max-w-xl">
              A high-precision, low-latency, and multi-tiered active surveillance system designed to protect citizens in vulnerable public commutes.
            </p>
          </div>
        </div>

        {/* Problem Statement Card */}
        <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-md space-y-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-secondary uppercase tracking-widest border-b border-gray-100 pb-2">
            <ShieldAlert className="w-4.5 h-4.5 text-primary" />
            <span>Problem Statement</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed font-medium">
            Conventional emergency responses are bottlenecked by active interface triggers, requiring users to unlock screens and tap multiple menus. In high-stress or physical crisis situations, these active triggers are frequently impossible to deploy. This research addresses the problem by introducing a passive, multi-sensor acoustic AI listening system that classifies stress patterns and automates distress dispatches instantly.
          </p>
        </div>

        {/* Project Objectives Card */}
        <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-md space-y-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-secondary uppercase tracking-widest border-b border-gray-100 pb-2">
            <BookOpen className="w-4.5 h-4.5 text-primary" />
            <span>Project Objectives</span>
          </div>
          <ul className="space-y-2 text-xs text-gray-600 font-medium">
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold shrink-0">✓</span>
              <span>To design an edge-friendly, real-time tracking dashboard utilizing high-precision GPS geofencing.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold shrink-0">✓</span>
              <span>To implement a lightweight passive audio stress recognition classifier to trigger alarms hands-free.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold shrink-0">✓</span>
              <span>To model street safety scoring vectors (Safe Route) aiding commuters in mapping secure routes.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold shrink-0">✓</span>
              <span>To engineer robust evidence-gathering vaults combining ambient video and acoustic signatures.</span>
            </li>
          </ul>
        </div>

        {/* Core Architectural Features */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold text-secondary/85 uppercase tracking-widest pl-1">
            System Capabilities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            <div className="p-4 bg-white/60 border border-white/70 rounded-2xl shadow-sm space-y-1">
              <h4 className="text-primary font-bold uppercase text-[10px] tracking-wider">Passive Acoustic AI</h4>
              <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Runs continuous stress keyword scans, triggering alert sequences automatically on vocal duress.</p>
            </div>
            <div className="p-4 bg-white/60 border border-white/70 rounded-2xl shadow-sm space-y-1">
              <h4 className="text-primary font-bold uppercase text-[10px] tracking-wider">AI Safe Route</h4>
              <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Computes local lighting scores and crime grids to route users away from isolation zones.</p>
            </div>
            <div className="p-4 bg-white/60 border border-white/70 rounded-2xl shadow-sm space-y-1">
              <h4 className="text-primary font-bold uppercase text-[10px] tracking-wider">Secure Alert Broadcast</h4>
              <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Leverages multi-channel messaging arrays to relay real-time coordinate streams to pre-saved guardians.</p>
            </div>
            <div className="p-4 bg-white/60 border border-white/70 rounded-2xl shadow-sm space-y-1">
              <h4 className="text-primary font-bold uppercase text-[10px] tracking-wider">Evidentiary Vaults</h4>
              <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Encrypts audio/video monitoring captures locally to serve as tamper-proof courtroom evidence.</p>
            </div>
          </div>
        </div>

        {/* Academic Affiliation & Developers */}
        <div className="glass-card rounded-3xl p-5 border border-white/60 shadow-md space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-secondary uppercase tracking-widest border-b border-gray-100 pb-2">
            <Users className="w-4.5 h-4.5 text-primary" />
            <span>Developer & Affiliation</span>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">PROJECT DEVELOPER</span>
              <span className="font-extrabold text-gray-800 text-sm">Sriaarthi Srinivasan</span>
              <p className="text-gray-500 font-medium">B.E. Computer Science and Engineering</p>
            </div>

            <div className="space-y-1 md:text-right">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">ACADEMIC INSTITUTION</span>
              <span className="font-extrabold text-gradient text-sm block">College of Engineering, Guindy</span>
              <span className="font-bold text-secondary">Anna University, Chennai</span>
            </div>
          </div>

          <div className="p-3 bg-primary/5 rounded-2xl border border-primary/5 flex items-center justify-center space-x-2 text-[10px] font-bold text-primary uppercase tracking-wider">
            <Award className="w-4 h-4 text-primary animate-pulse" />
            <span>Department of Computer Science Capstone Project 2026</span>
          </div>
        </div>

      </div>
    </div>
  );
}

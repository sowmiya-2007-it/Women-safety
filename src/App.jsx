import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BottomNavigation from './components/BottomNavigation';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Splash from './pages/Splash';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import SOS from './pages/SOS';
import EmergencyContacts from './pages/EmergencyContacts';
import LiveLocation from './pages/LiveLocation';
import SafeRoute from './pages/SafeRoute';
import AIAnalysis from './pages/AIAnalysis';
import AudioRecorder from './pages/AudioRecorder';
import VideoRecorder from './pages/VideoRecorder';
import Helpline from './pages/Helpline';
import SafetyTips from './pages/SafetyTips';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import About from './pages/About';

function LayoutWrapper({ children }) {
  const location = useLocation();
  
  // Pages that don't display global Header/Footer/Navbar/Sidebar structures
  const isAuthPage = ['/splash', '/', '/welcome', '/login', '/register', '/forgot-password'].includes(location.pathname);
  
  // SOS page displays a custom localized header back button, so we hide global ones
  const isSOSPage = location.pathname === '/sos';

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#07030b]">
      {/* Top horizontal navigation bar for Desktop */}
      <Navbar />
      
      <div className="flex flex-1 relative">
        {/* Persistent Left Sidebar drawer for Desktop/Laptops */}
        <Sidebar />
        
        {/* Main core view scroll space */}
        <main className="flex-1 flex flex-col min-h-[calc(100vh-65px)] overflow-y-auto pb-20 md:pb-0">
          {!isSOSPage && <Header />}
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </main>
      </div>

      {/* Persistent Bottom Tab navigation bar for Mobile */}
      <BottomNavigation />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          {/* Introductory & Auth Onboarding */}
          <Route path="/" element={<Splash />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Connected Application Hub */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/emergency-contacts" element={<EmergencyContacts />} />
          <Route path="/live-location" element={<LiveLocation />} />
          <Route path="/safe-route" element={<SafeRoute />} />
          <Route path="/ai-analysis" element={<AIAnalysis />} />
          <Route path="/audio-recorder" element={<AudioRecorder />} />
          <Route path="/video-recorder" element={<VideoRecorder />} />
          <Route path="/helpline" element={<Helpline />} />
          <Route path="/safety-tips" element={<SafetyTips />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/about" element={<About />} />

          {/* Catch-all Fallback redirection */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

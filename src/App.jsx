import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import ProfileSetup from './screens/ProfileSetup';
import SwipeScreen from './screens/SwipeScreen';
import CompatibilityScreen from './screens/CompatibilityScreen';
import ChatScreen from './screens/ChatScreen';
import ExploreScreen from './screens/ExploreScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import SettingsScreen from './screens/SettingsScreen';
import BottomNav from './components/BottomNav';
import MiniPlayer from './components/MiniPlayer';
import FloatingParticles from './components/FloatingParticles';

const NAV_SCREENS = ['/swipe', '/vibe', '/explore', '/chat', '/analytics', '/settings'];

function AppInner() {
  const location = useLocation();
  const showNav = NAV_SCREENS.some(s => location.pathname.startsWith(s));

  return (
    <>
      <FloatingParticles />
      {/* Ambient orbs */}
      <div className="ambient-orb" style={{
        width: 280, height: 280,
        background: 'radial-gradient(circle, rgba(255,79,163,0.18) 0%, transparent 70%)',
        top: -80, right: -80,
      }} />
      <div className="ambient-orb" style={{
        width: 220, height: 220,
        background: 'radial-gradient(circle, rgba(196,77,255,0.14) 0%, transparent 70%)',
        bottom: 200, left: -60,
      }} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/setup" element={<ProfileSetup />} />
          <Route path="/swipe" element={<SwipeScreen />} />
          <Route path="/vibe" element={<CompatibilityScreen />} />
          <Route path="/chat" element={<ChatScreen />} />
          <Route path="/explore" element={<ExploreScreen />} />
          <Route path="/analytics" element={<AnalyticsScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
        </Routes>
      </AnimatePresence>

      {showNav && (
        <>
          <MiniPlayer />
          <BottomNav />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppInner />
    </Router>
  );
}

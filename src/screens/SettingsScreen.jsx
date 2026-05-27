import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Bell, Shield, Music2, Heart, Eye, MapPin, Crown,
  ChevronRight, Moon, Zap, Radio, Headphones, Globe, Lock, Trash2
} from 'lucide-react';
import { currentUser } from '../data/mockData';

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, x: 60, transition: { duration: 0.25 } },
};

function Toggle({ value, onChange }) {
  return (
    <motion.div
      onClick={() => onChange(!value)}
      style={{
        width: 50, height: 28, borderRadius: 99, cursor: 'pointer',
        background: value ? 'linear-gradient(135deg, #ff4fa3, #c44dff)' : 'rgba(255,255,255,0.12)',
        position: 'relative', flexShrink: 0,
        boxShadow: value ? '0 0 14px rgba(255,79,163,0.5)' : 'none',
        transition: 'all 0.25s ease',
      }}
    >
      <motion.div
        animate={{ x: value ? 22 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
        style={{
          position: 'absolute', top: 3, width: 22, height: 22,
          borderRadius: '50%', background: 'white',
          boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        }}
      />
    </motion.div>
  );
}

function SettingRow({ icon: Icon, label, sublabel, right, color = '#ff4fa3', onClick, danger }) {
  return (
    <motion.div whileTap={{ scale: 0.98 }} onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
        borderRadius: 16, cursor: onClick ? 'pointer' : 'default',
        transition: 'background 0.15s',
      }}
      whileHover={onClick ? { background: 'rgba(255,79,163,0.05)' } : {}}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 13, flexShrink: 0,
        background: danger ? 'rgba(255,80,80,0.12)' : `rgba(255,79,163,0.12)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon size={18} color={danger ? '#ff5050' : color} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: danger ? '#ff5050' : 'white' }}>{label}</div>
        {sublabel && <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 1 }}>{sublabel}</div>}
      </div>
      {right ?? (onClick && <ChevronRight size={16} color="rgba(255,255,255,0.25)" />)}
    </motion.div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,79,163,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 24px', marginBottom: 6 }}>{title}</div>
      <div style={{
        margin: '0 24px',
        background: 'rgba(26,16,38,0.55)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,79,163,0.12)', borderRadius: 20, overflow: 'hidden',
      }}>
        {children}
      </div>
    </div>
  );
}

const ONBOARDING_SLIDES = [
  { emoji: '🎵', title: 'Music-First Matching', desc: 'We analyze your Spotify, Apple Music, and listening habits to find your true musical soulmate.' },
  { emoji: '💕', title: 'Vibe Compatibility', desc: 'Our AI compares 50+ musical dimensions — from tempo preferences to emotional intensity.' },
  { emoji: '👑', title: 'Go Premium', desc: 'Unlock unlimited matches, see who liked you, and get priority vibe matching with Premium.' },
];

function PremiumBanner() {
  const [slide, setSlide] = useState(0);

  return (
    <div style={{ padding: '0 24px 20px' }}>
      <div style={{
        borderRadius: 24, overflow: 'hidden',
        background: 'linear-gradient(135deg, #1a0933 0%, #2d1155 50%, #1a1026 100%)',
        border: '1px solid rgba(255,79,163,0.35)',
        boxShadow: '0 0 30px rgba(255,79,163,0.15)',
        padding: '22px 20px',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30, width: 120, height: 120,
          background: 'radial-gradient(circle, rgba(196,77,255,0.25) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Crown size={16} color="#FFD700" />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#FFD700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>VibeMatch Premium</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={slide}
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>{ONBOARDING_SLIDES[slide].emoji}</div>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>{ONBOARDING_SLIDES[slide].title}</h3>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{ONBOARDING_SLIDES[slide].desc}</p>
          </motion.div>
        </AnimatePresence>

        <div style={{ display: 'flex', gap: 6, margin: '16px 0 18px' }}>
          {ONBOARDING_SLIDES.map((_, i) => (
            <motion.div key={i} onClick={() => setSlide(i)} animate={{ width: i === slide ? 20 : 6 }}
              transition={{ duration: 0.25 }}
              style={{ height: 6, borderRadius: 99, background: i === slide ? '#ff4fa3' : 'rgba(255,255,255,0.2)', cursor: 'pointer' }} />
          ))}
        </div>

        <motion.button whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.02 }}
          style={{
            width: '100%', padding: '14px', borderRadius: 14, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, #FFD700, #FFA500)',
            fontFamily: 'Poppins,sans-serif', fontSize: 15, fontWeight: 700, color: '#1a0010',
            boxShadow: '0 0 24px rgba(255,215,0,0.35)',
          }}>
          👑 Upgrade to Premium · $9.99/mo
        </motion.button>
      </div>
    </div>
  );
}

export default function SettingsScreen() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    notifications: true,
    musicSharing: true,
    locationVisible: true,
    darkMode: true,
    autoPlay: false,
    showOnline: true,
    discoverable: true,
    aiMatching: true,
  });
  const set = (key) => (val) => setSettings(s => ({ ...s, [key]: val }));

  return (
    <motion.div
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="screen"
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '52px 24px 20px' }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)} className="btn btn-icon" style={{ width: 40, height: 40 }}>
          <ArrowLeft size={20} />
        </motion.button>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>Settings</h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Customize your vibe ✨</p>
        </div>
      </div>

      {/* Profile card */}
      <div style={{ padding: '0 24px 20px' }}>
        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
            background: 'rgba(255,79,163,0.07)', border: '1px solid rgba(255,79,163,0.22)',
            borderRadius: 20, cursor: 'pointer',
          }}>
          <div style={{ position: 'relative' }}>
            <img src={currentUser.avatar} alt={currentUser.name}
              style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '2px solid #ff4fa3', boxShadow: '0 0 14px rgba(255,79,163,0.4)' }} />
            <div style={{
              position: 'absolute', bottom: 1, right: 1, width: 14, height: 14,
              background: '#22c55e', borderRadius: '50%', border: '2px solid #0a0414',
            }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>{currentUser.name}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{currentUser.bio.slice(0, 36)}...</div>
          </div>
          <ChevronRight size={18} color="rgba(255,79,163,0.6)" />
        </motion.div>
      </div>

      {/* Premium banner */}
      <PremiumBanner />

      {/* Notifications */}
      <Section title="Notifications">
        <SettingRow icon={Bell} label="Push Notifications" sublabel="Matches, messages & vibes"
          right={<Toggle value={settings.notifications} onChange={set('notifications')} />} />
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 16px' }} />
        <SettingRow icon={Music2} label="Music Activity" sublabel="Show what you're listening to"
          right={<Toggle value={settings.musicSharing} onChange={set('musicSharing')} />} />
      </Section>

      <div style={{ height: 16 }} />

      {/* Privacy */}
      <Section title="Privacy & Visibility">
        <SettingRow icon={MapPin} label="Show Location" sublabel="Let nearby vibers find you"
          right={<Toggle value={settings.locationVisible} onChange={set('locationVisible')} />} />
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 16px' }} />
        <SettingRow icon={Eye} label="Show Online Status"
          right={<Toggle value={settings.showOnline} onChange={set('showOnline')} />} />
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 16px' }} />
        <SettingRow icon={Globe} label="Discoverable" sublabel="Appear in Explore & nearby"
          right={<Toggle value={settings.discoverable} onChange={set('discoverable')} />} />
      </Section>

      <div style={{ height: 16 }} />

      {/* Music & Preferences */}
      <Section title="Music & AI">
        <SettingRow icon={Zap} label="AI Smart Matching" sublabel="Use listening data to improve matches"
          right={<Toggle value={settings.aiMatching} onChange={set('aiMatching')} />} />
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 16px' }} />
        <SettingRow icon={Radio} label="Auto-Play Shared Tracks"
          right={<Toggle value={settings.autoPlay} onChange={set('autoPlay')} />} />
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 16px' }} />
        <SettingRow icon={Headphones} label="Connect Spotify" sublabel="Tap to link your account" onClick={() => {}} />
      </Section>

      <div style={{ height: 16 }} />

      {/* App */}
      <Section title="App">
        <SettingRow icon={Moon} label="Dark Mode" right={<Toggle value={settings.darkMode} onChange={set('darkMode')} />} />
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 16px' }} />
        <SettingRow icon={Shield} label="Privacy Policy" onClick={() => {}} />
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 16px' }} />
        <SettingRow icon={Lock} label="Change Password" onClick={() => {}} />
      </Section>

      <div style={{ height: 16 }} />

      {/* Danger zone */}
      <Section title="Account">
        <SettingRow icon={Trash2} label="Delete Account" sublabel="This action cannot be undone" onClick={() => {}} danger />
      </Section>

      <div style={{ height: 24 }} />

      {/* Version */}
      <div style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.2)', paddingBottom: 8 }}>
        VibeMatch v1.0.0 · Made with 💕 & 🎵
      </div>
    </motion.div>
  );
}

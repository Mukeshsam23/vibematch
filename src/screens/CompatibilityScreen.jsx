import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Share2, Heart, Music2, ChevronDown } from 'lucide-react';
import { currentUser, matchedUser, sharedData } from '../data/mockData';

const pageVariants = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.3 } },
};

function VennDiagram() {
  const [pct, setPct] = useState(0);
  const [activeTab, setActiveTab] = useState('artists');

  useEffect(() => {
    let frame;
    let start = null;
    const target = sharedData.compatibility;
    const duration = 1800;
    const animate = (ts) => {
      if (!start) start = ts;
      const prog = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - prog, 3);
      setPct(Math.round(ease * target));
      if (prog < 1) frame = requestAnimationFrame(animate);
    };
    const t = setTimeout(() => { frame = requestAnimationFrame(animate); }, 600);
    return () => { clearTimeout(t); cancelAnimationFrame(frame); };
  }, []);

  const TABS = {
    artists: { label: 'Artists', items: sharedData.sharedArtists, emoji: '🎤' },
    genres: { label: 'Genres', items: sharedData.sharedGenres, emoji: '🎸' },
    moods: { label: 'Moods', items: sharedData.sharedMoods, emoji: '💭' },
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* SVG Venn Diagram */}
      <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center', height: 240 }}>
        <svg width="340" height="220" viewBox="0 0 340 220" style={{ overflow: 'visible' }}>
          <defs>
            {/* Left circle gradient */}
            <radialGradient id="leftGrad" cx="40%" cy="50%">
              <stop offset="0%" stopColor="#ff4fa3" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ff4fa3" stopOpacity="0.08" />
            </radialGradient>
            {/* Right circle gradient */}
            <radialGradient id="rightGrad" cx="60%" cy="50%">
              <stop offset="0%" stopColor="#c44dff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#c44dff" stopOpacity="0.08" />
            </radialGradient>
            {/* Overlap gradient */}
            <radialGradient id="overlapGrad" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#ff4fa3" stopOpacity="0.75" />
              <stop offset="60%" stopColor="#c44dff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ff85b3" stopOpacity="0.35" />
            </radialGradient>
            {/* Clip for overlap */}
            <clipPath id="leftClip">
              <circle cx="130" cy="110" r="100" />
            </clipPath>
            {/* Glow filter */}
            <filter id="pinkGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="purpleGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="overlapGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Left circle glow */}
          <motion.circle cx="130" cy="110" r="100"
            fill="none" stroke="#ff4fa3" strokeWidth="1.5"
            strokeOpacity="0.6"
            filter="url(#pinkGlow)"
            animate={{ r: [100, 104, 100], strokeOpacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Left circle fill */}
          <motion.circle cx="130" cy="110" r="100"
            fill="url(#leftGrad)"
            animate={{ r: [100, 104, 100] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Right circle glow */}
          <motion.circle cx="210" cy="110" r="100"
            fill="none" stroke="#c44dff" strokeWidth="1.5"
            strokeOpacity="0.6"
            filter="url(#purpleGlow)"
            animate={{ r: [100, 96, 100], strokeOpacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
          {/* Right circle fill */}
          <motion.circle cx="210" cy="110" r="100"
            fill="url(#rightGrad)"
            animate={{ r: [100, 96, 100] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />

          {/* Overlap (right circle clipped by left circle region) */}
          <g clipPath="url(#leftClip)">
            <motion.circle cx="210" cy="110" r="100"
              fill="url(#overlapGrad)"
              filter="url(#overlapGlow)"
              animate={{ r: [100, 96, 100] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
          </g>

          {/* Left label */}
          <text x="82" y="80" textAnchor="middle" fill="rgba(255,133,179,0.9)" fontSize="10" fontWeight="700" fontFamily="Poppins,sans-serif">YOU</text>

          {/* Right label */}
          <text x="258" y="80" textAnchor="middle" fill="rgba(196,77,255,0.9)" fontSize="10" fontWeight="700" fontFamily="Poppins,sans-serif">NOAH</text>

          {/* Center percentage */}
          <motion.text x="170" y="105" textAnchor="middle" fill="white" fontSize="26" fontWeight="900" fontFamily="Poppins,sans-serif"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6, type: 'spring' }}
          >
            {pct}%
          </motion.text>
          <motion.text x="170" y="122" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="9" fontWeight="600" fontFamily="Poppins,sans-serif"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            VIBE MATCH
          </motion.text>

          {/* Floating note decorations */}
          {['♪', '♫', '♩'].map((note, i) => (
            <motion.text key={i}
              x={50 + i * 120} y={30 + i * 10}
              fontSize="14" fill="#ff4fa3" fillOpacity="0.45" fontFamily="serif"
              animate={{ y: [30 + i * 10, 15 + i * 10, 30 + i * 10], fillOpacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.6 }}
            >{note}</motion.text>
          ))}
        </svg>
      </div>

      {/* User avatars flanking the diagram */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px', marginTop: -30, position: 'relative', zIndex: 2 }}>
        {/* Current user */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          style={{ textAlign: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <img src={currentUser.avatar} alt={currentUser.name}
              style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: '2px solid #ff4fa3', boxShadow: '0 0 16px rgba(255,79,163,0.5)' }} />
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{
                position: 'absolute', inset: -4, borderRadius: '50%',
                border: '2px solid rgba(255,79,163,0.5)',
              }}
            />
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>{currentUser.name.split(' ')[0]}</div>
        </motion.div>

        <div style={{ fontSize: 20, opacity: 0.4 }}>💕</div>

        {/* Matched user */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          style={{ textAlign: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <img src={matchedUser.avatar} alt={matchedUser.name}
              style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: '2px solid #c44dff', boxShadow: '0 0 16px rgba(196,77,255,0.5)' }} />
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              style={{
                position: 'absolute', inset: -4, borderRadius: '50%',
                border: '2px solid rgba(196,77,255,0.5)',
              }}
            />
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>{matchedUser.name.split(' ')[0]}</div>
        </motion.div>
      </div>

      {/* Shared content tabs */}
      <div style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          {Object.entries(TABS).map(([key, { label, emoji }]) => (
            <motion.button key={key} whileTap={{ scale: 0.92 }}
              onClick={() => setActiveTab(key)}
              style={{
                flex: 1, padding: '8px 0', borderRadius: 12, border: 'none', cursor: 'pointer',
                fontFamily: 'Poppins,sans-serif', fontSize: 12, fontWeight: 600,
                background: activeTab === key ? 'linear-gradient(135deg, #ff4fa3, #c44dff)' : 'rgba(255,255,255,0.05)',
                color: activeTab === key ? 'white' : 'rgba(255,255,255,0.4)',
                boxShadow: activeTab === key ? '0 0 14px rgba(255,79,163,0.4)' : 'none',
                transition: 'all 0.2s ease',
              }}>
              {emoji} {label}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TABS[activeTab].items.map((item, i) => (
              <motion.div key={item}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06 }}
                style={{
                  padding: '8px 16px', borderRadius: 99,
                  background: 'linear-gradient(135deg, rgba(255,79,163,0.15), rgba(196,77,255,0.15))',
                  border: '1px solid rgba(255,79,163,0.35)',
                  fontSize: 13, fontWeight: 600,
                  color: 'rgba(255,255,255,0.9)',
                  boxShadow: '0 0 10px rgba(255,79,163,0.15)',
                }}>
                {TABS[activeTab].emoji} {item}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function CompatibilityScreen() {
  const navigate = useNavigate();

  return (
    <motion.div
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="screen"
    >
      {/* Header */}
      <div style={{ padding: '52px 24px 20px' }}>
        <div style={{ marginBottom: 4 }}>
          <p style={{ fontSize: 13, color: 'rgba(255,79,163,0.8)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Vibe Check</p>
          <h1 style={{ fontSize: 26, fontWeight: 800 }}>Your Compatibility</h1>
        </div>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)' }}>See how your music tastes overlap ✨</p>
      </div>

      {/* Matched user card */}
      <div style={{ padding: '0 24px 16px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
          background: 'rgba(255,79,163,0.07)', border: '1px solid rgba(255,79,163,0.2)',
          borderRadius: 20,
        }}>
          <img src={matchedUser.avatar} alt={matchedUser.name}
            style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', border: '2px solid #c44dff', boxShadow: '0 0 14px rgba(196,77,255,0.4)' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{matchedUser.name}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>📍 {matchedUser.location}</div>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/chat')}
            style={{
              padding: '8px 16px', borderRadius: 99,
              background: 'linear-gradient(135deg, #ff4fa3, #c44dff)',
              border: 'none', cursor: 'pointer', color: 'white',
              fontFamily: 'Poppins,sans-serif', fontSize: 13, fontWeight: 600,
              boxShadow: '0 0 14px rgba(255,79,163,0.4)',
            }}>
            Chat 💬
          </motion.button>
        </div>
      </div>

      {/* Venn Diagram */}
      <div style={{ padding: '8px 24px' }}>
        <div style={{
          background: 'rgba(26,16,38,0.6)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,79,163,0.18)', borderRadius: 28, padding: '24px 20px',
        }}>
          <VennDiagram />
        </div>
      </div>

      {/* Stats row */}
      <div style={{ padding: '16px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          {[
            { label: 'Shared Artists', value: sharedData.sharedArtists.length, icon: '🎤' },
            { label: 'Shared Genres', value: sharedData.sharedGenres.length, icon: '🎸' },
            { label: 'Shared Moods', value: sharedData.sharedMoods.length, icon: '💭' },
          ].map(({ label, value, icon }) => (
            <motion.div key={label}
              whileHover={{ scale: 1.04 }}
              style={{
                textAlign: 'center', padding: '16px 8px',
                background: 'rgba(255,79,163,0.06)', border: '1px solid rgba(255,79,163,0.18)',
                borderRadius: 18,
              }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#ff4fa3' }}>{value}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Top match */}
      <div style={{ padding: '0 24px 16px' }}>
        <div style={{
          padding: '16px 18px',
          background: 'linear-gradient(135deg, rgba(255,79,163,0.12), rgba(196,77,255,0.08))',
          border: '1px solid rgba(255,79,163,0.25)', borderRadius: 20,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: 36 }}>🏆</motion.div>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>Top Shared Artist</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'white' }}>{sharedData.topMatch}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,79,163,0.8)' }}>Your ultimate musical bond 🎵</div>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div style={{ padding: '0 24px', display: 'flex', gap: 12 }}>
        <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigate('/chat')}
          className="btn btn-primary" style={{ flex: 2, height: 50 }}>
          <MessageCircle size={18} /> Send Message
        </motion.button>
        <motion.button whileTap={{ scale: 0.95 }}
          className="btn btn-ghost" style={{ flex: 1, height: 50 }}>
          <Share2 size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
}

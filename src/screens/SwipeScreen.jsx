import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Heart, Music2, Star, Zap, Settings } from 'lucide-react';
import { swipeProfiles } from '../data/mockData';

const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

function SwipeCard({ profile, onSwipe, isTop, style }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const opacity = useTransform(x, [-180, -80, 0, 80, 180], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [10, 80], [0, 1]);
  const nopeOpacity = useTransform(x, [-80, -10], [1, 0]);

  const handleDragEnd = (_, info) => {
    if (Math.abs(info.offset.x) > 100) {
      onSwipe(info.offset.x > 0 ? 'right' : 'left');
    }
  };

  if (!isTop) {
    return (
      <motion.div style={{
        position: 'absolute', inset: 0, ...style,
        borderRadius: 32, overflow: 'hidden',
        background: profile.gradient,
        border: '1px solid rgba(255,79,163,0.2)',
      }} />
    );
  }

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      style={{ x, rotate, opacity, position: 'absolute', inset: 0, cursor: 'grab', ...style }}
    >
      <div style={{
        width: '100%', height: '100%', borderRadius: 32, overflow: 'hidden',
        background: profile.gradient,
        border: '1px solid rgba(255,79,163,0.25)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(255,79,163,0.12)',
        position: 'relative',
      }}>
        {/* Profile image */}
        <img src={profile.avatar} alt={profile.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,4,20,0.95) 0%, rgba(10,4,20,0.3) 50%, transparent 80%)',
        }} />

        {/* LIKE / NOPE stamps */}
        <motion.div style={{
          position: 'absolute', top: 40, left: 24, opacity: likeOpacity,
          background: 'rgba(255,79,163,0.15)', border: '3px solid #ff4fa3',
          borderRadius: 12, padding: '6px 16px', transform: 'rotate(-12deg)',
        }}>
          <span style={{ fontSize: 22, fontWeight: 900, color: '#ff4fa3', letterSpacing: 2 }}>VIBE ✓</span>
        </motion.div>
        <motion.div style={{
          position: 'absolute', top: 40, right: 24, opacity: nopeOpacity,
          background: 'rgba(100,100,255,0.1)', border: '3px solid rgba(150,150,255,0.7)',
          borderRadius: 12, padding: '6px 16px', transform: 'rotate(12deg)',
        }}>
          <span style={{ fontSize: 22, fontWeight: 900, color: 'rgba(180,180,255,0.9)', letterSpacing: 2 }}>NOPE</span>
        </motion.div>

        {/* Profile info */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 22px' }}>
          {/* Compatibility badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 10,
            background: 'rgba(255,79,163,0.2)', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,79,163,0.4)', borderRadius: 99,
            padding: '5px 12px',
          }}>
            <Zap size={12} fill="#ff4fa3" color="#ff4fa3" />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#ff4fa3' }}>{profile.compatibility}% match</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>{profile.name}, {profile.age}</h2>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10 }}>📍 {profile.location}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {profile.genres.map(g => (
                  <span key={g} style={{
                    fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 99,
                    background: 'rgba(255,79,163,0.15)', border: '1px solid rgba(255,79,163,0.3)', color: '#ff85b3',
                  }}>{g}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Top artists strip */}
          <div style={{ marginTop: 14, padding: '10px 14px', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(10px)', borderRadius: 14 }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Top Artists</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'white' }}>{profile.topArtists.join(' · ')}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SwipeScreen() {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState(swipeProfiles);
  const [lastAction, setLastAction] = useState(null);

  const handleSwipe = (dir) => {
    setLastAction(dir);
    setProfiles(p => p.slice(1));
    setTimeout(() => setLastAction(null), 600);
  };

  const current = profiles[0];
  const next = profiles[1];

  return (
    <motion.div
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="screen"
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '52px 24px 20px' }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800 }}>Discover</h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Swipe to find your vibe 🎵</p>
        </div>
        <motion.button whileTap={{ scale: 0.9 }} className="btn btn-icon" onClick={() => navigate('/settings')}>
          <Settings size={20} />
        </motion.button>
      </div>

      {/* Card stack */}
      <div style={{ flex: 1, padding: '0 20px', position: 'relative', minHeight: 440 }}>
        <AnimatePresence>
          {profiles.length === 0 ? (
            <motion.div key="empty"
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              style={{
                position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24,
              }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🎵</div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>You've seen everyone!</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', marginBottom: 24 }}>Check back soon for new music lovers near you</p>
              <button className="btn btn-primary" onClick={() => setProfiles(swipeProfiles)}>Start Over</button>
            </motion.div>
          ) : (
            <>
              {next && (
                <SwipeCard key={next.id} profile={next} isTop={false} onSwipe={() => {}}
                  style={{ transform: 'scale(0.94) translateY(16px)', zIndex: 1 }} />
              )}
              <AnimatePresence>
                <SwipeCard key={current.id} profile={current} isTop={true} onSwipe={handleSwipe}
                  style={{ zIndex: 2 }} />
              </AnimatePresence>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Action buttons */}
      {profiles.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '20px 24px 8px' }}>
          <motion.button whileTap={{ scale: 0.85 }} whileHover={{ scale: 1.08 }}
            onClick={() => handleSwipe('left')}
            style={{
              width: 58, height: 58, borderRadius: '50%', border: 'none', cursor: 'pointer',
              background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
            <X size={26} color="rgba(180,180,220,0.7)" />
          </motion.button>

          <motion.button whileTap={{ scale: 0.85 }} whileHover={{ scale: 1.08 }}
            onClick={() => navigate('/vibe')}
            style={{
              width: 46, height: 46, borderRadius: '50%', border: 'none', cursor: 'pointer',
              background: 'rgba(255,79,163,0.1)', border: '1.5px solid rgba(255,79,163,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
            <Music2 size={20} color="#ff4fa3" />
          </motion.button>

          <motion.button whileTap={{ scale: 0.85 }} whileHover={{ scale: 1.08 }}
            onClick={() => handleSwipe('right')}
            style={{
              width: 68, height: 68, borderRadius: '50%', border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, #ff4fa3, #c44dff)',
              boxShadow: '0 0 24px rgba(255,79,163,0.55)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
            <Heart size={30} color="white" fill="white" />
          </motion.button>

          <motion.button whileTap={{ scale: 0.85 }} whileHover={{ scale: 1.08 }}
            style={{
              width: 46, height: 46, borderRadius: '50%', border: 'none', cursor: 'pointer',
              background: 'rgba(255,220,50,0.1)', border: '1.5px solid rgba(255,220,50,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
            <Star size={20} color="rgba(255,220,50,0.8)" />
          </motion.button>

          <motion.button whileTap={{ scale: 0.85 }} whileHover={{ scale: 1.08 }}
            style={{
              width: 58, height: 58, borderRadius: '50%', border: 'none', cursor: 'pointer',
              background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
            <Zap size={22} color="rgba(255,200,50,0.7)" />
          </motion.button>
        </div>
      )}
    </motion.div>
  );
}

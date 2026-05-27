import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/login'), 3200);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="screen-no-nav" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh', position: 'relative', overflow: 'hidden',
    }}>
      {/* Animated wave background */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {[...Array(8)].map((_, i) => (
          <motion.div key={i}
            animate={{ scaleY: [0.2, 1, 0.2], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.2 + i * 0.15, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              bottom: '30%',
              left: `${10 + i * 10}%`,
              width: 6,
              height: 80,
              borderRadius: 99,
              background: `linear-gradient(180deg, #ff4fa3, #c44dff)`,
              opacity: 0.4,
              boxShadow: '0 0 12px rgba(255,79,163,0.5)',
              transformOrigin: 'center bottom',
            }}
          />
        ))}
        {/* Large glow orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', width: 400, height: 400, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,79,163,0.35) 0%, transparent 70%)',
            top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.22, 0.1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          style={{
            position: 'absolute', width: 300, height: 300, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(196,77,255,0.3) 0%, transparent 70%)',
            top: '40%', left: '55%', transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 14, stiffness: 120, delay: 0.2 }}
        style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}
      >
        {/* Icon circle */}
        <motion.div
          animate={{ boxShadow: ['0 0 30px rgba(255,79,163,0.5)', '0 0 70px rgba(255,79,163,0.9)', '0 0 30px rgba(255,79,163,0.5)'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 100, height: 100, borderRadius: '50%', margin: '0 auto 24px',
            background: 'linear-gradient(135deg, #ff4fa3 0%, #c44dff 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 44,
          }}
        >
          🎵
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: 42, fontWeight: 900, letterSpacing: '-1px',
            background: 'linear-gradient(135deg, #ff4fa3 0%, #ff85b3 50%, #c44dff 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            textShadow: 'none', marginBottom: 8,
          }}
        >
          VibeMatch
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.08em', textTransform: 'uppercase' }}
        >
          Connect Through Music
        </motion.p>
      </motion.div>

      {/* Loading dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ position: 'absolute', bottom: 80, display: 'flex', gap: 8 }}
      >
        {[0, 1, 2].map(i => (
          <motion.div key={i}
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.2 }}
            style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff4fa3' }}
          />
        ))}
      </motion.div>
    </div>
  );
}

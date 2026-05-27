import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Music, ArrowRight } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -30, transition: { duration: 0.3 } },
};

export default function LoginScreen() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // login | signup
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/setup');
    }, 1400);
  };

  return (
    <motion.div
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="screen-no-nav"
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}
    >
      {/* Top decorative */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 260, overflow: 'hidden', pointerEvents: 'none' }}>
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{
            position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
            width: 340, height: 340, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,79,163,0.22) 0%, transparent 70%)',
          }}
        />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '40px 24px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%', margin: '0 auto 16px',
            background: 'linear-gradient(135deg, #ff4fa3, #c44dff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 30px rgba(255,79,163,0.5)',
            fontSize: 28,
          }}>🎵</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, marginBottom: 6 }}>
            {mode === 'login' ? 'Welcome back' : 'Join VibeMatch'}
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
            {mode === 'login' ? 'Your vibe awaits ✨' : 'Find your music soulmate 🎵'}
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{
            display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: 14,
            padding: 4, marginBottom: 28, border: '1px solid rgba(255,79,163,0.15)',
          }}>
          {['login', 'signup'].map(m => (
            <motion.button key={m} onClick={() => setMode(m)}
              style={{
                flex: 1, padding: '10px 0', border: 'none', cursor: 'pointer', borderRadius: 11,
                fontFamily: 'Poppins, sans-serif', fontSize: 14, fontWeight: 600,
                background: mode === m ? 'linear-gradient(135deg, #ff4fa3, #c44dff)' : 'transparent',
                color: mode === m ? 'white' : 'rgba(255,255,255,0.45)',
                boxShadow: mode === m ? '0 0 16px rgba(255,79,163,0.4)' : 'none',
                transition: 'all 0.25s ease',
              }}>
              {m === 'login' ? 'Sign In' : 'Sign Up'}
            </motion.button>
          ))}
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          <AnimatePresence>
            {mode === 'signup' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}
              >
                <div style={{ position: 'relative' }}>
                  <User size={17} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,79,163,0.7)' }} />
                  <input className="input" placeholder="Your name" value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    style={{ paddingLeft: 44 }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ position: 'relative' }}>
            <Mail size={17} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,79,163,0.7)' }} />
            <input className="input" type="email" placeholder="Email address" value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              style={{ paddingLeft: 44 }} />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={17} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,79,163,0.7)' }} />
            <input className="input" type={showPw ? 'text' : 'password'} placeholder="Password" value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              style={{ paddingLeft: 44, paddingRight: 48 }} />
            <button onClick={() => setShowPw(s => !s)} style={{
              position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)',
            }}>
              {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {mode === 'login' && (
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: 13, color: '#ff4fa3', cursor: 'pointer' }}>Forgot password?</span>
            </div>
          )}

          <motion.button
            whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.02 }}
            onClick={handleSubmit}
            className="btn btn-primary"
            style={{ width: '100%', height: 52, fontSize: 16, marginTop: 4, position: 'relative', overflow: 'hidden' }}
          >
            {loading ? (
              <div className="spinner" style={{ width: 22, height: 22, borderWidth: 2 }} />
            ) : (
              <>
                {mode === 'login' ? 'Sign In' : 'Create Account'}
                <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
          <div className="divider" style={{ flex: 1, margin: 0 }} />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap' }}>or continue with</span>
          <div className="divider" style={{ flex: 1, margin: 0 }} />
        </div>

        {/* Social buttons */}
        <div style={{ display: 'flex', gap: 12 }}>
          {[{ emoji: '🎵', label: 'Spotify' }, { emoji: '🍎', label: 'Apple' }].map(({ emoji, label }) => (
            <motion.button key={label} whileTap={{ scale: 0.95 }} onClick={() => navigate('/setup')}
              style={{
                flex: 1, padding: '12px 0', borderRadius: 14,
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,79,163,0.2)',
                color: 'white', fontFamily: 'Poppins,sans-serif', fontSize: 14, fontWeight: 500,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.2s ease',
              }}
            >
              <span style={{ fontSize: 18 }}>{emoji}</span> {label}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

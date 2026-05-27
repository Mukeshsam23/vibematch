import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Flame, Music2, Compass, MessageCircle, BarChart2 } from 'lucide-react';

const TABS = [
  { path: '/swipe', icon: Flame, label: 'Discover' },
  { path: '/explore', icon: Compass, label: 'Explore' },
  { path: '/vibe', icon: Music2, label: 'Vibe' },
  { path: '/chat', icon: MessageCircle, label: 'Chat' },
  { path: '/analytics', icon: BarChart2, label: 'Stats' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 22, stiffness: 200 }}
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 430,
        zIndex: 100,
        background: 'rgba(10, 4, 20, 0.92)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        borderTop: '1px solid rgba(255,79,163,0.18)',
        padding: '8px 8px 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        boxShadow: '0 -8px 40px rgba(0,0,0,0.5)',
      }}
    >
      {TABS.map(({ path, icon: Icon, label }) => {
        const active = location.pathname === path || (path === '/vibe' && location.pathname === '/vibe');
        return (
          <motion.button
            key={path}
            whileTap={{ scale: 0.88 }}
            onClick={() => navigate(path)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              padding: '6px 12px',
              position: 'relative',
            }}
          >
            {/* Active indicator pill */}
            {active && (
              <motion.div
                layoutId="nav-active"
                style={{
                  position: 'absolute',
                  top: 0,
                  width: 40, height: 3,
                  borderRadius: 99,
                  background: 'linear-gradient(90deg, #ff4fa3, #c44dff)',
                  boxShadow: '0 0 10px rgba(255,79,163,0.8)',
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <motion.div
              animate={{
                color: active ? '#ff4fa3' : 'rgba(255,255,255,0.4)',
                filter: active ? 'drop-shadow(0 0 8px rgba(255,79,163,0.7))' : 'none',
                scale: active ? 1.15 : 1,
              }}
              transition={{ duration: 0.2 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
            </motion.div>
            <motion.span
              animate={{
                color: active ? '#ff4fa3' : 'rgba(255,255,255,0.35)',
                fontWeight: active ? 600 : 400,
              }}
              style={{ fontSize: 10, letterSpacing: '0.02em' }}
            >
              {label}
            </motion.span>
          </motion.button>
        );
      })}
    </motion.nav>
  );
}

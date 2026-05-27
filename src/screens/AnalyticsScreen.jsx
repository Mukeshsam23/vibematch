import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { currentUser } from '../data/mockData';

const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.25 } },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const COMPAT_DATA = [62, 71, 75, 80, 84, 87];
const MOOD_DATA = [
  { label: 'Romantic', value: 88, color: '#ff4fa3' },
  { label: 'Dreamy', value: 76, color: '#c44dff' },
  { label: 'Melancholic', value: 92, color: '#7b61ff' },
  { label: 'Chill', value: 65, color: '#ff85b3' },
  { label: 'Intense', value: 58, color: '#ff6b6b' },
];

function CompatibilityGraph() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 300); return () => clearTimeout(t); }, []);

  const maxVal = Math.max(...COMPAT_DATA);
  const minVal = Math.min(...COMPAT_DATA);
  const W = 310, H = 120;
  const pad = { l: 8, r: 8, t: 16, b: 8 };
  const pts = COMPAT_DATA.map((v, i) => ({
    x: pad.l + (i / (COMPAT_DATA.length - 1)) * (W - pad.l - pad.r),
    y: pad.t + (1 - (v - minVal + 5) / (maxVal - minVal + 10)) * (H - pad.t - pad.b),
    val: v,
  }));
  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaD = `${pathD} L${pts[pts.length-1].x},${H - pad.b} L${pts[0].x},${H - pad.b} Z`;

  return (
    <div style={{ padding: '4px 0' }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff4fa3" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff4fa3" stopOpacity="0.02" />
          </linearGradient>
          <filter id="lineGlow">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((f, i) => (
          <line key={i} x1={pad.l} y1={pad.t + f * (H - pad.t - pad.b)}
            x2={W - pad.r} y2={pad.t + f * (H - pad.t - pad.b)}
            stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4,4" />
        ))}
        {/* Area fill */}
        <motion.path d={areaD} fill="url(#areaGrad)"
          initial={{ opacity: 0 }} animate={{ opacity: animated ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.3 }} />
        {/* Line */}
        <motion.path d={pathD} fill="none" stroke="#ff4fa3" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round"
          filter="url(#lineGlow)"
          initial={{ pathLength: 0 }} animate={{ pathLength: animated ? 1 : 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }} />
        {/* Dots */}
        {pts.map((p, i) => (
          <g key={i}>
            <motion.circle cx={p.x} cy={p.y} r={5} fill="#ff4fa3"
              filter="url(#lineGlow)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: animated ? 1 : 0, opacity: animated ? 1 : 0 }}
              transition={{ delay: 0.2 + i * 0.12, type: 'spring' }} />
            <motion.text x={p.x} y={p.y - 10} textAnchor="middle"
              fill="rgba(255,255,255,0.7)" fontSize="9" fontWeight="700" fontFamily="Poppins,sans-serif"
              initial={{ opacity: 0 }} animate={{ opacity: animated ? 1 : 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}>
              {p.val}%
            </motion.text>
          </g>
        ))}
        {/* Month labels */}
        {pts.map((p, i) => (
          <text key={i} x={p.x} y={H} textAnchor="middle"
            fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="Poppins,sans-serif">
            {MONTHS[i]}
          </text>
        ))}
      </svg>
    </div>
  );
}

function MoodBar({ mood, delay }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), delay); return () => clearTimeout(t); }, [delay]);

  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>{mood.label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: mood.color }}>{mood.value}%</span>
      </div>
      <div style={{ height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 99, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: animated ? `${mood.value}%` : 0 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          style={{ height: '100%', borderRadius: 99, background: `linear-gradient(90deg, ${mood.color}, ${mood.color}88)`,
            boxShadow: `0 0 10px ${mood.color}66` }}
        />
      </div>
    </div>
  );
}

function HeartbeatMeter({ score }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ position: 'relative', display: 'inline-block', marginBottom: 12 }}>
        <svg width="140" height="140" viewBox="0 0 140 140">
          <defs>
            <linearGradient id="meterGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff4fa3" />
              <stop offset="100%" stopColor="#c44dff" />
            </linearGradient>
          </defs>
          {/* Background arc */}
          <path d="M 20 110 A 60 60 0 1 1 120 110" fill="none"
            stroke="rgba(255,255,255,0.07)" strokeWidth="10" strokeLinecap="round" />
          {/* Filled arc */}
          <motion.path d="M 20 110 A 60 60 0 1 1 120 110" fill="none"
            stroke="url(#meterGrad)" strokeWidth="10" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: score / 100 }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.4 }}
            filter="url(#lineGlow)"
          />
          <motion.text x="70" y="75" textAnchor="middle"
            fill="white" fontSize="28" fontWeight="900" fontFamily="Poppins,sans-serif"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 2, repeat: Infinity }}>
            {score}
          </motion.text>
          <text x="70" y="94" textAnchor="middle"
            fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="Poppins,sans-serif">VIBE SCORE</text>
        </svg>
        {/* Heartbeat pulse */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          style={{
            position: 'absolute', inset: 8, borderRadius: '50%',
            border: '2px solid rgba(255,79,163,0.3)',
          }}
        />
      </div>
    </div>
  );
}

export default function AnalyticsScreen() {
  return (
    <motion.div
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="screen"
    >
      {/* Header */}
      <div style={{ padding: '52px 24px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <img src={currentUser.avatar} alt={currentUser.name}
          style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: '2px solid #ff4fa3', boxShadow: '0 0 16px rgba(255,79,163,0.4)' }} />
        <div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', fontWeight: 500, marginBottom: 2 }}>Your Profile</div>
          <h1 style={{ fontSize: 22, fontWeight: 800 }}>{currentUser.name}</h1>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{currentUser.location}</div>
        </div>
      </div>

      {/* Stat cards row */}
      <div style={{ padding: '0 24px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[
            { label: 'Matches', value: '47', emoji: '💕' },
            { label: 'Vibes', value: '312', emoji: '🎵' },
            { label: 'Chats', value: '18', emoji: '💬' },
          ].map(s => (
            <motion.div key={s.label} whileHover={{ scale: 1.05 }}
              style={{
                textAlign: 'center', padding: '16px 8px',
                background: 'rgba(255,79,163,0.06)', border: '1px solid rgba(255,79,163,0.18)',
                borderRadius: 18,
              }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{s.emoji}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#ff4fa3' }}>{s.value}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Vibe Score Meter */}
      <div style={{ padding: '8px 24px' }}>
        <div style={{
          background: 'rgba(26,16,38,0.6)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,79,163,0.18)', borderRadius: 24, padding: '20px',
        }}>
          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, textAlign: 'center' }}>Emotional Vibe Meter</div>
          <HeartbeatMeter score={currentUser.vibeScore} />
          <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 8 }}>
            You're in the top <span style={{ color: '#ff4fa3', fontWeight: 700 }}>6%</span> of music-emotional profiles
          </p>
        </div>
      </div>

      {/* Compatibility over time */}
      <div style={{ padding: '16px 24px' }}>
        <div style={{
          background: 'rgba(26,16,38,0.6)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,79,163,0.18)', borderRadius: 24, padding: '20px',
        }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Compatibility Growth</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>Average across all matches · Last 6 months</div>
          <CompatibilityGraph />
        </div>
      </div>

      {/* Mood profile */}
      <div style={{ padding: '0 24px 16px' }}>
        <div style={{
          background: 'rgba(26,16,38,0.6)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,79,163,0.18)', borderRadius: 24, padding: '20px',
        }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Mood DNA</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 18 }}>Your music emotional fingerprint</div>
          {MOOD_DATA.map((m, i) => <MoodBar key={m.label} mood={m} delay={400 + i * 100} />)}
        </div>
      </div>

      {/* Top genres */}
      <div style={{ padding: '0 24px 8px' }}>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Your Genre Universe</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {currentUser.topGenres.map((g, i) => (
            <motion.div key={g} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              style={{
                padding: '8px 18px', borderRadius: 99, fontSize: 13, fontWeight: 600,
                background: `linear-gradient(135deg, rgba(255,79,163,${0.12 + i * 0.04}), rgba(196,77,255,${0.08 + i * 0.03}))`,
                border: '1px solid rgba(255,79,163,0.3)', color: 'rgba(255,255,255,0.85)',
              }}>
              {g}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

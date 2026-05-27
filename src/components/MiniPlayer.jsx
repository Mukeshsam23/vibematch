import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, Heart, ChevronUp, Music } from 'lucide-react';

const TRACKS = [
  { title: "Self Control", artist: "Frank Ocean", duration: "4:09" },
  { title: "Ivy", artist: "Frank Ocean", duration: "4:10" },
  { title: "Nights", artist: "Frank Ocean", duration: "5:07" },
  { title: "Motion Sickness", artist: "Phoebe Bridgers", duration: "3:37" },
  { title: "Liability", artist: "Lorde", duration: "3:22" },
];

export default function MiniPlayer() {
  const [playing, setPlaying] = useState(true);
  const [liked, setLiked] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [progress, setProgress] = useState(32);
  const intervalRef = useRef(null);
  const track = TRACKS[trackIdx];

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setProgress(p => p >= 100 ? 0 : p + 0.3);
      }, 150);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing]);

  const next = () => {
    setTrackIdx(i => (i + 1) % TRACKS.length);
    setProgress(0);
  };

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 22, stiffness: 200, delay: 0.3 }}
      style={{
        position: 'fixed',
        bottom: 'var(--nav-height)',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 430,
        zIndex: 90,
        padding: '0 12px',
      }}
    >
      <div style={{
        background: 'rgba(18, 8, 32, 0.9)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        border: '1px solid rgba(255,79,163,0.25)',
        borderRadius: 20,
        padding: '10px 14px',
        boxShadow: '0 -4px 30px rgba(255,79,163,0.12), 0 4px 20px rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        {/* Album art */}
        <div style={{
          width: 44, height: 44, borderRadius: 12, flexShrink: 0,
          background: 'linear-gradient(135deg, #ff4fa3, #c44dff)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 16px rgba(255,79,163,0.5)',
          animation: playing ? 'breathe 3s ease-in-out infinite' : 'none',
        }}>
          <Music size={20} color="white" />
        </div>

        {/* Track info + progress */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 13, fontWeight: 600, color: 'white',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{track.title}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{track.artist}</div>
          {/* Progress bar */}
          <div style={{
            height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 99, overflow: 'hidden',
          }}>
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.15 }}
              style={{ height: '100%', background: 'linear-gradient(90deg, #ff4fa3, #c44dff)', borderRadius: 99 }}
            />
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={() => setLiked(l => !l)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <Heart
              size={18}
              fill={liked ? '#ff4fa3' : 'none'}
              color={liked ? '#ff4fa3' : 'rgba(255,255,255,0.5)'}
              style={{ filter: liked ? '0 0 8px rgba(255,79,163,0.8)' : 'none' }}
            />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setPlaying(p => !p)}
            style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #ff4fa3, #c44dff)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 12px rgba(255,79,163,0.5)',
            }}
          >
            {playing ? <Pause size={16} color="white" fill="white" /> : <Play size={16} color="white" fill="white" />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={next}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <SkipForward size={18} color="rgba(255,255,255,0.5)" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

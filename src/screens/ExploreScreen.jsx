import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, TrendingUp, Play, Users, Music2 } from 'lucide-react';
import { explorePlaylists, nearbyUsers } from '../data/mockData';

const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.25 } },
};

function PlaylistCard({ pl }) {
  const [playing, setPlaying] = useState(false);
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
      style={{
        minWidth: 160, height: 190, borderRadius: 24, flexShrink: 0,
        background: pl.gradient,
        border: '1px solid rgba(255,79,163,0.2)',
        padding: '16px 14px',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        position: 'relative', overflow: 'hidden', cursor: 'pointer',
      }}>
      {/* Glass shine */}
      <div style={{
        position: 'absolute', top: -30, right: -30, width: 80, height: 80,
        background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />
      <div>
        <div style={{ fontSize: 36, marginBottom: 10 }}>{pl.cover}</div>
        <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3, marginBottom: 4 }}>{pl.name}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>by {pl.curator}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{pl.tracks} tracks</div>
          <div style={{ fontSize: 11, color: 'rgba(255,79,163,0.8)', fontWeight: 600 }}>
            <Users size={9} style={{ display: 'inline', marginRight: 3 }} />{pl.listeners}
          </div>
        </div>
        <motion.button whileTap={{ scale: 0.85 }} onClick={() => setPlaying(p => !p)}
          style={{
            width: 36, height: 36, borderRadius: '50%', border: 'none', cursor: 'pointer',
            background: playing ? 'linear-gradient(135deg, #ff4fa3, #c44dff)' : 'rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: playing ? '0 0 12px rgba(255,79,163,0.6)' : 'none',
            transition: 'all 0.2s',
          }}>
          {playing ? (
            <div style={{ display: 'flex', gap: 2, alignItems: 'center', height: 12 }}>
              {[0,1,2].map(i => (
                <motion.div key={i}
                  animate={{ scaleY: [0.4, 1, 0.4] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
                  style={{ width: 2.5, height: '100%', background: 'white', borderRadius: 2, transformOrigin: 'bottom' }}
                />
              ))}
            </div>
          ) : <Play size={14} color="white" fill="white" />}
        </motion.button>
      </div>
    </motion.div>
  );
}

function NearbyUserCard({ user }) {
  const navigate = useNavigate();
  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
      onClick={() => navigate('/vibe')}
      style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20, cursor: 'pointer', transition: 'all 0.2s',
      }}>
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <img src={user.avatar} alt={user.name}
          style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,79,163,0.4)' }} />
        <div style={{
          position: 'absolute', bottom: 1, right: 1, width: 12, height: 12,
          background: '#22c55e', borderRadius: '50%', border: '2px solid #0a0414',
        }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{user.name}, {user.age}</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>🎵 {user.genre}</div>
      </div>
      <div style={{
        padding: '6px 12px', borderRadius: 99,
        background: 'rgba(255,79,163,0.12)', border: '1px solid rgba(255,79,163,0.3)',
        fontSize: 12, fontWeight: 700, color: '#ff4fa3', flexShrink: 0,
      }}>
        {user.compatibility}%
      </div>
    </motion.div>
  );
}

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'R&B', 'Indie', 'Electronic', 'Jazz', 'Pop'];

  return (
    <motion.div
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="screen"
    >
      {/* Header */}
      <div style={{ padding: '52px 24px 16px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Explore</h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', marginBottom: 18 }}>Discover music lovers near you 🎵</p>

        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search size={17} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,79,163,0.6)' }} />
          <input className="input" placeholder="Search artists, genres, vibes..."
            value={query} onChange={e => setQuery(e.target.value)}
            style={{ paddingLeft: 46 }} />
        </div>
      </div>

      {/* Filters */}
      <div className="h-scroll" style={{ padding: '0 24px 4px' }}>
        {filters.map(f => (
          <motion.button key={f} whileTap={{ scale: 0.92 }}
            onClick={() => setActiveFilter(f)}
            className={`chip ${activeFilter === f ? 'active' : ''}`}
            style={{ padding: '8px 18px', fontSize: 12, flexShrink: 0 }}>
            {f}
          </motion.button>
        ))}
      </div>

      {/* Trending playlists */}
      <div style={{ padding: '20px 24px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <TrendingUp size={16} color="#ff4fa3" />
          <span className="section-title" style={{ fontSize: 18 }}>Trending Playlists</span>
        </div>
      </div>
      <div className="h-scroll" style={{ padding: '0 24px 16px' }}>
        {explorePlaylists.map(pl => <PlaylistCard key={pl.id} pl={pl} />)}
      </div>

      {/* Nearby music lovers */}
      <div style={{ padding: '8px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <MapPin size={16} color="#ff4fa3" />
          <span className="section-title" style={{ fontSize: 18 }}>Nearby Vibers</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {nearbyUsers.map(u => <NearbyUserCard key={u.id} user={u} />)}
        </div>
      </div>

      {/* Vibe of the day */}
      <div style={{ padding: '16px 24px' }}>
        <motion.div
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          style={{
            padding: '20px', borderRadius: 24,
            background: 'linear-gradient(135deg, rgba(255,79,163,0.15), rgba(196,77,255,0.12))',
            border: '1px solid rgba(255,79,163,0.3)',
            position: 'relative', overflow: 'hidden', cursor: 'pointer',
          }}>
          <div style={{
            position: 'absolute', top: -20, right: -20, width: 100, height: 100,
            background: 'radial-gradient(circle, rgba(255,79,163,0.2) 0%, transparent 70%)',
            borderRadius: '50%',
          }} />
          <div style={{ fontSize: 11, color: '#ff4fa3', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>🔥 Vibe of the Day</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Midnight Feelings</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>Curated by VibeMatch AI · 48 tracks</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex' }}>
              {[47,44,43,46,48].map((n, i) => (
                <img key={n} src={`https://i.pravatar.cc/30?img=${n}`}
                  style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid #0a0414', marginLeft: i === 0 ? 0 : -8, objectFit: 'cover' }} />
              ))}
            </div>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>+12.4K listening now</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

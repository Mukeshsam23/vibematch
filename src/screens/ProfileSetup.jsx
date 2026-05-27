import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, ChevronRight, Check, Music2 } from 'lucide-react';

const STEPS = ['Photo', 'Artists', 'Genres', 'Moods'];

const ALL_GENRES = ['R&B', 'Indie Pop', 'Neo Soul', 'Electronic', 'Jazz', 'Hip-Hop', 'Dream Pop',
  'Alternative', 'Folk', 'Ambient', 'Lo-fi', 'Shoegaze', 'Classical', 'Punk', 'Metal', 'Reggae'];

const ALL_MOODS = ['Melancholic', 'Dreamy', 'Chill', 'Romantic', 'Energetic', 'Nostalgic',
  'Intense', 'Happy', 'Sad', 'Ethereal', 'Dark', 'Uplifting', 'Mysterious', 'Peaceful'];

const ARTISTS = [
  { name: 'Frank Ocean', emoji: '🌊' },
  { name: 'The Weeknd', emoji: '🌃' },
  { name: 'Billie Eilish', emoji: '🖤' },
  { name: 'Tyler the Creator', emoji: '🎨' },
  { name: 'SZA', emoji: '🌸' },
  { name: 'Radiohead', emoji: '🤖' },
  { name: 'Mitski', emoji: '🎭' },
  { name: 'James Blake', emoji: '🎹' },
  { name: 'Bon Iver', emoji: '🌲' },
  { name: 'FKA Twigs', emoji: '🦋' },
  { name: 'Phoebe Bridgers', emoji: '💀' },
  { name: 'Lana Del Rey', emoji: '🌹' },
];

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.25 } },
};

export default function ProfileSetup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selectedGenres, setSelectedGenres] = useState(['R&B', 'Indie Pop', 'Neo Soul']);
  const [selectedMoods, setSelectedMoods] = useState(['Melancholic', 'Dreamy', 'Romantic']);
  const [selectedArtists, setSelectedArtists] = useState(['Frank Ocean', 'The Weeknd', 'Billie Eilish']);
  const [bio, setBio] = useState('');

  const toggle = (arr, setArr, val) => setArr(a => a.includes(val) ? a.filter(x => x !== val) : [...a, val]);

  const next = () => step < STEPS.length - 1 ? setStep(s => s + 1) : navigate('/swipe');

  return (
    <motion.div
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="screen-no-nav"
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '0 0 32px' }}
    >
      {/* Header */}
      <div style={{ padding: '52px 24px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <p style={{ fontSize: 13, color: 'rgba(255,79,163,0.8)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
              Step {step + 1} of {STEPS.length}
            </p>
            <h1 style={{ fontSize: 26, fontWeight: 800 }}>{
              ['Set your photo', 'Favourite artists', 'Your genres', 'Your mood'][step]
            }</h1>
          </div>
          <div style={{
            width: 52, height: 52, borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(255,79,163,0.15), rgba(196,77,255,0.15))',
            border: '1px solid rgba(255,79,163,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>
            {['📸', '🎤', '🎸', '💭'][step]}
          </div>
        </div>

        {/* Step progress bar */}
        <div style={{ display: 'flex', gap: 6 }}>
          {STEPS.map((_, i) => (
            <motion.div key={i} style={{ flex: 1, height: 3, borderRadius: 99, overflow: 'hidden', background: 'rgba(255,255,255,0.1)' }}>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: i <= step ? 1 : 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                style={{ height: '100%', background: 'linear-gradient(90deg, #ff4fa3, #c44dff)', transformOrigin: 'left', borderRadius: 99 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div style={{ flex: 1, padding: '0 24px', overflowY: 'auto' }}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="photo"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              {/* Avatar upload */}
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <motion.div whileTap={{ scale: 0.95 }} style={{ cursor: 'pointer', display: 'inline-block' }}>
                  <div style={{
                    width: 130, height: 130, borderRadius: '50%', margin: '0 auto 16px',
                    background: 'linear-gradient(135deg, #ff4fa3, #c44dff)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 0 30px rgba(255,79,163,0.5)',
                    position: 'relative', overflow: 'hidden',
                  }}>
                    <img src="https://i.pravatar.cc/300?img=47" alt="avatar"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                    <div style={{
                      position: 'absolute', bottom: 0, left: 0, right: 0, height: 42,
                      background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Camera size={18} color="white" />
                    </div>
                  </div>
                </motion.div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Aria Chen</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Tap to change photo</p>
              </div>

              {/* Bio */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: 8 }}>Bio</label>
                <textarea className="input"
                  placeholder="Describe your music soul... 🎵"
                  value={bio} onChange={e => setBio(e.target.value)}
                  rows={3}
                  style={{ resize: 'none', lineHeight: 1.6 }}
                />
                <div style={{ textAlign: 'right', fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>{bio.length}/150</div>
              </div>

              {/* Vibe playlists */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 12 }}>Pinned Playlists</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { name: 'Late Night Drives', tracks: 42, emoji: '🌙' },
                    { name: 'Sunday Mornings', tracks: 28, emoji: '☀️' },
                    { name: 'Heartbreak Hotel', tracks: 19, emoji: '💔' },
                  ].map(pl => (
                    <div key={pl.name} style={{
                      display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
                      background: 'rgba(255,79,163,0.07)', border: '1px solid rgba(255,79,163,0.18)',
                      borderRadius: 16,
                    }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                        background: 'linear-gradient(135deg, rgba(255,79,163,0.3), rgba(196,77,255,0.3))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                      }}>{pl.emoji}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{pl.name}</div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{pl.tracks} tracks</div>
                      </div>
                      <div style={{ marginLeft: 'auto' }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: '50%',
                          background: 'rgba(255,79,163,0.15)', border: '1px solid rgba(255,79,163,0.3)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Check size={14} color="#ff4fa3" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="artists"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 18 }}>Pick your top artists · {selectedArtists.length} selected</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {ARTISTS.map(a => {
                  const sel = selectedArtists.includes(a.name);
                  return (
                    <motion.button key={a.name} whileTap={{ scale: 0.95 }}
                      onClick={() => toggle(selectedArtists, setSelectedArtists, a.name)}
                      style={{
                        background: sel ? 'rgba(255,79,163,0.18)' : 'rgba(255,255,255,0.04)',
                        border: `1px solid ${sel ? '#ff4fa3' : 'rgba(255,255,255,0.1)'}`,
                        borderRadius: 16, padding: '14px 12px', cursor: 'pointer', textAlign: 'left',
                        boxShadow: sel ? '0 0 16px rgba(255,79,163,0.25)' : 'none',
                        transition: 'all 0.2s ease',
                        position: 'relative',
                      }}>
                      <div style={{ fontSize: 28, marginBottom: 8 }}>{a.emoji}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: sel ? '#ff4fa3' : 'white' }}>{a.name}</div>
                      {sel && (
                        <div style={{
                          position: 'absolute', top: 8, right: 8,
                          width: 20, height: 20, borderRadius: '50%',
                          background: '#ff4fa3', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Check size={12} color="white" />
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="genres"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 18 }}>Pick genres that move you · {selectedGenres.length} selected</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {ALL_GENRES.map(g => (
                  <motion.button key={g} whileTap={{ scale: 0.92 }}
                    onClick={() => toggle(selectedGenres, setSelectedGenres, g)}
                    className={`chip ${selectedGenres.includes(g) ? 'active' : ''}`}
                    style={{ padding: '10px 18px', fontSize: 13 }}>
                    {g}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="moods"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 18 }}>How does music make you feel? · {selectedMoods.length} selected</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {ALL_MOODS.map(m => {
                  const sel = selectedMoods.includes(m);
                  return (
                    <motion.button key={m} whileTap={{ scale: 0.92 }}
                      onClick={() => toggle(selectedMoods, setSelectedMoods, m)}
                      style={{
                        padding: '10px 20px', borderRadius: 99, border: 'none', cursor: 'pointer',
                        fontFamily: 'Poppins, sans-serif', fontSize: 13, fontWeight: 600,
                        background: sel ? 'linear-gradient(135deg, #ff4fa3, #c44dff)' : 'rgba(255,255,255,0.06)',
                        color: sel ? 'white' : 'rgba(255,255,255,0.5)',
                        boxShadow: sel ? '0 0 14px rgba(255,79,163,0.4)' : 'none',
                        transition: 'all 0.2s ease',
                        border: sel ? 'none' : '1px solid rgba(255,255,255,0.12)',
                      }}>
                      {m}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA */}
      <div style={{ padding: '20px 24px 0' }}>
        <motion.button whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.02 }}
          className="btn btn-primary" onClick={next}
          style={{ width: '100%', height: 52, fontSize: 16 }}>
          {step === STEPS.length - 1 ? '🎵 Start Matching' : 'Continue'}
          <ChevronRight size={20} />
        </motion.button>
      </div>
    </motion.div>
  );
}

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Music2, Heart, Smile, Phone, Video, MoreHorizontal } from 'lucide-react';
import { chatMessages, matchedUser, currentUser } from '../data/mockData';

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, x: 60, transition: { duration: 0.25 } },
};

function MusicBubble({ track, sender }) {
  const [playing, setPlaying] = useState(false);
  const isMe = sender === 'me';
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      style={{
        alignSelf: isMe ? 'flex-end' : 'flex-start',
        maxWidth: '80%',
        background: isMe
          ? 'linear-gradient(135deg, rgba(255,79,163,0.25), rgba(196,77,255,0.2))'
          : 'rgba(255,255,255,0.06)',
        border: `1px solid ${isMe ? 'rgba(255,79,163,0.4)' : 'rgba(255,255,255,0.12)'}`,
        borderRadius: isMe ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
        padding: '12px 14px',
        boxShadow: isMe ? '0 0 20px rgba(255,79,163,0.2)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setPlaying(p => !p)}
          style={{
            width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, #ff4fa3, #c44dff)',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 14px rgba(255,79,163,0.5)',
          }}
        >
          {playing ? (
            <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 16 }}>
              {[0,1,2].map(i => (
                <motion.div key={i}
                  animate={{ scaleY: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                  style={{ width: 3, height: '100%', background: 'white', borderRadius: 2, transformOrigin: 'bottom' }}
                />
              ))}
            </div>
          ) : (
            <Music2 size={18} color="white" />
          )}
        </motion.button>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 2 }}>{track.name}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{track.artist} · {track.duration}</div>
          {/* Waveform */}
          <div style={{ display: 'flex', gap: 2, alignItems: 'center', marginTop: 6, height: 14 }}>
            {[3,6,4,8,5,7,3,6,4,9,5,6,3,7,4].map((h, i) => (
              <div key={i} style={{
                width: 2.5, height: h, borderRadius: 2,
                background: playing
                  ? `rgba(255,79,163,${0.4 + (h / 10) * 0.6})`
                  : 'rgba(255,255,255,0.2)',
                transition: 'background 0.3s',
              }} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function TextBubble({ msg }) {
  const isMe = msg.sender === 'me';
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', damping: 20, stiffness: 260 }}
      style={{
        alignSelf: isMe ? 'flex-end' : 'flex-start',
        maxWidth: '75%',
        background: isMe
          ? 'linear-gradient(135deg, #ff4fa3, #c44dff)'
          : 'rgba(255,255,255,0.07)',
        border: isMe ? 'none' : '1px solid rgba(255,255,255,0.1)',
        borderRadius: isMe ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
        padding: '12px 16px',
        boxShadow: isMe ? '0 4px 20px rgba(255,79,163,0.35)' : 'none',
      }}
    >
      <p style={{ fontSize: 14, lineHeight: 1.5, color: 'white', margin: 0 }}>{msg.text}</p>
      <p style={{ fontSize: 10, color: isMe ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.35)', marginTop: 4, textAlign: 'right' }}>{msg.time}</p>
    </motion.div>
  );
}

export default function ChatScreen() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    setMessages(m => [...m, { id: Date.now(), sender: 'me', text: input.trim(), time: 'Now', type: 'text' }]);
    setInput('');
    // Simulated reply
    setTimeout(() => {
      setMessages(m => [...m, { id: Date.now() + 1, sender: 'them', text: 'haha yesss 🎵❤️', time: 'Now', type: 'text' }]);
    }, 1400);
  };

  return (
    <motion.div
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        paddingBottom: 'calc(var(--nav-height) + var(--player-height) + 60px)',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '52px 20px 16px',
        background: 'rgba(10,4,20,0.85)', backdropFilter: 'blur(20px)',
        position: 'sticky', top: 0, zIndex: 10,
        borderBottom: '1px solid rgba(255,79,163,0.12)',
      }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)}
          className="btn btn-icon" style={{ width: 40, height: 40 }}>
          <ArrowLeft size={20} />
        </motion.button>
        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => navigate('/vibe')}>
          <img src={matchedUser.avatar} alt={matchedUser.name}
            style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '2px solid #c44dff', boxShadow: '0 0 14px rgba(196,77,255,0.4)' }} />
          <div style={{
            position: 'absolute', bottom: 1, right: 1, width: 12, height: 12,
            background: '#22c55e', borderRadius: '50%', border: '2px solid #0a0414',
          }} />
        </div>
        <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => navigate('/vibe')}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{matchedUser.name}</div>
          <div style={{ fontSize: 12, color: '#22c55e', fontWeight: 500 }}>🎵 Listening to Frank Ocean</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[Phone, Video].map((Icon, i) => (
            <motion.button key={i} whileTap={{ scale: 0.9 }} className="btn btn-icon" style={{ width: 38, height: 38 }}>
              <Icon size={17} />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Compatibility chip */}
      <div style={{ padding: '12px 20px' }}>
        <motion.div
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/vibe')}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            padding: '10px 20px', borderRadius: 14,
            background: 'linear-gradient(135deg, rgba(255,79,163,0.12), rgba(196,77,255,0.1))',
            border: '1px solid rgba(255,79,163,0.25)', cursor: 'pointer',
          }}>
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
            💕
          </motion.div>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
            You two share an <span style={{ color: '#ff4fa3' }}>87% vibe match</span> — mostly Frank Ocean & R&B
          </span>
        </motion.div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.map((msg) => (
          msg.type === 'music'
            ? <MusicBubble key={msg.id} track={msg.track} sender={msg.sender} />
            : <TextBubble key={msg.id} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div style={{
        position: 'fixed',
        bottom: 'calc(var(--nav-height) + var(--player-height))',
        left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 430,
        padding: '10px 16px',
        background: 'rgba(10,4,20,0.9)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,79,163,0.12)',
        display: 'flex', alignItems: 'center', gap: 10, zIndex: 20,
      }}>
        <motion.button whileTap={{ scale: 0.9 }} className="btn btn-icon" style={{ width: 40, height: 40, flexShrink: 0 }}>
          <Music2 size={18} color="#ff4fa3" />
        </motion.button>
        <div style={{ flex: 1, position: 'relative' }}>
          <input className="input" placeholder="Send a vibe..." value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            style={{ paddingRight: 48, fontSize: 14, padding: '10px 16px' }} />
          <motion.button whileTap={{ scale: 0.85 }}
            style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
            <Smile size={18} color="rgba(255,255,255,0.35)" />
          </motion.button>
        </div>
        <motion.button whileTap={{ scale: 0.88 }} onClick={send}
          style={{
            width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
            background: input.trim() ? 'linear-gradient(135deg, #ff4fa3, #c44dff)' : 'rgba(255,255,255,0.07)',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: input.trim() ? '0 0 14px rgba(255,79,163,0.5)' : 'none',
            transition: 'all 0.2s ease',
          }}>
          <Send size={16} color={input.trim() ? 'white' : 'rgba(255,255,255,0.3)'} />
        </motion.button>
      </div>
    </motion.div>
  );
}

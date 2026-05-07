import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MOODS = {
  idle: {
    color: '#a855f7',
    auraColor: 'rgba(168,85,247,0.3)',
    message: 'Ready to train!',
    eyeState: 'normal',
    bodyAnim: 'float'
  },
  pumped: {
    color: '#ff6b35',
    auraColor: 'rgba(255,107,53,0.5)',
    message: 'LETS GO! PUSH IT!',
    eyeState: 'determined',
    bodyAnim: 'shake'
  },
  eating: {
    color: '#22c55e',
    auraColor: 'rgba(34,197,94,0.3)',
    message: 'Fuel your power!',
    eyeState: 'happy',
    bodyAnim: 'float'
  },
  analyzing: {
    color: '#06b6d4',
    auraColor: 'rgba(6,182,212,0.3)',
    message: 'Analyzing gains...',
    eyeState: 'thinking',
    bodyAnim: 'float'
  },
  celebrating: {
    color: '#eab308',
    auraColor: 'rgba(234,179,8,0.5)',
    message: 'LEGENDARY!! 🌟',
    eyeState: 'excited',
    bodyAnim: 'jump'
  }
};

const TIPS = [
  "Progressive overload is the key to gains!",
  "Protein synthesis peaks 48hrs post-workout!",
  "Sleep 8hrs — that's when you ACTUALLY grow!",
  "Compound lifts first, isolation last!",
  "Water is your secret weapon, drink MORE!",
  "Form over ego — lift smart, lift long!",
  "Rest days are when you get STRONGER!",
  "Track everything — what gets measured, grows!",
  "Consistency beats intensity EVERY TIME!",
  "Mind-muscle connection is REAL — use it!"
];

export default function AnimeCharacter({ mood = 'idle' }) {
  const [currentTip, setCurrentTip] = useState(0);
  const [showTip, setShowTip] = useState(false);
  const [powerLevel, setPowerLevel] = useState(9001);
  const config = MOODS[mood] || MOODS.idle;

  useEffect(() => {
    const tipTimer = setInterval(() => {
      setShowTip(true);
      setCurrentTip(prev => (prev + 1) % TIPS.length);
      setTimeout(() => setShowTip(false), 4000);
    }, 10000);
    return () => clearInterval(tipTimer);
  }, []);

  useEffect(() => {
    if (mood === 'pumped' || mood === 'celebrating') {
      setPowerLevel(prev => Math.min(prev + Math.floor(Math.random() * 1000), 99999));
    }
  }, [mood]);

  const bodyAnimation = config.bodyAnim === 'float'
    ? { y: [0, -12, 0], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }
    : config.bodyAnim === 'shake'
    ? { x: [-3, 3, -3, 3, 0], transition: { duration: 0.4, repeat: Infinity } }
    : { y: [0, -20, 0], transition: { duration: 0.6, repeat: Infinity, ease: 'easeOut' } };

  return (
    <div style={{
      position: 'fixed',
      bottom: 20, right: 20,
      zIndex: 40,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10
    }}>
      {/* Tip Bubble */}
      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            style={{
              background: 'rgba(18,18,26,0.95)',
              border: `1px solid ${config.color}44`,
              borderRadius: 12,
              padding: '0.7rem 1rem',
              maxWidth: 200,
              fontSize: '0.78rem',
              color: '#f1f5f9',
              fontWeight: 700,
              lineHeight: 1.4,
              textAlign: 'center',
              boxShadow: `0 4px 20px ${config.auraColor}`,
              position: 'relative'
            }}
          >
            💡 {TIPS[currentTip]}
            {/* Bubble tail */}
            <div style={{
              position: 'absolute', bottom: -8, left: '50%',
              transform: 'translateX(-50%)',
              width: 0, height: 0,
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderTop: `8px solid ${config.color}44`
            }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mood Message */}
      <motion.div
        key={mood}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          background: `${config.color}22`,
          border: `1px solid ${config.color}44`,
          borderRadius: 20,
          padding: '0.3rem 0.8rem',
          fontSize: '0.7rem',
          fontWeight: 800,
          color: config.color,
          textAlign: 'center',
          letterSpacing: '0.05em'
        }}
      >
        {config.message}
      </motion.div>

      {/* Character Body */}
      <motion.div
        animate={bodyAnimation}
        style={{ cursor: 'pointer', position: 'relative' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowTip(s => !s)}
      >
        {/* Aura rings */}
        {(mood === 'pumped' || mood === 'celebrating') && (
          <>
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{
                position: 'absolute', inset: -15,
                borderRadius: '50%',
                border: `2px solid ${config.color}`,
                pointerEvents: 'none'
              }}
            />
            <motion.div
              animate={{ scale: [1, 2, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              style={{
                position: 'absolute', inset: -15,
                borderRadius: '50%',
                border: `2px solid ${config.color}`,
                pointerEvents: 'none'
              }}
            />
          </>
        )}

        {/* SVG Anime Character */}
        <svg width="90" height="110" viewBox="0 0 90 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Glow filter */}
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <radialGradient id="bodyGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2a2a3e" />
              <stop offset="100%" stopColor="#1a1a2e" />
            </radialGradient>
            <radialGradient id="skinGrad" cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fbbf77" />
              <stop offset="100%" stopColor="#d4845a" />
            </radialGradient>
            <radialGradient id="auraGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={config.color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={config.color} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Aura glow */}
          <ellipse cx="45" cy="80" rx="35" ry="20" fill="url(#auraGrad)" />

          {/* Body / Torso */}
          <rect x="25" y="55" width="40" height="40" rx="8" fill="#1e1b4b" />
          {/* Gi top lines */}
          <line x1="45" y1="55" x2="35" y2="95" stroke={config.color} strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="45" y1="55" x2="55" y2="95" stroke={config.color} strokeWidth="1.5" strokeOpacity="0.6" />
          {/* Belt */}
          <rect x="25" y="78" width="40" height="6" rx="3" fill={config.color} filter="url(#glow)" />

          {/* Arms */}
          <rect x="10" y="56" width="15" height="30" rx="7" fill="#d4845a" />
          <rect x="65" y="56" width="15" height="30" rx="7" fill="#d4845a" />
          {/* Fists */}
          <rect x="8" y="83" width="17" height="14" rx="5" fill="#c2714a" />
          <rect x="65" y="83" width="17" height="14" rx="5" fill="#c2714a" />

          {/* Legs */}
          <rect x="26" y="93" width="16" height="14" rx="5" fill="#312e81" />
          <rect x="48" y="93" width="16" height="14" rx="5" fill="#312e81" />
          {/* Feet */}
          <ellipse cx="34" cy="108" rx="9" ry="4" fill="#1e1b4b" />
          <ellipse cx="56" cy="108" rx="9" ry="4" fill="#1e1b4b" />

          {/* Neck */}
          <rect x="38" y="46" width="14" height="12" rx="5" fill="#d4845a" />

          {/* Head */}
          <ellipse cx="45" cy="36" rx="20" ry="22" fill="url(#skinGrad)" />

          {/* Hair — spiky anime style */}
          <path d="M25 28 L18 10 L30 22 L28 8 L38 20 L40 5 L45 18 L50 5 L52 20 L62 8 L60 22 L72 10 L65 28"
            fill={config.color === '#a855f7' ? '#7c3aed' : config.color}
            filter="url(#glow)"
          />
          {/* Back hair */}
          <ellipse cx="45" cy="18" rx="18" ry="14"
            fill={config.color === '#a855f7' ? '#6d28d9' : config.color}
            opacity="0.7"
          />

          {/* Eyes */}
          {config.eyeState === 'normal' && (
            <>
              <ellipse cx="37" cy="36" rx="5" ry="6" fill="white" />
              <ellipse cx="53" cy="36" rx="5" ry="6" fill="white" />
              <ellipse cx="38" cy="37" rx="3" ry="4" fill="#1a1a2e" />
              <ellipse cx="54" cy="37" rx="3" ry="4" fill="#1a1a2e" />
              <circle cx="39" cy="35" r="1" fill="white" />
              <circle cx="55" cy="35" r="1" fill="white" />
            </>
          )}
          {config.eyeState === 'determined' && (
            <>
              <ellipse cx="37" cy="36" rx="5" ry="5" fill="white" />
              <ellipse cx="53" cy="36" rx="5" ry="5" fill="white" />
              <ellipse cx="38" cy="38" rx="3.5" ry="4" fill="#ff6b35" />
              <ellipse cx="54" cy="38" rx="3.5" ry="4" fill="#ff6b35" />
              {/* Determined brows */}
              <line x1="33" y1="29" x2="43" y2="31" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="47" y1="31" x2="57" y2="29" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}
          {config.eyeState === 'happy' && (
            <>
              {/* Happy closed eyes */}
              <path d="M32 36 Q37 32 42 36" stroke="#c2714a" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M48 36 Q53 32 58 36" stroke="#c2714a" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          )}
          {config.eyeState === 'thinking' && (
            <>
              <ellipse cx="37" cy="36" rx="5" ry="5" fill="white" />
              <ellipse cx="53" cy="36" rx="5" ry="5" fill="white" />
              <ellipse cx="38" cy="36" rx="3" ry="3.5" fill="#06b6d4" />
              <ellipse cx="54" cy="36" rx="3" ry="3.5" fill="#06b6d4" />
              {/* Thinking swirl */}
              <path d="M60 20 Q68 15 65 25" stroke="#06b6d4" strokeWidth="1.5" fill="none" />
              <circle cx="66" cy="25" r="2" fill="#06b6d4" />
            </>
          )}
          {config.eyeState === 'excited' && (
            <>
              <path d="M32 35 L37 30 L42 35" stroke="white" strokeWidth="2" fill="none" />
              <path d="M48 35 L53 30 L58 35" stroke="white" strokeWidth="2" fill="none" />
              <circle cx="37" cy="35" r="2" fill="#eab308" />
              <circle cx="53" cy="35" r="2" fill="#eab308" />
            </>
          )}

          {/* Mouth */}
          {(mood === 'pumped' || mood === 'celebrating') ? (
            <path d="M38 46 Q45 52 52 46" stroke="#c2714a" strokeWidth="2" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M40 46 Q45 49 50 46" stroke="#c2714a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          )}

          {/* Speed lines for pumped state */}
          {mood === 'pumped' && (
            <>
              <line x1="0" y1="30" x2="18" y2="35" stroke={config.color} strokeWidth="1" strokeOpacity="0.6" />
              <line x1="0" y1="50" x2="15" y2="50" stroke={config.color} strokeWidth="1.5" strokeOpacity="0.8" />
              <line x1="0" y1="70" x2="18" y2="65" stroke={config.color} strokeWidth="1" strokeOpacity="0.6" />
              <line x1="72" y1="30" x2="90" y2="25" stroke={config.color} strokeWidth="1" strokeOpacity="0.6" />
              <line x1="75" y1="50" x2="90" y2="50" stroke={config.color} strokeWidth="1.5" strokeOpacity="0.8" />
              <line x1="72" y1="70" x2="90" y2="75" stroke={config.color} strokeWidth="1" strokeOpacity="0.6" />
            </>
          )}

          {/* Stars for celebrating */}
          {mood === 'celebrating' && (
            <>
              <text x="5" y="25" fontSize="12" fill="#eab308" opacity="0.8">★</text>
              <text x="70" y="20" fontSize="10" fill="#eab308" opacity="0.7">★</text>
              <text x="75" y="60" fontSize="8" fill="#eab308" opacity="0.6">★</text>
            </>
          )}
        </svg>
      </motion.div>

      {/* Power Level */}
      <motion.div
        key={powerLevel}
        animate={{ scale: [1.2, 1], color: ['#ff6b35', '#94a3b8'] }}
        transition={{ duration: 0.5 }}
        style={{
          fontSize: '0.65rem',
          fontWeight: 800,
          color: '#94a3b8',
          letterSpacing: '0.1em',
          textAlign: 'center'
        }}
      >
        PWR: <span style={{ color: config.color }}>{powerLevel.toLocaleString()}</span>
      </motion.div>
    </div>
  );
}

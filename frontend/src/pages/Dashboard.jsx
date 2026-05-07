import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';

const QUOTE_LIST = [
  { text: "It's not about being the best. It's about being better than you were yesterday.", author: "— Rock Lee" },
  { text: "A dropout will beat a genius through hard work.", author: "— Rock Lee" },
  { text: "Push through the pain. Nothing is impossible.", author: "— Might Guy" },
  { text: "Hard work is worthless for those who don't believe in themselves.", author: "— Naruto" },
  { text: "A real man never stops trying, no matter how hard life is.", author: "— One Piece" },
  { text: "I'll become the world's greatest. No matter the cost.", author: "— Zoro" }
];

const STAT_CARDS = [
  { key: 'totalWorkouts', label: 'Total Workouts', icon: '🏋️', color: '#ff6b35', suffix: '' },
  { key: 'thisWeek', label: 'This Week', icon: '📅', color: '#a855f7', suffix: ' sessions' },
  { key: 'monthlyDays', label: 'Active Days', icon: '🔥', color: '#06b6d4', suffix: '' },
];

const QUICK_ACTIONS = [
  { label: 'Browse Exercises', icon: '💪', to: '/exercises', color: '#a855f7', desc: '12+ exercises, 60+ variations' },
  { label: 'Create Workout', icon: '⚡', to: '/workouts', color: '#ff6b35', desc: 'Build your routine' },
  { label: 'View Diet Plans', icon: '🥗', to: '/diet', color: '#22c55e', desc: '5 expert meal plans' },
  { label: 'Track Progress', icon: '📊', to: '/progress', color: '#eab308', desc: 'Log your gains' },
];

const MUSCLE_GROUPS = [
  { name: 'Chest', icon: '🫀', level: 75, color: '#ff6b35' },
  { name: 'Back', icon: '🦅', level: 82, color: '#a855f7' },
  { name: 'Legs', icon: '🦵', level: 68, color: '#06b6d4' },
  { name: 'Shoulders', icon: '💪', level: 71, color: '#22c55e' },
  { name: 'Arms', icon: '🔱', level: 79, color: '#eab308' },
  { name: 'Core', icon: '⚡', level: 65, color: '#ec4899' },
];

export default function Dashboard({ setCharacterMood }) {
  const [stats, setStats] = useState({ totalWorkouts: 0, thisWeek: 0, monthlyDays: 0 });
  const [quote] = useState(() => QUOTE_LIST[Math.floor(Math.random() * QUOTE_LIST.length)]);
  const [powerAnim, setPowerAnim] = useState(false);

  useEffect(() => {
    setCharacterMood('idle');
    axios.get('/api/progress/workout-stats').then(r => setStats(r.data.data)).catch(() => {});
  }, []);

  const handlePowerUp = () => {
    setPowerAnim(true);
    setCharacterMood('pumped');
    setTimeout(() => { setPowerAnim(false); setCharacterMood('idle'); }, 2000);
  };

  return (
    <div>
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'linear-gradient(135deg, rgba(255,107,53,0.12), rgba(168,85,247,0.12), rgba(6,182,212,0.08))',
          border: '1px solid rgba(255,107,53,0.2)',
          borderRadius: 20,
          padding: '2rem 2.5rem',
          marginBottom: '2rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Background speed lines */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4, ease: 'linear' }}
            style={{
              position: 'absolute',
              top: `${15 + i * 12}%`,
              left: 0,
              width: '30%', height: 1,
              background: `linear-gradient(90deg, transparent, rgba(255,107,53,0.3), transparent)`,
              pointerEvents: 'none'
            }}
          />
        ))}

        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="font-bangers" style={{ fontSize: '3rem', lineHeight: 1.1, marginBottom: '0.5rem' }}>
              <span className="gradient-text">WELCOME BACK,</span><br />
              <span style={{ color: '#ff6b35' }}>WARRIOR! ⚡</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: 500, marginBottom: '1.5rem' }}
          >
            {quote.text}
            <span style={{ display: 'block', color: '#ff6b35', fontWeight: 700, marginTop: 4, fontSize: '0.9rem' }}>
              {quote.author}
            </span>
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePowerUp}
            className="btn btn-orange"
            style={{
              fontSize: '1.1rem',
              padding: '0.8rem 2rem',
              animation: powerAnim ? 'pulse-glow 0.5s ease-in-out infinite' : 'none'
            }}
          >
            ⚡ POWER UP!
          </motion.button>
        </div>

        {/* Decorative circles */}
        <div style={{
          position: 'absolute', right: -60, top: -60,
          width: 200, height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,53,0.1), transparent)',
          border: '1px solid rgba(255,107,53,0.1)'
        }} />
        <div style={{
          position: 'absolute', right: 40, bottom: -80,
          width: 180, height: 180,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.08), transparent)',
          border: '1px solid rgba(168,85,247,0.08)'
        }} />
      </motion.div>

      {/* Stats Row */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        {STAT_CARDS.map((s, i) => (
          <motion.div
            key={s.key}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.2 }}
            style={{
              borderColor: `${s.color}22`,
              background: `linear-gradient(135deg, ${s.color}08, var(--bg-card))`
            }}
          >
            <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{s.icon}</div>
            <div className="font-bangers" style={{ fontSize: '2.5rem', color: s.color, lineHeight: 1 }}>
              {stats[s.key] || 0}
            </div>
            <div style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600, marginTop: 4 }}>
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h2 className="font-bangers" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#f1f5f9' }}>
            ⚡ QUICK ACTIONS
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {QUICK_ACTIONS.map((action, i) => (
              <Link key={i} to={action.to} style={{ textDecoration: 'none' }}>
                <motion.div
                  whileHover={{ x: 6, backgroundColor: `${action.color}11` }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '0.8rem 1rem',
                    borderRadius: 12,
                    border: `1px solid ${action.color}22`,
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{
                    width: 40, height: 40,
                    borderRadius: 10,
                    background: `${action.color}22`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.3rem', flexShrink: 0
                  }}>
                    {action.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: '#f1f5f9', fontSize: '0.95rem' }}>{action.label}</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{action.desc}</div>
                  </div>
                  <div style={{ marginLeft: 'auto', color: action.color, fontSize: '1.2rem' }}>→</div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Muscle Map */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h2 className="font-bangers" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#f1f5f9' }}>
            💪 MUSCLE POWER LEVELS
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {MUSCLE_GROUPS.map((mg, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f1f5f9' }}>
                    {mg.icon} {mg.name}
                  </span>
                  <span style={{ fontWeight: 800, color: mg.color, fontSize: '0.9rem' }}>
                    LVL {mg.level}
                  </span>
                </div>
                <div className="power-bar">
                  <motion.div
                    className="power-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${mg.level}%` }}
                    transition={{ duration: 1, delay: i * 0.1 + 0.5 }}
                    style={{ background: `linear-gradient(90deg, ${mg.color}88, ${mg.color})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Today's Focus */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card"
        style={{
          background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(6,182,212,0.05))',
          border: '1px solid rgba(168,85,247,0.2)'
        }}
      >
        <h2 className="font-bangers" style={{ fontSize: '1.5rem', marginBottom: '1.2rem' }}>
          🌟 TODAY'S MISSION
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {[
            { icon: '🏋️', task: 'Complete Workout', done: stats.thisWeek > 0, color: '#ff6b35' },
            { icon: '🥗', task: 'Log All Meals', done: false, color: '#22c55e' },
            { icon: '💧', task: 'Drink 3L Water', done: false, color: '#06b6d4' },
            { icon: '😴', task: 'Sleep 8 Hours', done: false, color: '#a855f7' },
            { icon: '📏', task: 'Log Body Stats', done: false, color: '#eab308' },
            { icon: '🧘', task: '10min Stretching', done: false, color: '#ec4899' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              style={{
                padding: '0.8rem',
                borderRadius: 12,
                border: `1px solid ${item.done ? item.color + '44' : 'rgba(255,255,255,0.06)'}`,
                background: item.done ? `${item.color}11` : 'rgba(255,255,255,0.02)',
                display: 'flex', alignItems: 'center', gap: '0.6rem',
                cursor: 'pointer'
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
              <div>
                <div style={{
                  fontWeight: 700, fontSize: '0.8rem',
                  color: item.done ? item.color : '#f1f5f9',
                  textDecoration: item.done ? 'line-through' : 'none'
                }}>
                  {item.task}
                </div>
                <div style={{ fontSize: '0.7rem', color: item.done ? item.color : '#64748b' }}>
                  {item.done ? '✓ Complete' : 'Pending'}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

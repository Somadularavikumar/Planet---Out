import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import axios from 'axios';

const CUSTOM_TOOLTIP = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(18,18,26,0.95)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 10, padding: '0.6rem 1rem'
    }}>
      <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: 4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color, fontWeight: 700, fontSize: '0.9rem' }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

function StatCard({ label, value, unit, icon, color, change }) {
  return (
    <motion.div
      className="card"
      whileHover={{ y: -3 }}
      style={{ borderColor: `${color}22` }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ color: '#64748b', fontSize: '0.8rem', fontWeight: 700, marginBottom: 4 }}>{label}</div>
          <div className="font-bangers" style={{ fontSize: '2rem', color, lineHeight: 1 }}>
            {value} <span style={{ fontSize: '1rem', color: '#64748b' }}>{unit}</span>
          </div>
          {change !== undefined && (
            <div style={{
              fontSize: '0.75rem', fontWeight: 700, marginTop: 4,
              color: change > 0 ? '#22c55e' : change < 0 ? '#ef4444' : '#64748b'
            }}>
              {change > 0 ? '▲' : change < 0 ? '▼' : '—'}
              {change !== 0 ? ` ${Math.abs(change)}${unit}` : ' No change'}
            </div>
          )}
        </div>
        <div style={{ fontSize: '2rem' }}>{icon}</div>
      </div>
    </motion.div>
  );
}

export default function Progress({ setCharacterMood }) {
  const [stats, setStats] = useState([]);
  const [workoutStats, setWorkoutStats] = useState({});
  const [profile, setProfile] = useState({});
  const [showLogModal, setShowLogModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [logForm, setLogForm] = useState({ weight: '', body_fat: '', chest: '', waist: '', hips: '', arms: '', thighs: '' });
  const [profileForm, setProfileForm] = useState({ name: '', age: '', weight: '', height: '', goal: 'build_muscle' });
  const [activeChart, setActiveChart] = useState('weight');

  useEffect(() => {
    setCharacterMood('analyzing');
    setTimeout(() => setCharacterMood('idle'), 2000);
    fetchAll();
  }, []);

  const fetchAll = () => {
    axios.get('/api/progress/stats').then(r => setStats(r.data.data)).catch(() => {});
    axios.get('/api/progress/workout-stats').then(r => setWorkoutStats(r.data.data)).catch(() => {});
    axios.get('/api/progress/profile').then(r => {
      setProfile(r.data.data);
      setProfileForm(r.data.data);
    }).catch(() => {});
  };

  const saveLog = async () => {
    await axios.post('/api/progress/stats', logForm).catch(() => {});
    setShowLogModal(false);
    fetchAll();
    setCharacterMood('celebrating');
    setTimeout(() => setCharacterMood('idle'), 3000);
  };

  const saveProfile = async () => {
    await axios.put('/api/progress/profile', profileForm).catch(() => {});
    setShowProfileModal(false);
    fetchAll();
  };

  const latestStat = stats[stats.length - 1] || {};
  const prevStat = stats[stats.length - 2] || {};

  const CHART_DATA = {
    weight: stats.map(s => ({ date: s.recorded_at?.slice(0, 10), weight: s.weight })).filter(d => d.weight),
    body_fat: stats.map(s => ({ date: s.recorded_at?.slice(0, 10), 'Body Fat %': s.body_fat })).filter(d => d['Body Fat %']),
    measurements: stats.map(s => ({
      date: s.recorded_at?.slice(0, 10),
      Waist: s.waist, Arms: s.arms, Chest: s.chest
    })).filter(d => d.Chest || d.Waist || d.Arms),
  };

  const ACHIEVEMENTS = [
    { icon: '🏆', name: 'First Workout', desc: 'Complete your first session', done: workoutStats.totalWorkouts > 0 },
    { icon: '🔥', name: '5 Workouts', desc: 'Complete 5 total workouts', done: workoutStats.totalWorkouts >= 5 },
    { icon: '⚡', name: 'Weekly Warrior', desc: '3 workouts in one week', done: workoutStats.thisWeek >= 3 },
    { icon: '💪', name: 'Consistent', desc: '10 active days in a month', done: workoutStats.monthlyDays >= 10 },
    { icon: '🌟', name: 'Dedicated', desc: '20 total workouts', done: workoutStats.totalWorkouts >= 20 },
    { icon: '🏅', name: 'Elite', desc: '50 total workouts', done: workoutStats.totalWorkouts >= 50 },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="font-bangers" style={{ fontSize: '2.5rem', marginBottom: 4 }}>
            📊 <span className="gradient-text">POWER LEVEL TRACKER</span>
          </h1>
          <p style={{ color: '#94a3b8' }}>Track your body stats, workouts, and unlock achievements</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <motion.button
            className="btn btn-orange"
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowLogModal(true)}
          >
            + LOG STATS
          </motion.button>
          <motion.button
            className="btn btn-ghost"
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowProfileModal(true)}
          >
            ✏️ Profile
          </motion.button>
        </div>
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
        style={{
          marginBottom: '2rem',
          background: 'linear-gradient(135deg, rgba(255,107,53,0.08), rgba(168,85,247,0.05))',
          border: '1px solid rgba(255,107,53,0.2)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{
            width: 70, height: 70, borderRadius: '50%',
            background: 'linear-gradient(135deg, #ff6b35, #a855f7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2rem', flexShrink: 0
          }}>⚡</div>
          <div style={{ flex: 1 }}>
            <div className="font-bangers" style={{ fontSize: '1.5rem', color: '#f1f5f9' }}>
              {profile.name || 'Warrior'}
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: 4, flexWrap: 'wrap' }}>
              {[
                { label: 'Age', value: profile.age, unit: 'yrs' },
                { label: 'Weight', value: latestStat.weight || profile.weight, unit: 'kg' },
                { label: 'Height', value: profile.height, unit: 'cm' },
                { label: 'Goal', value: (profile.goal || '').replace(/_/g, ' ').toUpperCase(), unit: '' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{s.label}</div>
                  <div style={{ fontWeight: 800, color: '#f1f5f9', fontSize: '0.95rem' }}>
                    {s.value || '—'} {s.unit}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Workout Stats inline */}
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {[
              { v: workoutStats.totalWorkouts || 0, l: 'Total', c: '#ff6b35' },
              { v: workoutStats.thisWeek || 0, l: 'This Week', c: '#a855f7' },
              { v: workoutStats.monthlyDays || 0, l: '30D Active', c: '#22c55e' },
            ].map(s => (
              <div key={s.l} style={{ textAlign: 'center' }}>
                <div className="font-bangers" style={{ fontSize: '1.8rem', color: s.c }}>{s.v}</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Latest Stats Row */}
      {stats.length > 0 && (
        <div className="grid-4" style={{ marginBottom: '2rem' }}>
          <StatCard label="WEIGHT" value={latestStat.weight || '—'} unit="kg" icon="⚖️" color="#ff6b35"
            change={latestStat.weight && prevStat.weight ? +(latestStat.weight - prevStat.weight).toFixed(1) : undefined} />
          <StatCard label="BODY FAT" value={latestStat.body_fat || '—'} unit="%" icon="🔥" color="#a855f7"
            change={latestStat.body_fat && prevStat.body_fat ? +(latestStat.body_fat - prevStat.body_fat).toFixed(1) : undefined} />
          <StatCard label="WAIST" value={latestStat.waist || '—'} unit="cm" icon="📏" color="#06b6d4"
            change={latestStat.waist && prevStat.waist ? +(latestStat.waist - prevStat.waist).toFixed(1) : undefined} />
          <StatCard label="ARMS" value={latestStat.arms || '—'} unit="cm" icon="💪" color="#22c55e"
            change={latestStat.arms && prevStat.arms ? +(latestStat.arms - prevStat.arms).toFixed(1) : undefined} />
        </div>
      )}

      {/* Charts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
        style={{ marginBottom: '2rem' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 className="font-bangers" style={{ fontSize: '1.5rem' }}>📈 PROGRESS CHARTS</h2>
          <div style={{ display: 'flex', gap: 6 }}>
            {['weight', 'body_fat', 'measurements'].map(k => (
              <button
                key={k}
                onClick={() => setActiveChart(k)}
                style={{
                  background: activeChart === k ? 'rgba(255,107,53,0.2)' : 'transparent',
                  border: `1px solid ${activeChart === k ? '#ff6b35' : 'rgba(255,255,255,0.06)'}`,
                  color: activeChart === k ? '#ff6b35' : '#64748b',
                  padding: '0.35rem 0.8rem',
                  borderRadius: 8,
                  fontWeight: 700, fontSize: '0.8rem',
                  cursor: 'pointer',
                  textTransform: 'capitalize'
                }}
              >{k.replace('_', ' ')}</button>
            ))}
          </div>
        </div>

        {stats.length < 2 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>📊</div>
            <div className="font-bangers" style={{ fontSize: '1.3rem', marginBottom: 8 }}>LOG YOUR FIRST STATS!</div>
            <p style={{ fontSize: '0.85rem' }}>Click "LOG STATS" to start tracking your transformation</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            {activeChart === 'weight' ? (
              <AreaChart data={CHART_DATA.weight}>
                <defs>
                  <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ff6b35" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="date" stroke="#475569" fontSize={11} />
                <YAxis stroke="#475569" fontSize={11} />
                <Tooltip content={<CUSTOM_TOOLTIP />} />
                <Area type="monotone" dataKey="weight" stroke="#ff6b35" fill="url(#weightGrad)" strokeWidth={2} dot={{ fill: '#ff6b35', r: 4 }} />
              </AreaChart>
            ) : activeChart === 'body_fat' ? (
              <AreaChart data={CHART_DATA.body_fat}>
                <defs>
                  <linearGradient id="fatGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="date" stroke="#475569" fontSize={11} />
                <YAxis stroke="#475569" fontSize={11} />
                <Tooltip content={<CUSTOM_TOOLTIP />} />
                <Area type="monotone" dataKey="Body Fat %" stroke="#a855f7" fill="url(#fatGrad)" strokeWidth={2} dot={{ fill: '#a855f7', r: 4 }} />
              </AreaChart>
            ) : (
              <LineChart data={CHART_DATA.measurements}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="date" stroke="#475569" fontSize={11} />
                <YAxis stroke="#475569" fontSize={11} />
                <Tooltip content={<CUSTOM_TOOLTIP />} />
                <Line type="monotone" dataKey="Waist" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4', r: 3 }} />
                <Line type="monotone" dataKey="Arms" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 3 }} />
                <Line type="monotone" dataKey="Chest" stroke="#eab308" strokeWidth={2} dot={{ fill: '#eab308', r: 3 }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        )}
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <h2 className="font-bangers" style={{ fontSize: '1.5rem', marginBottom: '1.2rem' }}>
          🏅 ACHIEVEMENTS
        </h2>
        <div className="grid-3">
          {ACHIEVEMENTS.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.04 }}
              style={{
                padding: '1rem',
                borderRadius: 12,
                border: `1px solid ${ach.done ? 'rgba(234,179,8,0.3)' : 'rgba(255,255,255,0.05)'}`,
                background: ach.done ? 'rgba(234,179,8,0.06)' : 'rgba(255,255,255,0.02)',
                textAlign: 'center',
                filter: ach.done ? 'none' : 'grayscale(0.8)',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: 4, opacity: ach.done ? 1 : 0.4 }}>{ach.icon}</div>
              <div style={{ fontWeight: 800, color: ach.done ? '#eab308' : '#94a3b8', fontSize: '0.85rem' }}>
                {ach.name}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>{ach.desc}</div>
              {ach.done && (
                <div style={{
                  marginTop: 6,
                  fontSize: '0.7rem', fontWeight: 800,
                  color: '#eab308',
                  background: 'rgba(234,179,8,0.1)',
                  borderRadius: 4, padding: '2px 6px', display: 'inline-block'
                }}>✓ UNLOCKED</div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Log Stats Modal */}
      <AnimatePresence>
        {showLogModal && (
          <div className="modal-overlay" onClick={() => setShowLogModal(false)}>
            <motion.div
              className="modal"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <h2 className="font-bangers" style={{ fontSize: '1.8rem', color: '#ff6b35', marginBottom: '1.5rem' }}>
                📏 LOG TODAY'S STATS
              </h2>
              <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                {[
                  { key: 'weight', label: 'Weight (kg)', placeholder: '75.5' },
                  { key: 'body_fat', label: 'Body Fat (%)', placeholder: '18.0' },
                  { key: 'chest', label: 'Chest (cm)', placeholder: '100' },
                  { key: 'waist', label: 'Waist (cm)', placeholder: '82' },
                  { key: 'hips', label: 'Hips (cm)', placeholder: '95' },
                  { key: 'arms', label: 'Arms (cm)', placeholder: '38' },
                  { key: 'thighs', label: 'Thighs (cm)', placeholder: '55' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {f.label}
                    </label>
                    <input
                      type="number" step="0.1"
                      placeholder={f.placeholder}
                      value={logForm[f.key]}
                      onChange={e => setLogForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <motion.button
                  className="btn btn-orange"
                  style={{ flex: 1, justifyContent: 'center' }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={saveLog}
                >
                  ⚡ SAVE STATS
                </motion.button>
                <button className="btn btn-ghost" onClick={() => setShowLogModal(false)}>Cancel</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfileModal && (
          <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
            <motion.div
              className="modal"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <h2 className="font-bangers" style={{ fontSize: '1.8rem', color: '#a855f7', marginBottom: '1.5rem' }}>
                ⚡ WARRIOR PROFILE
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                {[
                  { key: 'name', label: 'Name', placeholder: 'Your Warrior Name', type: 'text' },
                  { key: 'age', label: 'Age', placeholder: '22', type: 'number' },
                  { key: 'weight', label: 'Starting Weight (kg)', placeholder: '75', type: 'number' },
                  { key: 'height', label: 'Height (cm)', placeholder: '178', type: 'number' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {f.label}
                    </label>
                    <input
                      type={f.type} placeholder={f.placeholder}
                      value={profileForm[f.key] || ''}
                      onChange={e => setProfileForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    />
                  </div>
                ))}
                <div>
                  <label style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700, display: 'block', marginBottom: 4 }}>
                    PRIMARY GOAL
                  </label>
                  <select
                    value={profileForm.goal || 'build_muscle'}
                    onChange={e => setProfileForm(prev => ({ ...prev, goal: e.target.value }))}
                  >
                    <option value="build_muscle">🏋️ Build Muscle</option>
                    <option value="lose_fat">🔥 Lose Fat</option>
                    <option value="maintain">⚖️ Maintain</option>
                    <option value="athletic_performance">⚡ Athletic Performance</option>
                    <option value="general_fitness">💪 General Fitness</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <motion.button
                  className="btn btn-purple"
                  style={{ flex: 1, justifyContent: 'center' }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={saveProfile}
                >
                  💾 SAVE PROFILE
                </motion.button>
                <button className="btn btn-ghost" onClick={() => setShowProfileModal(false)}>Cancel</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

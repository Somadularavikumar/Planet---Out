import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const CATEGORY_ICONS = {
  Chest: '🫀', Back: '🦅', Legs: '🦵', Shoulders: '💪',
  Arms: '🔱', Core: '⚡', Cardio: '🏃'
};

const DIFFICULTY_COLORS = {
  Beginner: '#22c55e', Intermediate: '#eab308', Advanced: '#ef4444'
};

const CATEGORY_COLORS = {
  Chest: '#ff6b35', Back: '#a855f7', Legs: '#06b6d4',
  Shoulders: '#22c55e', Arms: '#eab308', Core: '#ec4899', Cardio: '#f97316'
};

function ExerciseModal({ exercise, onClose }) {
  const [activeVar, setActiveVar] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const currentVideo = activeVar
    ? exercise.variations.find(v => v.name === activeVar)?.videoId
    : exercise.videoId;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="modal"
        style={{ maxWidth: 720, padding: 0, overflow: 'hidden' }}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Video Header */}
        <div style={{ position: 'relative', background: '#000', borderRadius: '20px 20px 0 0', overflow: 'hidden' }}>
          <iframe
            width="100%" height="280"
            src={`https://www.youtube.com/embed/${currentVideo}?rel=0&modestbranding=1`}
            title={exercise.name}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ display: 'block' }}
          />
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 12, right: 12,
              background: 'rgba(0,0,0,0.7)',
              border: 'none', borderRadius: '50%',
              width: 36, height: 36,
              color: 'white', fontSize: '1.2rem',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >✕</button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          {/* Title Row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div>
              <h2 className="font-bangers" style={{ fontSize: '1.8rem', color: '#f1f5f9', marginBottom: 4 }}>
                {CATEGORY_ICONS[exercise.category]} {exercise.name}
              </h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="tag" style={{
                  background: `${DIFFICULTY_COLORS[exercise.difficulty]}22`,
                  color: DIFFICULTY_COLORS[exercise.difficulty],
                  border: `1px solid ${DIFFICULTY_COLORS[exercise.difficulty]}44`
                }}>{exercise.difficulty}</span>
                <span className="tag" style={{ background: 'rgba(255,255,255,0.06)', color: '#94a3b8' }}>
                  {exercise.equipment}
                </span>
                {exercise.muscles.map(m => (
                  <span key={m} className="tag" style={{ background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}>{m}</span>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div className="font-bangers" style={{ fontSize: '1.2rem', color: '#ff6b35' }}>
                {exercise.defaultSets} × {exercise.defaultReps}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>sets × reps</div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 8 }}>
            {['overview', 'instructions', 'variations'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  background: activeTab === tab ? 'rgba(255,107,53,0.15)' : 'transparent',
                  border: 'none',
                  color: activeTab === tab ? '#ff6b35' : '#94a3b8',
                  padding: '0.4rem 1rem',
                  borderRadius: 8,
                  fontWeight: 700, fontSize: '0.85rem',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'all 0.15s'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p style={{ color: '#94a3b8', lineHeight: 1.7, marginBottom: '1rem' }}>{exercise.description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem' }}>
                  {[
                    { label: 'Sets', value: exercise.defaultSets, icon: '📋' },
                    { label: 'Reps', value: exercise.defaultReps, icon: '🔁' },
                    { label: 'Rest', value: `${exercise.restSeconds}s`, icon: '⏱️' }
                  ].map(s => (
                    <div key={s.label} style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: 10, padding: '0.7rem', textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '1.2rem' }}>{s.icon}</div>
                      <div className="font-bangers" style={{ fontSize: '1.5rem', color: '#ff6b35' }}>{s.value}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'instructions' && (
              <motion.div key="instructions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {exercise.instructions.map((step, i) => (
                    <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{
                        flexShrink: 0, width: 28, height: 28,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #ff6b35, #a855f7)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.8rem', fontWeight: 800, color: 'white'
                      }}>{i + 1}</div>
                      <p style={{ color: '#f1f5f9', lineHeight: 1.6, paddingTop: 3 }}>{step}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'variations' && (
              <motion.div key="variations" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {exercise.variations.map((v, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setActiveVar(activeVar === v.name ? null : v.name)}
                      style={{
                        padding: '0.8rem 1rem',
                        borderRadius: 12,
                        border: `1px solid ${activeVar === v.name ? '#ff6b35' : 'rgba(255,255,255,0.06)'}`,
                        background: activeVar === v.name ? 'rgba(255,107,53,0.08)' : 'rgba(255,255,255,0.02)',
                        cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 800, color: '#f1f5f9', fontSize: '0.9rem' }}>{v.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                          {v.sets}×{v.reps} • 🎯 {v.target}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', color: '#ff6b35' }}>▶ Watch</span>
                        <div style={{
                          width: 8, height: 8, borderRadius: '50%',
                          background: activeVar === v.name ? '#ff6b35' : '#333'
                        }} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export default function Exercises({ setCharacterMood }) {
  const [exercises, setExercises] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCharacterMood('idle');
    Promise.all([
      axios.get('/api/exercises'),
      axios.get('/api/exercises/categories')
    ]).then(([exRes, catRes]) => {
      setExercises(exRes.data.data);
      setFiltered(exRes.data.data);
      setCategories([{ name: 'All', count: exRes.data.count }, ...catRes.data.data]);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = [...exercises];
    if (activeCategory !== 'All') result = result.filter(e => e.category === activeCategory);
    if (selectedDifficulty !== 'All') result = result.filter(e => e.difficulty === selectedDifficulty);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(e =>
        e.name.toLowerCase().includes(q) ||
        e.muscles.some(m => m.toLowerCase().includes(q))
      );
    }
    setFiltered(result);
  }, [activeCategory, selectedDifficulty, search, exercises]);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="font-bangers" style={{ fontSize: '2.5rem', marginBottom: 4 }}>
          🏋️ <span className="gradient-text">EXERCISE ARSENAL</span>
        </h1>
        <p style={{ color: '#94a3b8' }}>
          {exercises.length} exercises · {exercises.reduce((s, e) => s + (e.variations?.length || 0), 0)}+ variations · All with video guides
        </p>
      </div>

      {/* Search + Filter */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          placeholder="🔍 Search exercises, muscles..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 200 }}
        />
        <select
          value={selectedDifficulty}
          onChange={e => setSelectedDifficulty(e.target.value)}
          style={{ width: 160 }}
        >
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      {/* Category Filters */}
      <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {categories.map(cat => {
          const isActive = activeCategory === cat.name;
          const color = cat.name === 'All' ? '#ff6b35' : (CATEGORY_COLORS[cat.name] || '#94a3b8');
          return (
            <motion.button
              key={cat.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveCategory(cat.name)}
              style={{
                background: isActive ? `${color}22` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${isActive ? color + '44' : 'rgba(255,255,255,0.08)'}`,
                color: isActive ? color : '#94a3b8',
                padding: '0.4rem 1rem',
                borderRadius: 20,
                fontWeight: 700, fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.15s',
                display: 'flex', alignItems: 'center', gap: 6
              }}
            >
              {CATEGORY_ICONS[cat.name] || '🏅'} {cat.name}
              <span style={{
                background: isActive ? color : 'rgba(255,255,255,0.1)',
                color: isActive ? 'white' : '#64748b',
                borderRadius: 10,
                padding: '0 6px', fontSize: '0.7rem', fontWeight: 800
              }}>{cat.count}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Exercise Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            style={{ fontSize: '3rem', display: 'inline-block', marginBottom: 16 }}
          >⚡</motion.div>
          <div className="font-bangers" style={{ fontSize: '1.5rem' }}>LOADING POWER...</div>
        </div>
      ) : (
        <motion.div
          layout
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.2rem' }}
        >
          <AnimatePresence>
            {filtered.map((ex, i) => {
              const color = CATEGORY_COLORS[ex.category] || '#94a3b8';
              return (
                <motion.div
                  key={ex.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  className="card"
                  style={{
                    cursor: 'pointer',
                    border: `1px solid ${color}22`,
                    transition: 'all 0.2s'
                  }}
                  whileHover={{
                    borderColor: `${color}66`,
                    boxShadow: `0 8px 30px ${color}22`,
                    y: -3
                  }}
                  onClick={() => {
                    setSelectedExercise(ex);
                    setCharacterMood('pumped');
                    setTimeout(() => setCharacterMood('idle'), 2000);
                  }}
                >
                  {/* Video Thumbnail */}
                  <div style={{
                    position: 'relative', borderRadius: 10, overflow: 'hidden',
                    marginBottom: '1rem', background: '#000',
                    aspectRatio: '16/9'
                  }}>
                    <img
                      src={`https://img.youtube.com/vi/${ex.videoId}/mqdefault.jpg`}
                      alt={ex.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <div style={{
                        width: 44, height: 44,
                        background: 'rgba(255,255,255,0.9)',
                        borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.2rem', paddingLeft: 3
                      }}>▶</div>
                    </div>
                    {/* Category badge */}
                    <div style={{
                      position: 'absolute', top: 8, left: 8,
                      background: `${color}dd`,
                      color: 'white',
                      padding: '2px 8px', borderRadius: 6,
                      fontSize: '0.7rem', fontWeight: 800
                    }}>
                      {CATEGORY_ICONS[ex.category]} {ex.category}
                    </div>
                  </div>

                  {/* Exercise Info */}
                  <h3 style={{ fontWeight: 800, fontSize: '1rem', color: '#f1f5f9', marginBottom: 6 }}>
                    {ex.name}
                  </h3>

                  <div style={{ display: 'flex', gap: 6, marginBottom: 8, flexWrap: 'wrap' }}>
                    <span className="tag" style={{
                      background: `${DIFFICULTY_COLORS[ex.difficulty]}15`,
                      color: DIFFICULTY_COLORS[ex.difficulty],
                      border: `1px solid ${DIFFICULTY_COLORS[ex.difficulty]}33`
                    }}>{ex.difficulty}</span>
                    <span className="tag" style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8' }}>
                      {ex.equipment}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ color, fontWeight: 800, fontSize: '0.85rem' }}>
                      {ex.defaultSets}×{ex.defaultReps}
                    </span>
                    <span style={{ color: '#475569', fontSize: '0.75rem' }}>•</span>
                    <span style={{ color: '#64748b', fontSize: '0.75rem' }}>
                      {ex.variations.length} variations
                    </span>
                    <span style={{ color: '#475569', fontSize: '0.75rem' }}>•</span>
                    <span style={{ color: '#64748b', fontSize: '0.75rem' }}>
                      Rest {ex.restSeconds}s
                    </span>
                  </div>

                  <div style={{ marginTop: 8, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {ex.muscles.slice(0, 2).map(m => (
                      <span key={m} style={{
                        fontSize: '0.7rem', color: '#94a3b8',
                        background: 'rgba(255,255,255,0.04)',
                        padding: '2px 6px', borderRadius: 4
                      }}>{m}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Exercise Modal */}
      <AnimatePresence>
        {selectedExercise && (
          <ExerciseModal
            exercise={selectedExercise}
            onClose={() => setSelectedExercise(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const PRESET_WORKOUTS = [
  {
    name: 'Push Day (Chest/Shoulders/Triceps)',
    icon: '🔥',
    exercises: [
      { id: 'ex001', name: 'Barbell Bench Press', sets: 4, reps: 8, weight: 60, restSeconds: 90 },
      { id: 'ex005', name: 'Overhead Press', sets: 4, reps: 8, weight: 40, restSeconds: 90 },
      { id: 'ex008', name: 'Tricep Dips', sets: 3, reps: 12, weight: 0, restSeconds: 60 },
    ]
  },
  {
    name: 'Pull Day (Back/Biceps)',
    icon: '💪',
    exercises: [
      { id: 'ex002', name: 'Pull-Up', sets: 4, reps: 8, weight: 0, restSeconds: 90 },
      { id: 'ex006', name: 'Barbell Row', sets: 4, reps: 8, weight: 50, restSeconds: 90 },
      { id: 'ex007', name: 'Barbell Curl', sets: 3, reps: 10, weight: 30, restSeconds: 60 },
    ]
  },
  {
    name: 'Leg Day (Quads/Hams/Glutes)',
    icon: '🦵',
    exercises: [
      { id: 'ex003', name: 'Barbell Back Squat', sets: 4, reps: 6, weight: 80, restSeconds: 120 },
      { id: 'ex004', name: 'Conventional Deadlift', sets: 3, reps: 5, weight: 100, restSeconds: 180 },
      { id: 'ex011', name: 'Hip Thrust', sets: 4, reps: 12, weight: 60, restSeconds: 75 },
    ]
  },
  {
    name: 'Full Body Power',
    icon: '⚡',
    exercises: [
      { id: 'ex003', name: 'Barbell Back Squat', sets: 3, reps: 5, weight: 90, restSeconds: 120 },
      { id: 'ex001', name: 'Barbell Bench Press', sets: 3, reps: 5, weight: 70, restSeconds: 120 },
      { id: 'ex004', name: 'Conventional Deadlift', sets: 3, reps: 3, weight: 110, restSeconds: 180 },
    ]
  },
];

function WorkoutTimer({ restSeconds, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(restSeconds);
  const interval = useRef(null);

  useEffect(() => {
    interval.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(interval.current); onComplete(); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval.current);
  }, []);

  const pct = ((restSeconds - timeLeft) / restSeconds) * 100;

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      style={{
        position: 'fixed', bottom: 130, right: 20,
        background: 'rgba(18,18,26,0.95)',
        border: '2px solid #ff6b35',
        borderRadius: 16,
        padding: '1rem',
        zIndex: 45, textAlign: 'center', minWidth: 130,
        boxShadow: '0 0 20px rgba(255,107,53,0.4)'
      }}
    >
      <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, marginBottom: 4 }}>REST TIME</div>
      <div className="font-bangers" style={{ fontSize: '2.5rem', color: timeLeft <= 10 ? '#ef4444' : '#ff6b35', lineHeight: 1 }}>
        {timeLeft}s
      </div>
      <div style={{ marginTop: 6 }}>
        <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.1)' }}>
          <motion.div
            style={{ height: '100%', borderRadius: 2, background: '#ff6b35' }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function ActiveWorkoutModal({ workout, onClose, setCharacterMood }) {
  const [currentExIdx, setCurrentExIdx] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [logs, setLogs] = useState({});
  const [showTimer, setShowTimer] = useState(false);
  const [completed, setCompleted] = useState(false);

  const ex = workout.exercises[currentExIdx];

  const handleSetDone = (weight, reps) => {
    const key = `${ex.id}_${currentSet}`;
    setLogs(prev => ({ ...prev, [key]: { weight, reps } }));
    setCharacterMood('pumped');
    setShowTimer(true);
    setTimeout(() => setCharacterMood('idle'), 1000);

    if (currentSet < ex.sets) {
      setCurrentSet(prev => prev + 1);
    } else if (currentExIdx < workout.exercises.length - 1) {
      setCurrentExIdx(prev => prev + 1);
      setCurrentSet(1);
    } else {
      setCompleted(true);
      setCharacterMood('celebrating');
    }
  };

  const handleFinish = async () => {
    await axios.put(`/api/workouts/${workout.id}/complete`, {
      logs: workout.exercises.map(e => ({
        exercise_id: e.id, exercise_name: e.name,
        sets_completed: e.sets,
        reps_completed: Array(e.sets).fill(e.reps),
        weights: Array(e.sets).fill(e.weight)
      }))
    }).catch(() => {});
    onClose();
  };

  if (completed) {
    return (
      <div className="modal-overlay" onClick={handleFinish}>
        <motion.div
          className="modal"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={e => e.stopPropagation()}
          style={{ textAlign: 'center' }}
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 1, y: 0, x: Math.random() * 400 - 200 }}
              animate={{ opacity: 0, y: -300, rotate: Math.random() * 720 }}
              transition={{ duration: 2, delay: i * 0.1 }}
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                fontSize: '1.5rem',
                pointerEvents: 'none'
              }}
            >
              {['🌟', '⚡', '🏆', '💪', '🔥'][i % 5]}
            </motion.div>
          ))}
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏆</div>
          <h2 className="font-bangers" style={{ fontSize: '2.5rem', color: '#eab308', marginBottom: '0.5rem' }}>
            WORKOUT COMPLETE!
          </h2>
          <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
            You crushed {workout.exercises.length} exercises!<br />
            Power level increased! 🔝
          </p>
          <button className="btn btn-orange" style={{ fontSize: '1.1rem' }} onClick={handleFinish}>
            ⚡ CLAIM YOUR GAINS!
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <motion.div
        className="modal"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ maxWidth: 560 }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 className="font-bangers" style={{ fontSize: '1.5rem', color: '#ff6b35' }}>
              ⚡ {workout.name}
            </h2>
            <div style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
              Exercise {currentExIdx + 1}/{workout.exercises.length} · Set {currentSet}/{ex.sets}
            </div>
          </div>
          <button className="btn btn-ghost" style={{ padding: '0.4rem 0.8rem' }} onClick={onClose}>Exit</button>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="power-bar" style={{ height: 10 }}>
            <motion.div
              className="power-bar-fill"
              animate={{
                width: `${((currentExIdx * 3 + currentSet - 1) / (workout.exercises.length * 3)) * 100}%`
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Current Exercise */}
        <div style={{
          background: 'rgba(255,107,53,0.08)',
          border: '1px solid rgba(255,107,53,0.2)',
          borderRadius: 16,
          padding: '1.5rem',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          <h3 className="font-bangers" style={{ fontSize: '2rem', color: '#f1f5f9', marginBottom: 4 }}>
            {ex.name}
          </h3>
          <div className="font-bangers" style={{ fontSize: '3rem', color: '#ff6b35', lineHeight: 1 }}>
            SET {currentSet}/{ex.sets}
          </div>
          <div style={{ color: '#94a3b8', fontSize: '1rem', marginTop: 4 }}>
            Target: {ex.reps} reps @ {ex.weight > 0 ? `${ex.weight}kg` : 'bodyweight'}
          </div>
        </div>

        {/* Set Inputs */}
        <SetLogger
          target={{ reps: ex.reps, weight: ex.weight }}
          onComplete={handleSetDone}
        />

        {/* Exercise Queue */}
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 700, marginBottom: 8 }}>UP NEXT</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {workout.exercises.slice(currentExIdx + 1, currentExIdx + 3).map((e, i) => (
              <div key={i} style={{
                padding: '0.5rem 0.8rem',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 8,
                color: '#64748b',
                fontSize: '0.85rem',
                display: 'flex', justifyContent: 'space-between'
              }}>
                <span>{e.name}</span>
                <span>{e.sets}×{e.reps}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {showTimer && (
        <WorkoutTimer
          restSeconds={ex.restSeconds || 60}
          onComplete={() => setShowTimer(false)}
        />
      )}
    </div>
  );
}

function SetLogger({ target, onComplete }) {
  const [reps, setReps] = useState(target.reps);
  const [weight, setWeight] = useState(target.weight);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <label style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700, display: 'block', marginBottom: 6 }}>
            REPS COMPLETED
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => setReps(Math.max(0, reps - 1))}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#f1f5f9', fontSize: '1.2rem',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >−</button>
            <input
              type="number" value={reps}
              onChange={e => setReps(+e.target.value)}
              style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 800, flex: 1 }}
            />
            <button
              onClick={() => setReps(reps + 1)}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(255,107,53,0.2)',
                border: '1px solid rgba(255,107,53,0.3)',
                color: '#ff6b35', fontSize: '1.2rem',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >+</button>
          </div>
        </div>
        <div>
          <label style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700, display: 'block', marginBottom: 6 }}>
            WEIGHT (kg)
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => setWeight(Math.max(0, weight - 2.5))}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#f1f5f9', fontSize: '1.2rem',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >−</button>
            <input
              type="number" value={weight} step="2.5"
              onChange={e => setWeight(+e.target.value)}
              style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 800, flex: 1 }}
            />
            <button
              onClick={() => setWeight(weight + 2.5)}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(168,85,247,0.2)',
                border: '1px solid rgba(168,85,247,0.3)',
                color: '#a855f7', fontSize: '1.2rem',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >+</button>
          </div>
        </div>
      </div>
      <motion.button
        className="btn btn-orange"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onComplete(weight, reps)}
        style={{ width: '100%', justifyContent: 'center', fontSize: '1.1rem', padding: '0.9rem' }}
      >
        ✓ SET COMPLETE — REST NOW!
      </motion.button>
    </div>
  );
}

export default function Workouts({ setCharacterMood }) {
  const [workouts, setWorkouts] = useState([]);
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newWorkoutName, setNewWorkoutName] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(null);

  useEffect(() => {
    setCharacterMood('idle');
    fetchWorkouts();
  }, []);

  const fetchWorkouts = () => {
    axios.get('/api/workouts').then(r => setWorkouts(r.data.data)).catch(() => {});
  };

  const createWorkout = async (preset) => {
    const name = newWorkoutName || preset?.name || 'Custom Workout';
    const exercises = preset?.exercises || [];
    const { data } = await axios.post('/api/workouts', {
      name, exercises, scheduled_date: new Date().toISOString().split('T')[0]
    });
    fetchWorkouts();
    setShowCreate(false);
    setNewWorkoutName('');
    return data.data;
  };

  const startWorkout = async (workout) => {
    setActiveWorkout(workout);
    setCharacterMood('pumped');
  };

  const deleteWorkout = async (id) => {
    await axios.delete(`/api/workouts/${id}`);
    fetchWorkouts();
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 className="font-bangers" style={{ fontSize: '2.5rem', marginBottom: 4 }}>
            🔥 <span className="gradient-text">WORKOUT BUILDER</span>
          </h1>
          <p style={{ color: '#94a3b8' }}>Build routines, track sets/reps, smash PRs</p>
        </div>
        <motion.button
          className="btn btn-orange"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowCreate(true)}
        >
          ⚡ NEW WORKOUT
        </motion.button>
      </div>

      {/* Preset Workouts */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 className="font-bangers" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#94a3b8' }}>
          📋 PRESET ROUTINES
        </h2>
        <div className="grid-2">
          {PRESET_WORKOUTS.map((preset, i) => (
            <motion.div
              key={i}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ cursor: 'pointer' }}
              whileHover={{ borderColor: 'rgba(255,107,53,0.3)', boxShadow: '0 8px 30px rgba(255,107,53,0.1)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '2rem' }}>{preset.icon}</span>
                <div>
                  <div style={{ fontWeight: 800, color: '#f1f5f9' }}>{preset.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{preset.exercises.length} exercises</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: '1rem' }}>
                {preset.exercises.map((ex, j) => (
                  <div key={j} style={{
                    display: 'flex', justifyContent: 'space-between',
                    fontSize: '0.82rem', color: '#64748b',
                    padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.04)'
                  }}>
                    <span>{ex.name}</span>
                    <span style={{ color: '#94a3b8', fontWeight: 700 }}>{ex.sets}×{ex.reps}</span>
                  </div>
                ))}
              </div>
              <motion.button
                className="btn btn-purple"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={async () => {
                  const w = await createWorkout(preset);
                  if (w) startWorkout({ ...w, exercises: preset.exercises });
                }}
              >
                ▶ START NOW
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Saved Workouts */}
      {workouts.length > 0 && (
        <div>
          <h2 className="font-bangers" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#94a3b8' }}>
            📁 MY WORKOUTS
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {workouts.map(w => (
              <motion.div
                key={w.id}
                className="card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  border: w.completed ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(255,255,255,0.06)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 10,
                    background: w.completed ? 'rgba(34,197,94,0.1)' : 'rgba(255,107,53,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem'
                  }}>
                    {w.completed ? '✅' : '🏋️'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: '#f1f5f9' }}>{w.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      {w.exercises.length} exercises ·
                      {w.completed ? ' Completed' : ' Pending'} ·
                      {w.scheduled_date && ` ${w.scheduled_date}`}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {!w.completed && (
                    <motion.button
                      className="btn btn-orange"
                      whileHover={{ scale: 1.05 }}
                      style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                      onClick={() => startWorkout(w)}
                    >
                      ▶ Start
                    </motion.button>
                  )}
                  <button
                    className="btn btn-ghost"
                    style={{ padding: '0.5rem 0.8rem', fontSize: '0.85rem' }}
                    onClick={() => deleteWorkout(w.id)}
                  >
                    🗑
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Create Workout Modal */}
      <AnimatePresence>
        {showCreate && (
          <div className="modal-overlay" onClick={() => setShowCreate(false)}>
            <motion.div
              className="modal"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <h2 className="font-bangers" style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#ff6b35' }}>
                ⚡ CREATE WORKOUT
              </h2>
              <input
                placeholder="Workout name (e.g. Monday Push Day)"
                value={newWorkoutName}
                onChange={e => setNewWorkoutName(e.target.value)}
                style={{ marginBottom: '1rem' }}
              />
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 700, marginBottom: 8 }}>
                  OR START FROM A PRESET:
                </div>
                {PRESET_WORKOUTS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => createWorkout(p)}
                    style={{
                      display: 'block', width: '100%',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      color: '#f1f5f9',
                      padding: '0.7rem 1rem', borderRadius: 10,
                      marginBottom: 6, cursor: 'pointer',
                      textAlign: 'left', fontWeight: 700,
                      transition: 'all 0.15s'
                    }}
                    onMouseEnter={e => e.target.style.borderColor = '#ff6b3544'}
                    onMouseLeave={e => e.target.style.borderColor = 'rgba(255,255,255,0.06)'}
                  >
                    {p.icon} {p.name}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-orange" style={{ flex: 1, justifyContent: 'center' }} onClick={() => createWorkout(null)}>
                  Create Empty
                </button>
                <button className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Active Workout Modal */}
      <AnimatePresence>
        {activeWorkout && (
          <ActiveWorkoutModal
            workout={activeWorkout}
            onClose={() => { setActiveWorkout(null); setCharacterMood('idle'); fetchWorkouts(); }}
            setCharacterMood={setCharacterMood}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

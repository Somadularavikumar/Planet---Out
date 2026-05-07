import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

function MacroBar({ label, value, max, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div style={{ marginBottom: '0.8rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ color: '#94a3b8', fontSize: '0.82rem', fontWeight: 700 }}>{label}</span>
        <span style={{ color, fontWeight: 800, fontSize: '0.9rem' }}>{value}g</span>
      </div>
      <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{ height: '100%', borderRadius: 4, background: color }}
        />
      </div>
    </div>
  );
}

function DietModal({ diet, onClose, setCharacterMood }) {
  const [activeDay, setActiveDay] = useState(0);
  const [loggedMeals, setLoggedMeals] = useState(new Set());
  const todayCalories = [...loggedMeals].reduce((sum, mealName) => {
    const meal = diet.meals.find(m => m.name === mealName);
    return sum + (meal?.calories || 0);
  }, 0);

  const logMeal = async (meal) => {
    if (loggedMeals.has(meal.name)) return;
    await axios.post('/api/diet/log', {
      diet_id: diet.id,
      meal_name: meal.name,
      foods: meal.foods,
      total_calories: meal.calories
    }).catch(() => {});
    setLoggedMeals(prev => new Set([...prev, meal.name]));
    setCharacterMood('eating');
    setTimeout(() => setCharacterMood('idle'), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="modal"
        style={{ maxWidth: 700, padding: 0, overflow: 'hidden' }}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          background: `linear-gradient(135deg, ${diet.color}22, transparent)`,
          borderBottom: `1px solid ${diet.color}33`,
          padding: '1.5rem 2rem'
        }}>
          <button onClick={onClose} style={{
            float: 'right', background: 'none', border: 'none',
            color: '#94a3b8', fontSize: '1.3rem', cursor: 'pointer'
          }}>✕</button>
          <div style={{ fontSize: '3rem', marginBottom: 4 }}>{diet.icon}</div>
          <h2 className="font-bangers" style={{ fontSize: '2rem', color: '#f1f5f9' }}>{diet.name}</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{diet.goal}</p>

          {/* Macro Summary */}
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
            {[
              { label: `${diet.calories} kcal`, sub: 'Daily Calories', color: diet.color },
              { label: `${diet.macros.protein}g`, sub: 'Protein', color: '#ff6b35' },
              { label: `${diet.macros.carbs}g`, sub: 'Carbs', color: '#eab308' },
              { label: `${diet.macros.fat}g`, sub: 'Fat', color: '#a855f7' },
            ].map(s => (
              <div key={s.sub} style={{ textAlign: 'center' }}>
                <div className="font-bangers" style={{ fontSize: '1.4rem', color: s.color }}>{s.label}</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Today's logged calories */}
          {loggedMeals.size > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: 4 }}>
                TODAY: {todayCalories} / {diet.calories} kcal logged
              </div>
              <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.1)' }}>
                <motion.div
                  animate={{ width: `${Math.min((todayCalories / diet.calories) * 100, 100)}%` }}
                  style={{ height: '100%', borderRadius: 3, background: diet.color }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '1.5rem 2rem', maxHeight: '60vh', overflowY: 'auto' }}>
          {/* Meal Plan */}
          <h3 className="font-bangers" style={{ fontSize: '1.3rem', marginBottom: '1rem', color: '#f1f5f9' }}>
            🍽️ DAILY MEAL SCHEDULE
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem' }}>
            {diet.meals.map((meal, i) => {
              const isLogged = loggedMeals.has(meal.name);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    background: isLogged ? `${diet.color}11` : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${isLogged ? diet.color + '44' : 'rgba(255,255,255,0.06)'}`,
                    borderRadius: 12,
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '0.8rem 1rem', cursor: 'pointer'
                    }}
                    onClick={() => setActiveDay(activeDay === i ? -1 : i)}
                  >
                    <div>
                      <div style={{ fontWeight: 800, color: isLogged ? diet.color : '#f1f5f9', fontSize: '0.9rem' }}>
                        {isLogged ? '✓ ' : ''}{meal.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        {meal.foods.length} foods · {meal.calories} kcal
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      {!isLogged && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={e => { e.stopPropagation(); logMeal(meal); }}
                          style={{
                            background: `${diet.color}22`,
                            border: `1px solid ${diet.color}44`,
                            color: diet.color,
                            padding: '0.3rem 0.8rem',
                            borderRadius: 8,
                            fontWeight: 700, fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          ✓ Log
                        </motion.button>
                      )}
                      <span style={{ color: '#64748b', fontSize: '0.9rem' }}>
                        {activeDay === i ? '▲' : '▼'}
                      </span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {activeDay === i && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '0 1rem 1rem' }}>
                          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                              <tr>
                                {['Food', 'Amount', 'Cal', 'P', 'C', 'F'].map(h => (
                                  <th key={h} style={{
                                    textAlign: 'left', padding: '4px 8px',
                                    fontSize: '0.7rem', color: '#64748b',
                                    borderBottom: '1px solid rgba(255,255,255,0.05)'
                                  }}>{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {meal.foods.map((food, j) => (
                                <tr key={j}>
                                  <td style={{ padding: '5px 8px', fontSize: '0.82rem', color: '#f1f5f9', fontWeight: 600 }}>{food.name}</td>
                                  <td style={{ padding: '5px 8px', fontSize: '0.75rem', color: '#94a3b8' }}>{food.amount}</td>
                                  <td style={{ padding: '5px 8px', fontSize: '0.75rem', color: diet.color, fontWeight: 700 }}>{food.calories}</td>
                                  <td style={{ padding: '5px 8px', fontSize: '0.75rem', color: '#ff6b35' }}>{food.protein}g</td>
                                  <td style={{ padding: '5px 8px', fontSize: '0.75rem', color: '#eab308' }}>{food.carbs}g</td>
                                  <td style={{ padding: '5px 8px', fontSize: '0.75rem', color: '#a855f7' }}>{food.fat}g</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Tips */}
          <h3 className="font-bangers" style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: '#f1f5f9' }}>
            💡 PRO TIPS
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: '1.5rem' }}>
            {diet.tips.map((tip, i) => (
              <div key={i} style={{
                display: 'flex', gap: '0.7rem',
                padding: '0.5rem 0.7rem',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: 8
              }}>
                <span style={{ color: diet.color, flexShrink: 0 }}>→</span>
                <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{tip}</span>
              </div>
            ))}
          </div>

          {/* Supplements */}
          <h3 className="font-bangers" style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: '#f1f5f9' }}>
            💊 SUPPLEMENTS
          </h3>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {diet.supplements.map((sup, i) => (
              <span key={i} className="tag" style={{
                background: `${diet.color}15`,
                color: diet.color,
                border: `1px solid ${diet.color}33`,
                padding: '0.3rem 0.8rem'
              }}>💊 {sup}</span>
            ))}
          </div>

          {/* Foods to Avoid */}
          <h3 className="font-bangers" style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: '#f1f5f9' }}>
            🚫 AVOID THESE
          </h3>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {diet.foods_to_avoid.map((food, i) => (
              <span key={i} className="tag" style={{
                background: 'rgba(239,68,68,0.1)',
                color: '#ef4444',
                border: '1px solid rgba(239,68,68,0.2)',
                padding: '0.3rem 0.8rem'
              }}>✗ {food}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function DietPlans({ setCharacterMood }) {
  const [diets, setDiets] = useState([]);
  const [selectedDiet, setSelectedDiet] = useState(null);
  const [todayCalories, setTodayCalories] = useState(0);

  useEffect(() => {
    setCharacterMood('eating');
    setTimeout(() => setCharacterMood('idle'), 2000);
    axios.get('/api/diet').then(r => setDiets(r.data.data)).catch(() => {});
    axios.get('/api/diet/logs/today').then(r => setTodayCalories(r.data.totalCaloriesToday)).catch(() => {});
  }, []);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="font-bangers" style={{ fontSize: '2.5rem', marginBottom: 4 }}>
          🍱 <span className="gradient-text">NUTRITION DOJO</span>
        </h1>
        <p style={{ color: '#94a3b8' }}>5 expert diet plans with full meal schedules, macros, and food logs</p>
      </div>

      {/* Today's Intake */}
      {todayCalories > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
          style={{
            marginBottom: '2rem',
            background: 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(6,182,212,0.05))',
            border: '1px solid rgba(34,197,94,0.2)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '2rem' }}>📊</span>
            <div>
              <div style={{ fontWeight: 800, color: '#f1f5f9' }}>Today's Calorie Log</div>
              <div className="font-bangers" style={{ fontSize: '1.5rem', color: '#22c55e' }}>
                {todayCalories} kcal consumed
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Diet Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {diets.map((diet, i) => (
          <motion.div
            key={diet.id}
            className="card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{
              y: -5,
              boxShadow: `0 20px 50px ${diet.color}22`,
              borderColor: `${diet.color}44`
            }}
            style={{ cursor: 'pointer', borderColor: `${diet.color}22` }}
            onClick={() => setSelectedDiet(diet)}
          >
            {/* Card Header */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.8rem',
              marginBottom: '1.2rem',
              paddingBottom: '1rem',
              borderBottom: `1px solid ${diet.color}22`
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: `${diet.color}22`,
                border: `1px solid ${diet.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2rem'
              }}>{diet.icon}</div>
              <div>
                <div className="font-bangers" style={{ fontSize: '1.2rem', color: '#f1f5f9' }}>
                  {diet.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.4 }}>
                  {diet.goal}
                </div>
              </div>
            </div>

            {/* Calories */}
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <div className="font-bangers" style={{ fontSize: '2.5rem', color: diet.color, lineHeight: 1 }}>
                {diet.calories.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>calories / day</div>
            </div>

            {/* Macros */}
            <div style={{ marginBottom: '1rem' }}>
              <MacroBar label="Protein" value={diet.macros.protein} max={250} color="#ff6b35" />
              <MacroBar label="Carbs" value={diet.macros.carbs} max={500} color="#eab308" />
              <MacroBar label="Fat" value={diet.macros.fat} max={200} color="#a855f7" />
            </div>

            {/* Meals count */}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between' }}>
              <span className="tag" style={{ background: `${diet.color}15`, color: diet.color }}>
                {diet.meals.length} meals/day
              </span>
              <span className="tag" style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8' }}>
                {diet.supplements.length} supplements
              </span>
            </div>

            <motion.button
              className="btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                width: '100%', justifyContent: 'center', marginTop: '1rem',
                background: `${diet.color}22`,
                color: diet.color,
                border: `1px solid ${diet.color}44`
              }}
            >
              VIEW FULL PLAN →
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Diet Modal */}
      <AnimatePresence>
        {selectedDiet && (
          <DietModal
            diet={selectedDiet}
            onClose={() => setSelectedDiet(null)}
            setCharacterMood={setCharacterMood}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

const express = require('express');
const router = express.Router();
const db = require('../database');
const { v4: uuidv4 } = require('uuid');

const DEFAULT_USER = 'user001';

// Get all workouts
router.get('/', (req, res) => {
  const userId = req.query.user_id || DEFAULT_USER;
  const workouts = db.prepare('SELECT * FROM workouts WHERE user_id = ? ORDER BY created_at DESC').all(userId);
  const parsed = workouts.map(w => ({ ...w, exercises: JSON.parse(w.exercises) }));
  res.json({ success: true, data: parsed });
});

// Create workout plan
router.post('/', (req, res) => {
  const { name, exercises, scheduled_date, notes } = req.body;
  const userId = req.body.user_id || DEFAULT_USER;
  const id = uuidv4();
  db.prepare(`
    INSERT INTO workouts (id, user_id, name, exercises, scheduled_date, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, userId, name, JSON.stringify(exercises), scheduled_date || null, notes || null);
  res.json({ success: true, data: { id, name, exercises } });
});

// Complete a workout
router.put('/:id/complete', (req, res) => {
  const { logs } = req.body;
  const userId = req.body.user_id || DEFAULT_USER;

  db.prepare('UPDATE workouts SET completed = 1, completed_at = datetime("now") WHERE id = ?').run(req.params.id);

  if (logs && logs.length > 0) {
    const insertLog = db.prepare(`
      INSERT INTO workout_logs (id, user_id, exercise_id, exercise_name, sets_completed, reps_completed, weights)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    logs.forEach(log => {
      insertLog.run(uuidv4(), userId, log.exercise_id, log.exercise_name,
        log.sets_completed, JSON.stringify(log.reps_completed), JSON.stringify(log.weights));
    });
  }

  res.json({ success: true, message: 'Workout completed!' });
});

// Delete workout
router.delete('/:id', (req, res) => {
  db.prepare('DELETE FROM workouts WHERE id = ?').run(req.params.id);
  res.json({ success: true, message: 'Workout deleted' });
});

// Get workout logs / history
router.get('/logs/history', (req, res) => {
  const userId = req.query.user_id || DEFAULT_USER;
  const logs = db.prepare('SELECT * FROM workout_logs WHERE user_id = ? ORDER BY logged_at DESC LIMIT 50').all(userId);
  res.json({ success: true, data: logs });
});

// Get personal records
router.get('/prs/all', (req, res) => {
  const userId = req.query.user_id || DEFAULT_USER;
  const prs = db.prepare('SELECT * FROM personal_records WHERE user_id = ? ORDER BY recorded_at DESC').all(userId);
  res.json({ success: true, data: prs });
});

// Save personal record
router.post('/prs', (req, res) => {
  const { exercise_id, exercise_name, weight, reps } = req.body;
  const userId = req.body.user_id || DEFAULT_USER;
  const id = uuidv4();
  db.prepare(`INSERT INTO personal_records (id, user_id, exercise_id, exercise_name, weight, reps) VALUES (?, ?, ?, ?, ?, ?)`
  ).run(id, userId, exercise_id, exercise_name, weight, reps);
  res.json({ success: true, data: { id } });
});

module.exports = router;

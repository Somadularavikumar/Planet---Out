const express = require('express');
const router = express.Router();
const db = require('../database');
const { v4: uuidv4 } = require('uuid');

const DEFAULT_USER = 'user001';

// Get user profile
router.get('/profile', (req, res) => {
  const userId = req.query.user_id || DEFAULT_USER;
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, data: user });
});

// Update profile
router.put('/profile', (req, res) => {
  const { name, age, weight, height, goal } = req.body;
  const userId = req.body.user_id || DEFAULT_USER;
  db.prepare('UPDATE users SET name=?, age=?, weight=?, height=?, goal=? WHERE id=?')
    .run(name, age, weight, height, goal, userId);
  res.json({ success: true });
});

// Log body stats
router.post('/stats', (req, res) => {
  const { weight, body_fat, chest, waist, hips, arms, thighs } = req.body;
  const userId = req.body.user_id || DEFAULT_USER;
  const id = uuidv4();
  db.prepare(`
    INSERT INTO body_stats (id, user_id, weight, body_fat, chest, waist, hips, arms, thighs)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, userId, weight, body_fat, chest, waist, hips, arms, thighs);
  res.json({ success: true, data: { id } });
});

// Get body stats history
router.get('/stats', (req, res) => {
  const userId = req.query.user_id || DEFAULT_USER;
  const limit = parseInt(req.query.limit) || 30;
  const stats = db.prepare(
    'SELECT * FROM body_stats WHERE user_id = ? ORDER BY recorded_at DESC LIMIT ?'
  ).all(userId, limit);
  res.json({ success: true, data: stats.reverse() });
});

// Get workout completion stats
router.get('/workout-stats', (req, res) => {
  const userId = req.query.user_id || DEFAULT_USER;
  const totalWorkouts = db.prepare('SELECT COUNT(*) as count FROM workouts WHERE user_id = ? AND completed = 1').get(userId);
  const thisWeek = db.prepare(`
    SELECT COUNT(*) as count FROM workouts
    WHERE user_id = ? AND completed = 1
    AND completed_at >= datetime('now', '-7 days')
  `).get(userId);
  const streak = db.prepare(`
    SELECT COUNT(DISTINCT date(completed_at)) as days
    FROM workouts
    WHERE user_id = ? AND completed = 1
    AND completed_at >= datetime('now', '-30 days')
  `).get(userId);
  res.json({
    success: true,
    data: {
      totalWorkouts: totalWorkouts.count,
      thisWeek: thisWeek.count,
      monthlyDays: streak.days
    }
  });
});

module.exports = router;

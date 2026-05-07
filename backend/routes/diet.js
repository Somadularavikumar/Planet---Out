const express = require('express');
const router = express.Router();
const path = require('path');
const db = require('../database');
const { v4: uuidv4 } = require('uuid');
const diets = require(path.join(__dirname, '../data/diets.json'));

const DEFAULT_USER = 'user001';

router.get('/', (req, res) => {
  res.json({ success: true, data: diets });
});

router.get('/:id', (req, res) => {
  const diet = diets.find(d => d.id === req.params.id);
  if (!diet) return res.status(404).json({ success: false, message: 'Diet not found' });
  res.json({ success: true, data: diet });
});

// Log a meal
router.post('/log', (req, res) => {
  const { diet_id, meal_name, foods, total_calories } = req.body;
  const userId = req.body.user_id || DEFAULT_USER;
  const id = uuidv4();
  db.prepare(`
    INSERT INTO diet_logs (id, user_id, diet_id, meal_name, foods, total_calories)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, userId, diet_id, meal_name, JSON.stringify(foods), total_calories);
  res.json({ success: true, data: { id } });
});

// Get diet logs
router.get('/logs/today', (req, res) => {
  const userId = req.query.user_id || DEFAULT_USER;
  const logs = db.prepare(`
    SELECT * FROM diet_logs
    WHERE user_id = ? AND date(logged_at) = date('now')
    ORDER BY logged_at ASC
  `).all(userId);
  const parsed = logs.map(l => ({ ...l, foods: JSON.parse(l.foods) }));
  const totalCalories = parsed.reduce((sum, l) => sum + (l.total_calories || 0), 0);
  res.json({ success: true, data: parsed, totalCaloriesToday: totalCalories });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const path = require('path');
const exercises = require(path.join(__dirname, '../data/exercises.json'));

router.get('/', (req, res) => {
  const { category, type, difficulty, search } = req.query;
  let filtered = [...exercises];

  if (category) filtered = filtered.filter(e => e.category.toLowerCase() === category.toLowerCase());
  if (type) filtered = filtered.filter(e => e.type.toLowerCase() === type.toLowerCase());
  if (difficulty) filtered = filtered.filter(e => e.difficulty.toLowerCase() === difficulty.toLowerCase());
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.muscles.some(m => m.toLowerCase().includes(q)) ||
      e.category.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, data: filtered, count: filtered.length });
});

router.get('/categories', (req, res) => {
  const categories = [...new Set(exercises.map(e => e.category))];
  const stats = categories.map(cat => ({
    name: cat,
    count: exercises.filter(e => e.category === cat).length
  }));
  res.json({ success: true, data: stats });
});

router.get('/:id', (req, res) => {
  const exercise = exercises.find(e => e.id === req.params.id);
  if (!exercise) return res.status(404).json({ success: false, message: 'Exercise not found' });
  res.json({ success: true, data: exercise });
});

module.exports = router;

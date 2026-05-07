const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.use('/api/exercises', require('./routes/exercises'));
app.use('/api/workouts', require('./routes/workouts'));
app.use('/api/diet', require('./routes/diet'));
app.use('/api/progress', require('./routes/progress'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'Anime Fitness API is POWER LEVEL 9000!', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`\n🏋️  Anime Fitness Backend running on http://localhost:${PORT}`);
  console.log(`💪  API ready — go beyond your limits!\n`);
});

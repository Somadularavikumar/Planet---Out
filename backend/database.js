const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'fitness.db');
const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

function init() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      age INTEGER,
      weight REAL,
      height REAL,
      goal TEXT DEFAULT 'maintain',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS workouts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      name TEXT NOT NULL,
      exercises TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      scheduled_date TEXT,
      completed_at TEXT,
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS workout_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      exercise_id TEXT NOT NULL,
      exercise_name TEXT NOT NULL,
      sets_completed INTEGER,
      reps_completed TEXT,
      weights TEXT,
      duration_seconds INTEGER,
      logged_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS body_stats (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      weight REAL,
      body_fat REAL,
      chest REAL,
      waist REAL,
      hips REAL,
      arms REAL,
      thighs REAL,
      recorded_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS diet_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      diet_id TEXT NOT NULL,
      meal_name TEXT NOT NULL,
      foods TEXT NOT NULL,
      total_calories INTEGER,
      logged_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS personal_records (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      exercise_id TEXT NOT NULL,
      exercise_name TEXT NOT NULL,
      weight REAL,
      reps INTEGER,
      recorded_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Seed default user if none exist
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get();
  if (userCount.count === 0) {
    db.prepare(`
      INSERT INTO users (id, name, email, age, weight, height, goal)
      VALUES ('user001', 'Fitness Warrior', 'warrior@animefit.com', 22, 75, 178, 'build_muscle')
    `).run();
  }
}

init();
module.exports = db;

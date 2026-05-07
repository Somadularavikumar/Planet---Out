import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import AnimeCharacter from './components/AnimeCharacter';
import Dashboard from './pages/Dashboard';
import Exercises from './pages/Exercises';
import Workouts from './pages/Workouts';
import DietPlans from './pages/DietPlans';
import Progress from './pages/Progress';

const pageVariants = {
  initial: { opacity: 0, x: 60, scale: 0.97 },
  animate: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, x: -60, scale: 0.97, transition: { duration: 0.25 } }
};

export default function App() {
  const [characterMood, setCharacterMood] = useState('idle');

  return (
    <div style={{ display: 'flex', minHeight: '100vh', position: 'relative' }}>
      <Navbar />
      <main style={{
        flex: 1, marginLeft: 240, padding: '2rem',
        position: 'relative', zIndex: 1,
        minHeight: '100vh'
      }}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={
              <motion.div key="dashboard" {...pageVariants}>
                <Dashboard setCharacterMood={setCharacterMood} />
              </motion.div>
            } />
            <Route path="/exercises" element={
              <motion.div key="exercises" {...pageVariants}>
                <Exercises setCharacterMood={setCharacterMood} />
              </motion.div>
            } />
            <Route path="/workouts" element={
              <motion.div key="workouts" {...pageVariants}>
                <Workouts setCharacterMood={setCharacterMood} />
              </motion.div>
            } />
            <Route path="/diet" element={
              <motion.div key="diet" {...pageVariants}>
                <DietPlans setCharacterMood={setCharacterMood} />
              </motion.div>
            } />
            <Route path="/progress" element={
              <motion.div key="progress" {...pageVariants}>
                <Progress setCharacterMood={setCharacterMood} />
              </motion.div>
            } />
          </Routes>
        </AnimatePresence>
      </main>
      <AnimeCharacter mood={characterMood} />
    </div>
  );
}

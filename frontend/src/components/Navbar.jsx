import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', label: 'Dashboard', icon: '⚡', color: '#ff6b35' },
  { path: '/exercises', label: 'Exercises', icon: '🏋️', color: '#a855f7' },
  { path: '/workouts', label: 'Workouts', icon: '🔥', color: '#06b6d4' },
  { path: '/diet', label: 'Diet Plans', icon: '🍱', color: '#22c55e' },
  { path: '/progress', label: 'Progress', icon: '📊', color: '#eab308' },
];

export default function Navbar() {
  const location = useLocation();
  const [hoveredPath, setHoveredPath] = useState(null);

  return (
    <nav style={{
      position: 'fixed', left: 0, top: 0, bottom: 0,
      width: 240, zIndex: 50,
      background: 'rgba(18,18,26,0.95)',
      backdropFilter: 'blur(20px)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', flexDirection: 'column',
      padding: '1.5rem 1rem'
    }}>
      {/* Logo */}
      <motion.div
        style={{ textAlign: 'center', marginBottom: '2rem' }}
        whileHover={{ scale: 1.02 }}
      >
        <div style={{
          fontFamily: 'Bangers, cursive',
          fontSize: '1.8rem',
          letterSpacing: '0.08em',
          background: 'linear-gradient(135deg, #ff6b35, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1.1
        }}>
          ANIME<br />FIT
        </div>
        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.15em', marginTop: 4 }}>
          FORGE YOUR DESTINY
        </div>
        {/* Decorative bar */}
        <div style={{
          height: 2, marginTop: 12,
          background: 'linear-gradient(90deg, transparent, #ff6b35, #a855f7, transparent)',
          borderRadius: 1
        }} />
      </motion.div>

      {/* Nav Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
        {navItems.map(item => {
          const isActive = location.pathname === item.path;
          const isHovered = hoveredPath === item.path;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={{ textDecoration: 'none' }}
              onMouseEnter={() => setHoveredPath(item.path)}
              onMouseLeave={() => setHoveredPath(null)}
            >
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.8rem',
                  padding: '0.8rem 1rem',
                  borderRadius: 12,
                  background: isActive
                    ? `linear-gradient(135deg, ${item.color}22, ${item.color}11)`
                    : isHovered ? 'rgba(255,255,255,0.04)' : 'transparent',
                  border: `1px solid ${isActive ? item.color + '44' : 'transparent'}`,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Active glow line */}
                {isActive && (
                  <motion.div
                    layoutId="nav-glow"
                    style={{
                      position: 'absolute', left: 0, top: '20%', bottom: '20%',
                      width: 3, borderRadius: 2,
                      background: item.color,
                      boxShadow: `0 0 10px ${item.color}`
                    }}
                  />
                )}

                <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
                <span style={{
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  color: isActive ? item.color : isHovered ? '#f1f5f9' : '#94a3b8',
                  transition: 'color 0.15s'
                }}>
                  {item.label}
                </span>

                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{
                      marginLeft: 'auto',
                      width: 6, height: 6,
                      borderRadius: '50%',
                      background: item.color,
                      boxShadow: `0 0 8px ${item.color}`
                    }}
                  />
                )}
              </motion.div>
            </NavLink>
          );
        })}
      </div>

      {/* Bottom info */}
      <div style={{
        marginTop: 'auto',
        padding: '1rem',
        background: 'rgba(255,107,53,0.06)',
        borderRadius: 12,
        border: '1px solid rgba(255,107,53,0.15)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>🏆</div>
        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, lineHeight: 1.4 }}>
          CURRENT LEVEL<br />
          <span style={{
            fontFamily: 'Bangers, cursive',
            fontSize: '1.2rem',
            color: '#ff6b35',
            letterSpacing: '0.05em'
          }}>WARRIOR</span>
        </div>
      </div>
    </nav>
  );
}

# ⚡ AnimeFit — Forge Your Destiny

A complete fitness application with anime-style animations, built as a standalone web app (no installation needed).

## 🚀 QUICK START — Open in Browser

**Option 1 (Easiest):** Double-click `app/index.html` — opens directly in your browser!

**Option 2 (Recommended for YouTube videos):** Run a local server:
- If Python is installed: `python -m http.server 8080` in the `app/` folder
- Then open: http://localhost:8080

## 📋 FEATURES

### 🏋️ Exercise Arsenal
- **12 core exercises** with full YouTube video guides
- **60+ variations** per exercise category
- Filter by muscle group, difficulty, equipment
- Search by exercise name or muscle group
- Full instruction breakdown for each exercise

### 🔥 Workout Builder
- **6 preset workout routines** (Push/Pull/Legs/Full Body/Core/Arms)
- Active workout tracker with set/rep counter
- Weight logging with personal record tracking
- Rest timer with countdown
- Workout completion with celebration animations

### 🍱 Nutrition Dojo (5 Diet Plans)
| Plan | Calories | Goal |
|------|----------|------|
| 💪 Muscle Building (Bulk) | 3,200 | Maximum muscle mass |
| 🔥 Fat Loss (Cut) | 2,000 | Lose fat, keep muscle |
| ⚡ Ketogenic | 2,100 | Ketosis, fat adaptation |
| ⚖️ Maintenance | 2,600 | Performance optimization |
| 🌱 Plant-Based/Vegan | 2,800 | Athletic plant performance |

Each plan includes:
- Full daily meal schedule with times
- Macro breakdown (protein/carbs/fat)
- Per-food nutritional data
- Meal logging with daily calorie tracking
- Pro tips, supplements list, foods to avoid

### 📊 Progress Tracker
- Body measurements logging (weight, body fat, chest, waist, hips, arms, thighs)
- Weight history chart with canvas rendering
- Achievement system with 6 unlockable badges
- Warrior profile with fitness goals
- Stats comparison (current vs previous)

### ⚡ Anime Character
- Animated character in bottom-right corner
- **5 moods**: Idle, Pumped, Eating, Analyzing, Celebrating
- Random fitness tips bubble
- Power Level counter that increases with training
- Responds to your actions (workout → pumped, meal log → eating)

### 🎨 Anime UI Features
- Speed lines animation
- Confetti explosion on workout completion
- Glowing power bars for muscle levels
- Gradient anime-style typography
- Smooth page transitions
- Pulsing glow effects

## 📁 File Structure

```
fitness/
├── app/
│   ├── index.html      ← Main entry point (open this!)
│   ├── style.css       ← All anime styles + animations
│   ├── app.js          ← Complete app logic
│   └── data.js         ← Exercise + diet databases
├── backend/            ← Node.js API (optional, needs Node.js)
│   ├── server.js
│   ├── database.js
│   ├── routes/
│   └── data/
├── frontend/           ← React version (optional, needs Node.js)
├── start.ps1           ← PowerShell startup script (needs Node.js)
├── start.bat           ← Batch startup script (needs Node.js)
└── README.md
```

## 💾 Data Storage

All your data is saved in **localStorage** automatically:
- Workout history
- Body stats logs
- Meal logs
- Profile / goals
- Personal records

Data persists between browser sessions. To reset, clear browser localStorage.

## 🎮 HOW TO USE

1. **Dashboard** — See your stats, quick actions, muscle power levels, daily missions
2. **Exercises** — Browse/filter exercises, watch YouTube videos, see all variations
3. **Workouts** — Pick a preset or create your own, then do the active workout tracker
4. **Diet Plans** — Choose your plan, expand meals, log what you eat
5. **Progress** — Log body stats, view weight chart, unlock achievements

## ⚡ POWER TIPS

- Click the **anime character** in the bottom-right for fitness tips!
- Your **power level** increases every time you train
- The character changes **mood** based on what you're doing
- Complete all **daily missions** on the dashboard
- Log stats regularly to see your **progress chart** fill up

---
*Built with pure HTML/CSS/JS — zero dependencies, zero installation!*
*All exercise videos via YouTube embeds*

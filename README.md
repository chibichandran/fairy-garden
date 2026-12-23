# Fairy Garden – The Magical Plant Rescue

A 2D browser-based fantasy puzzle-adventure game built with HTML5, CSS3, JavaScript, and the HTML5 Canvas API.

## Game Concept
Darkness and drought have drained the magical energy from an enchanted garden. Play as a tiny guardian fairy who explores the garden, solves environmental puzzles, collects magical water droplets, and restores damaged plants before time runs out.

## Features Implemented
- **Phase 1:** Project setup, responsive 16:9 HTML5 Canvas shell, core game states, and `requestAnimationFrame` ambient firefly loop.
- **Phase 2:** Fantasy-themed Game Interface including Title Screen, Level Selection (Level 1 Training & Level 2 Challenge), Instructions Panel, live HUD (Level, Score, Plants Restored, Timer), Pause/Restart buttons, Level Complete & Game Over overlays, toggleable Mobile Touch Controls, and playable fairy movement.
- **Phase 3:** Enchanted Garden Scenery & Props with distinct Level 1 (calm magical garden) and Level 2 (deeper twilight forest) palettes, winding moonlit stepping-stone path, layered fantasy forest trees, pulsing amber & teal mushrooms, and swaying animated wildflowers and ferns.
- **Phase 4:** Fairy Sparkle Flight Trail Particles & Wand Glow Polish with shimmering pixie-dust flight trails, radial wand-cast bursts, iridescent wing shimmer, gentle flight tilt, and pulsing wand starlight.
- **Phase 5:** Collectible Magical Water Droplets & Energy Counter with glowing bobbing teardrops across Level 1 and Level 2, single-collect collision protection, live HUD Energy counter, aqua burst animations, and floating score popups.
- **Phase 6:** Collision Detection Engine & Solid Garden Obstacles featuring axis-aligned bounding-box (AABB) collision detection, smooth per-axis obstacle sliding and anti-stuck separation, garden boundary clamping, and decorative rocks, tree trunks, mossy walls, wooden fences, and flowering bushes across both levels.
- **Phase 7:** Damaged Magical Plants & Plant Restoration featuring wilted Moon Lotus, Starlight Fern, and Crystal Blossom plants, proximity interaction prompts, energy-gated restoration (`Space` / `Magic`), smooth recovery animations, golden-mint restoration bursts, and HUD progress/score updates.
- **Phase 8:** Bloom Animations and Scoring featuring explicit `dormant` / `blooming` / `bloomed` states, smooth petal-opening & floating animations, throttled golden bloom sparkles, and one-time `+50 Full Bloom!` bonus scoring integrated into the HUD.
- **Phase 9:** Puzzles, Levels, Objectives & Polish featuring interactive Crystal Sequence Puzzles (`1 -> 2` in Level 1, `1 -> 2 -> 3` in Level 2), HUD Puzzle progress, Level 2 countdown timer with low-time warning & Game Over detection, automatic Level Complete detection with score preservation into Next Level, and full regression testing.
- **Phase 10:** Complete Level 1 – Fairy Garden Training with beginner-friendly introductory objective guidance, full 3-plant + 2-crystal completion flow, and expanded Level Complete summary showing Score, Plants, Droplets, and Puzzle results.
- **Phase 11:** Full Scoring System tracking per-category score breakdowns (`Droplets`, `Plants`, `Bloom`, `Puzzle`, `Time`) displayed on the Level Complete screen, with score preservation into Level 2 and clean resets on Restart.
- **Phase 12:** Countdown Timer System for Level 2 with a 90-second timer, pause/restart synchronization, pulsing glowing rose low-time warning (`<= 15s`), and automatic Game Over at `00:00`.
- **Phase 13:** Automatic Win/Lose Detection & Result Screen Statistics displaying Score, Plants, Droplets, Puzzle, and Time Remaining on Victory and Game Over screens with single-trigger protection.
- **Phase 14:** Moving Blockers & Patrolling Thorn-Wisps for Level 2 adding smooth patrolling hedge blockers, thorn-wisp enemies with knockback & `-3s` time penalty feedback, and clean resets on Restart.
- **Phase 15:** Complete Level 2 – Magical Garden Challenge with full 5-plant, 3-crystal, 9-droplet, moving-blocker, and thorn-wisp integration, time-bonus scoring, and `Enchanted Victory!` completion flow.
- **Phase 16:** Synthesized Web Audio Chimes & HUD Mute Toggle adding zero-dependency Web Audio sound effects (`droplet`, `restore`, `bloom`, `crystal`, `error`, `hit`, `win`, `lose`) and a live **Sound / Muted** HUD button.
- **Phase 17:** Mobile/Desktop Ergonomics adding automatic pause when switching browser tabs (`visibilitychange`) and a contextual **Magic / Restore / Crystal** glow indicator on the mobile interact button.
- **Phase 18:** Persistent Best Score (`localStorage` with safe fallback) displayed on the Title Screen and updated automatically on level completion, plus full end-to-end playthrough verification.
- **Phase 19:** Golden Firefly Bonus & Visual Polish adding a rare drifting golden firefly that grants `+1 Energy` and `+75 Starlight!` with a golden burst and chime.

## Controls
- **Arrow Keys / WASD:** Move fairy
- **Spacebar:** Interact / Restore plant
- **P:** Pause or resume gameplay
- **Esc:** Close instructions panel
- **Pad button / Touch devices:** Show or hide on-screen directional pad and Magic button

## Technology Stack
- HTML5 (`index.html`)
- CSS3 (`style.css`)
- Vanilla JavaScript (`game.js`)
- HTML5 2D Canvas API & `requestAnimationFrame`
- Git & GitHub for version control

## Project Structure
```text
fairy-garden/
├── index.html
├── style.css
├── game.js
├── README.md
└── assets/
```

## How to Run
Open `index.html` directly in any modern web browser—no backend server or build step required.

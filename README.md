# Fairy Garden – The Magical Plant Rescue

A complete, playable 2D browser-based fantasy puzzle-adventure game built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and the **HTML5 2D Canvas API**.

---

## Game Overview
Darkness and drought have drained the magical energy from an enchanted twilight garden. You play as a tiny guardian fairy who must explore the forest glade, avoid solid obstacles and patrolling hazards, collect glowing magical water droplets, solve crystal sequence puzzles, and restore every withered magical plant back to full bloom.

---

## Features Implemented (Phases 1–19)
- **Core Engine & Responsive Shell (Phases 1–2):** `requestAnimationFrame` delta-time game loop, `16:9` responsive Canvas viewport, Title Screen, Level Selection, Instructions modal, live HUD, Pause/Restart controls, and Victory/Game Over overlays.
- **Enchanted Scenery & Visuals (Phases 3–4, 19):** Distinct Level 1 (calm magical garden) and Level 2 (deep twilight forest) palettes, moonlit stepping-stone paths, layered fantasy trees, pulsing amber/teal mushrooms, swaying wildflowers, pixie-dust flight trails, pulsing wand starlight, and a rare drifting **Golden Firefly** bonus.
- **Collectibles & Energy (Phase 5):** Glowing bobbing water droplets with single-collect protection, aqua burst animations, floating score popups, and a live HUD **Energy** counter.
- **Collision Engine & Obstacles (Phase 6):** Smooth per-axis AABB collision detection, diagonal sliding, anti-stuck separation, garden boundary clamping, and decorative rocks, tree trunks, mossy walls, wooden fences, and flowering bushes.
- **Plant Restoration & Bloom Animations (Phases 7–8):** Wilted **Moon Lotus**, **Starlight Fern**, and **Crystal Blossom** plants with proximity prompts, energy-gated restoration, smooth petal-opening bloom transitions, and one-time bloom bonuses.
- **Crystal Sequence Puzzles & Progression (Phases 9–13):** Interactive `1 → 2` (Level 1) and `1 → 2 → 3` (Level 2) crystal puzzles, wrong-order feedback, 90-second Level 2 countdown timer with pulsing low-time warning (`<= 15s`), and full Victory/Game Over statistics.
- **Level 2 Hazards (Phase 14–15):** Smoothly patrolling moving hedge blockers and crimson **Thorn-Wisp** enemies with knockback and `-3s` time penalty feedback.
- **Audio, Ergonomics & Persistence (Phases 16–18):** Zero-dependency Web Audio API synthesized chimes with a HUD **Sound / Muted** toggle, automatic pause on browser tab switch (`visibilitychange`), contextual mobile **Magic / Restore / Crystal** button indicator, and `localStorage` **Best Score** persistence.

---

## Level Descriptions

### Level 1 – Fairy Garden Training
- **Pace:** Relaxed (no countdown timer)
- **Objectives:** Restore **3** damaged plants and activate **2** glowing crystals in sequence (`1 → 2`).
- **Collectibles & Obstacles:** `6` water droplets, `6` solid garden obstacles, and `1` drifting Golden Firefly.

### Level 2 – Magical Garden Challenge
- **Pace:** `90`-second countdown timer (`01:30`) with low-time warning at `15s`
- **Objectives:** Restore **5** damaged plants and activate **3** glowing crystals in sequence (`1 → 2 → 3`) before `00:00`.
- **Collectibles & Hazards:** `9` water droplets, `9` static obstacles, `2` moving hedge blockers, `2` patrolling Thorn-Wisps, and `1` drifting Golden Firefly.

---

## Controls

### Desktop
- **Arrow Keys** or **WASD:** Move the fairy
- **Spacebar:** Cast magic / Restore nearby plant / Activate nearby crystal
- **P:** Pause or resume gameplay
- **Esc:** Close the Instructions modal

### Mobile / Touch
- **Pad button (HUD):** Toggle on-screen directional pad and contextual **Magic / Restore / Crystal** button (enabled automatically on touch devices)

---

## Scoring & Reward System
| Action | Reward |
| --- | --- |
| Collect Water Droplet | `+1 Energy`, `+25 Score` |
| Catch Golden Firefly | `+1 Energy`, `+75 Score` |
| Restore Damaged Plant | `+100` (Level 1) / `+120` (Level 2) |
| Full Bloom Completion | `+50 Score` |
| Activate Crystal in Sequence | `+50 Score` |
| Solve Level Crystal Puzzle | `+150` (Level 1) / `+200` (Level 2) |
| Level 2 Time Bonus | `+5 Score` per remaining second |

---

## Technologies Used
- **HTML5** (`index.html`)
- **CSS3** (`style.css`)
- **Vanilla JavaScript (ES6+)** (`game.js`)
- **HTML5 2D Canvas API** & **Web Audio API**
- **Git & GitHub** for version control

---

## Installation & Execution
No build step, package manager, or backend server is required:

1. Clone the repository:
   ```bash
   git clone https://github.com/jmadhu-collab/fairy-garden.git
   ```
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari).

---

## Screenshots
- *Title Screen & Level Selection:* `assets/screenshot-title.png` *(placeholder)*
- *Level 1 – Fairy Garden Training:* `assets/screenshot-level1.png` *(placeholder)*
- *Level 2 – Magical Garden Challenge:* `assets/screenshot-level2.png` *(placeholder)*

---

## GitHub Repository
- **Repository:** https://github.com/jmadhu-collab/fairy-garden.git
- **Branch:** `main`

"use strict";

/**
 * Fairy Garden – The Magical Plant Rescue
 * Phase 19: Golden Firefly Bonus & Visual Polish
 */

const CONFIG = {
  CANVAS_WIDTH: 960,
  CANVAS_HEIGHT: 540,
  MAX_DELTA_SECONDS: 0.05,
  AMBIENT_SPARKLE_COUNT: 28,
  PLAYER_SPEED: 235,
  PLAYER_RADIUS: 20,
  PLAYER_HITBOX_HALF_W: 14,
  PLAYER_HITBOX_HALF_H: 16,
  PLAYFIELD_TOP_MARGIN: 68,
  PLAYFIELD_PADDING: 28,
  MAX_FLIGHT_PARTICLES: 90,
  TRAIL_SPAWN_INTERVAL: 0.032,
  DROPLET_RADIUS: 13,
  PLANT_RADIUS: 22,
  PLANT_INTERACT_RADIUS: 58,
  CRYSTAL_INTERACT_RADIUS: 56,
};

const GAME_STATES = {
  TITLE: "title",
  PLAYING: "playing",
  PAUSED: "paused",
  LEVEL_COMPLETE: "level_complete",
  GAME_OVER: "game_over",
};

const BLOOM_STATES = {
  DORMANT: "dormant",
  BLOOMING: "blooming",
  BLOOMED: "bloomed",
};

const LEVEL_DEFINITIONS = {
  1: {
    id: 1,
    name: "Fairy Garden Training",
    totalPlants: 3,
    timeLimit: null,
  },
  2: {
    id: 2,
    name: "Magical Garden Challenge",
    totalPlants: 5,
    timeLimit: 90,
  },
};

const GARDEN_SCENERY = {
  1: {
    palette: {
      skyTop: "#131c33",
      skyMid: "#1b3938",
      skyBottom: "#22513d",
      mist: "rgba(167, 139, 250, 0.16)",
      farHill: "#17342f",
      glade: "#21583d",
      pathRibbon: "rgba(196, 232, 214, 0.16)",
      stoneBase: "#546e68",
      stoneHighlight: "rgba(229, 245, 255, 0.45)",
    },
    pathPoints: [
      { x: 95, y: 332, rx: 22, ry: 12, rot: -0.15 },
      { x: 175, y: 355, rx: 24, ry: 13, rot: 0.1 },
      { x: 265, y: 374, rx: 25, ry: 13, rot: 0.18 },
      { x: 360, y: 370, rx: 23, ry: 12, rot: -0.12 },
      { x: 452, y: 342, rx: 24, ry: 13, rot: -0.24 },
      { x: 542, y: 308, rx: 22, ry: 12, rot: -0.18 },
      { x: 635, y: 294, rx: 24, ry: 13, rot: 0.08 },
      { x: 726, y: 312, rx: 23, ry: 12, rot: 0.22 },
      { x: 818, y: 344, rx: 25, ry: 13, rot: 0.14 },
      { x: 896, y: 366, rx: 21, ry: 11, rot: -0.08 },
    ],
    trees: [
      { x: 68, y: 175, scale: 0.85, layer: "back", canopy: "#1e4b45", accent: "#6ee7b7" },
      { x: 190, y: 148, scale: 0.72, layer: "back", canopy: "#224653", accent: "#a78bfa" },
      { x: 335, y: 138, scale: 0.68, layer: "back", canopy: "#1c4a40", accent: "#7ef2c2" },
      { x: 645, y: 142, scale: 0.7, layer: "back", canopy: "#24425a", accent: "#c4b5fd" },
      { x: 795, y: 150, scale: 0.78, layer: "back", canopy: "#1c4841", accent: "#7ef2c2" },
      { x: 908, y: 172, scale: 0.88, layer: "back", canopy: "#233f56", accent: "#a78bfa" },
      { x: 42, y: 265, scale: 1.08, layer: "mid", canopy: "#215a4a", accent: "#86efac" },
      { x: 922, y: 278, scale: 1.05, layer: "mid", canopy: "#27515a", accent: "#c4b5fd" },
      { x: 56, y: 472, scale: 0.96, layer: "mid", canopy: "#1e5344", accent: "#7ef2c2" },
      { x: 902, y: 484, scale: 0.98, layer: "mid", canopy: "#254958", accent: "#a78bfa" },
    ],
    mushrooms: [
      { x: 122, y: 432, scale: 1.0, glowType: "amber", phase: 0.2 },
      { x: 248, y: 222, scale: 0.85, glowType: "teal", phase: 1.4 },
      { x: 430, y: 468, scale: 0.95, glowType: "teal", phase: 2.3 },
      { x: 695, y: 214, scale: 0.82, glowType: "amber", phase: 3.1 },
      { x: 836, y: 438, scale: 1.05, glowType: "teal", phase: 4.2 },
    ],
    wildflowers: [
      { x: 145, y: 225, kind: "fern", scale: 0.95, color: "#4ade80", phase: 0.4 },
      { x: 205, y: 470, kind: "flower", scale: 1.0, color: "#ff7e9d", phase: 0.9 },
      { x: 318, y: 256, kind: "flower", scale: 0.9, color: "#f6d365", phase: 1.7 },
      { x: 392, y: 446, kind: "fern", scale: 0.9, color: "#34d399", phase: 2.2 },
      { x: 515, y: 210, kind: "flower", scale: 0.88, color: "#c4b5fd", phase: 2.8 },
      { x: 584, y: 472, kind: "flower", scale: 1.05, color: "#7ef2c2", phase: 3.5 },
      { x: 742, y: 454, kind: "fern", scale: 1.0, color: "#4ade80", phase: 4.1 },
      { x: 792, y: 238, kind: "flower", scale: 0.92, color: "#ff7e9d", phase: 4.8 },
      { x: 868, y: 396, kind: "flower", scale: 0.94, color: "#f6d365", phase: 5.4 },
    ],
  },
  2: {
    palette: {
      skyTop: "#171130",
      skyMid: "#261c46",
      skyBottom: "#1d3b3c",
      mist: "rgba(192, 132, 252, 0.22)",
      farHill: "#1f1d3e",
      glade: "#1c433b",
      pathRibbon: "rgba(216, 180, 254, 0.16)",
      stoneBase: "#574e74",
      stoneHighlight: "rgba(233, 213, 255, 0.48)",
    },
    pathPoints: [
      { x: 88, y: 315, rx: 22, ry: 12, rot: 0.12 },
      { x: 172, y: 348, rx: 24, ry: 13, rot: 0.25 },
      { x: 262, y: 382, rx: 23, ry: 12, rot: 0.14 },
      { x: 355, y: 392, rx: 24, ry: 13, rot: -0.08 },
      { x: 446, y: 364, rx: 22, ry: 12, rot: -0.26 },
      { x: 530, y: 314, rx: 24, ry: 13, rot: -0.3 },
      { x: 618, y: 274, rx: 23, ry: 12, rot: -0.1 },
      { x: 710, y: 286, rx: 24, ry: 13, rot: 0.2 },
      { x: 798, y: 326, rx: 23, ry: 12, rot: 0.26 },
      { x: 886, y: 354, rx: 22, ry: 11, rot: 0.1 },
    ],
    trees: [
      { x: 58, y: 168, scale: 0.88, layer: "back", canopy: "#2d2354", accent: "#c084fc" },
      { x: 185, y: 144, scale: 0.75, layer: "back", canopy: "#243456", accent: "#7ef2c2" },
      { x: 322, y: 134, scale: 0.7, layer: "back", canopy: "#32255b", accent: "#d8b4fe" },
      { x: 615, y: 136, scale: 0.72, layer: "back", canopy: "#272d59", accent: "#a78bfa" },
      { x: 775, y: 145, scale: 0.82, layer: "back", canopy: "#2c2254", accent: "#c084fc" },
      { x: 904, y: 166, scale: 0.9, layer: "back", canopy: "#223b52", accent: "#5eead4" },
      { x: 38, y: 266, scale: 1.12, layer: "mid", canopy: "#32275c", accent: "#c4b5fd" },
      { x: 924, y: 276, scale: 1.1, layer: "mid", canopy: "#253e57", accent: "#7ef2c2" },
      { x: 52, y: 476, scale: 1.0, layer: "mid", canopy: "#2d2555", accent: "#d8b4fe" },
      { x: 908, y: 486, scale: 1.02, layer: "mid", canopy: "#22414e", accent: "#5eead4" },
    ],
    mushrooms: [
      { x: 112, y: 428, scale: 1.06, glowType: "teal", phase: 0.5 },
      { x: 238, y: 215, scale: 0.9, glowType: "amber", phase: 1.6 },
      { x: 382, y: 478, scale: 1.0, glowType: "amber", phase: 2.5 },
      { x: 568, y: 204, scale: 0.86, glowType: "teal", phase: 3.4 },
      { x: 748, y: 222, scale: 0.92, glowType: "amber", phase: 4.5 },
      { x: 842, y: 444, scale: 1.08, glowType: "teal", phase: 5.2 },
    ],
    wildflowers: [
      { x: 152, y: 216, kind: "fern", scale: 1.0, color: "#2dd4bf", phase: 0.3 },
      { x: 192, y: 468, kind: "flower", scale: 1.0, color: "#d8b4fe", phase: 1.0 },
      { x: 294, y: 454, kind: "fern", scale: 0.92, color: "#38bdf8", phase: 1.6 },
      { x: 468, y: 214, kind: "flower", scale: 0.92, color: "#f472b6", phase: 2.3 },
      { x: 536, y: 474, kind: "flower", scale: 1.02, color: "#5eead4", phase: 3.1 },
      { x: 668, y: 458, kind: "fern", scale: 1.05, color: "#2dd4bf", phase: 3.9 },
      { x: 774, y: 476, kind: "flower", scale: 0.96, color: "#f6d365", phase: 4.6 },
      { x: 834, y: 228, kind: "flower", scale: 0.92, color: "#c084fc", phase: 5.1 },
    ],
  },
};

const DROPLET_LAYOUTS = {
  1: [
    { x: 270, y: 245 },
    { x: 355, y: 375 },
    { x: 485, y: 215 },
    { x: 615, y: 345 },
    { x: 745, y: 235 },
    { x: 825, y: 390 },
  ],
  2: [
    { x: 240, y: 200 },
    { x: 275, y: 395 },
    { x: 395, y: 285 },
    { x: 480, y: 175 },
    { x: 525, y: 415 },
    { x: 635, y: 255 },
    { x: 715, y: 385 },
    { x: 810, y: 205 },
    { x: 845, y: 365 },
  ],
};

const OBSTACLE_LAYOUTS = {
  1: [
    { x: 185, y: 155, width: 110, height: 26, type: "fence" },
    { x: 215, y: 395, width: 72, height: 52, type: "rock" },
    { x: 375, y: 245, width: 68, height: 48, type: "bush" },
    { x: 485, y: 395, width: 54, height: 58, type: "trunk" },
    { x: 585, y: 205, width: 105, height: 28, type: "wall" },
    { x: 745, y: 310, width: 68, height: 48, type: "rock" },
  ],
  2: [
    { x: 130, y: 170, width: 28, height: 95, type: "wall" },
    { x: 165, y: 390, width: 64, height: 48, type: "bush" },
    { x: 290, y: 245, width: 26, height: 105, type: "fence" },
    { x: 375, y: 145, width: 70, height: 50, type: "rock" },
    { x: 425, y: 375, width: 56, height: 60, type: "trunk" },
    { x: 510, y: 255, width: 82, height: 28, type: "wall" },
    { x: 615, y: 390, width: 60, height: 48, type: "bush" },
    { x: 695, y: 185, width: 72, height: 26, type: "fence" },
    { x: 765, y: 295, width: 66, height: 48, type: "rock" },
  ],
};

const PLANT_LAYOUTS = {
  1: [
    { x: 295, y: 315, type: "lotus", name: "Moon Lotus", energyCost: 1, scoreValue: 100 },
    { x: 540, y: 280, type: "fern", name: "Starlight Fern", energyCost: 1, scoreValue: 100 },
    { x: 685, y: 415, type: "blossom", name: "Crystal Blossom", energyCost: 1, scoreValue: 100 },
  ],
  2: [
    { x: 215, y: 295, type: "lotus", name: "Moon Lotus", energyCost: 1, scoreValue: 120 },
    { x: 355, y: 435, type: "fern", name: "Starlight Fern", energyCost: 1, scoreValue: 120 },
    { x: 465, y: 285, type: "blossom", name: "Crystal Blossom", energyCost: 1, scoreValue: 120 },
    { x: 675, y: 315, type: "lotus", name: "Twilight Lotus", energyCost: 1, scoreValue: 120 },
    { x: 865, y: 265, type: "blossom", name: "Aurora Blossom", energyCost: 1, scoreValue: 120 },
  ],
};

const PUZZLE_LAYOUTS = {
  1: {
    bonusScore: 150,
    crystals: [
      { x: 165, y: 225, color: "#7ef2c2", label: "1" },
      { x: 645, y: 455, color: "#f6d365", label: "2" },
    ],
  },
  2: {
    bonusScore: 200,
    crystals: [
      { x: 205, y: 145, color: "#7ef2c2", label: "1" },
      { x: 565, y: 455, color: "#f6d365", label: "2" },
      { x: 865, y: 145, color: "#d8b4fe", label: "3" },
    ],
  },
};

const MOVING_BLOCKER_LAYOUTS = {
  1: [],
  2: [
    {
      x: 245,
      y: 165,
      width: 56,
      height: 28,
      startX: 245,
      endX: 335,
      startY: 165,
      endY: 165,
      speed: 55,
    },
    {
      x: 595,
      y: 235,
      width: 28,
      height: 56,
      startX: 595,
      endX: 595,
      startY: 205,
      endY: 315,
      speed: 62,
    },
  ],
};

const THORN_WISP_LAYOUTS = {
  1: [],
  2: [
    {
      x: 340,
      y: 230,
      radius: 15,
      startX: 340,
      endX: 485,
      startY: 230,
      endY: 230,
      speed: 88,
    },
    {
      x: 720,
      y: 235,
      radius: 15,
      startX: 720,
      endX: 720,
      startY: 215,
      endY: 365,
      speed: 82,
    },
  ],
};

const game = {
  canvas: null,
  ctx: null,
  state: GAME_STATES.TITLE,
  currentLevel: 1,
  selectedLevel: 1,
  unlockedLevel: 1,
  bestScore: 0,
  score: 0,
  scoreBreakdown: {
    droplets: 0,
    restoration: 0,
    bloom: 0,
    puzzle: 0,
    timeBonus: 0,
  },
  magicEnergy: 0,
  plantsRestored: 0,
  totalPlants: LEVEL_DEFINITIONS[1].totalPlants,
  timeRemaining: null,
  elapsedTime: 0,
  lastTimestamp: 0,
  animationFrameId: null,
  ambientSparkles: [],
  player: null,
  obstacles: [],
  movingBlockers: [],
  thornWisps: [],
  plants: [],
  puzzle: null,
  droplets: [],
  goldenFirefly: null,
  magicBursts: [],
  flightParticles: [],
  floatingEffects: [],
  instructionsOpen: false,
  touchControlsEnabled: false,
  muted: false,
  audioCtx: null,
  lastStatusNote: "",
};

const ui = {};

const input = {
  up: false,
  down: false,
  left: false,
  right: false,
  interact: false,
};

/**
 * Reset all directional and action inputs so overlays never leave keys stuck.
 */
function resetInputState() {
  input.up = false;
  input.down = false;
  input.left = false;
  input.right = false;
  input.interact = false;

  const pressedControls = document.querySelectorAll(".dpad-btn.is-pressed, .interact-btn.is-pressed");
  for (let i = 0; i < pressedControls.length; i += 1) {
    pressedControls[i].classList.remove("is-pressed");
  }
}

/**
 * Release focus from UI buttons when entering gameplay so Spacebar casts magic.
 */
function releaseButtonFocus() {
  if (
    typeof document !== "undefined" &&
    document.activeElement &&
    typeof document.activeElement.blur === "function"
  ) {
    document.activeElement.blur();
  }
}

/**
 * Cache all interface DOM elements safely.
 */
function cacheDOMElements() {
  const ids = [
    "hudBar",
    "hudLevelValue",
    "hudScoreValue",
    "hudPlantsValue",
    "hudEnergyValue",
    "hudPuzzleValue",
    "hudTimerValue",
    "muteBtn",
    "touchToggleBtn",
    "pauseBtn",
    "restartBtn",
    "titleScreen",
    "selectLevel1Btn",
    "selectLevel2Btn",
    "titleBestScore",
    "startGameBtn",
    "instructionsBtn",
    "instructionsPanel",
    "closeInstructionsBtn",
    "pauseScreen",
    "resumeBtn",
    "pauseRestartBtn",
    "pauseMenuBtn",
    "levelCompleteScreen",
    "levelCompleteTitle",
    "levelCompleteMessage",
    "completeScoreValue",
    "completePlantsValue",
    "completeDropletsValue",
    "completePuzzleValue",
    "completeTimeValue",
    "completeScoreBreakdown",
    "nextLevelBtn",
    "completeReplayBtn",
    "completeMenuBtn",
    "gameOverScreen",
    "gameOverMessage",
    "gameOverScoreValue",
    "gameOverPlantsValue",
    "gameOverDropletsValue",
    "gameOverPuzzleValue",
    "playAgainBtn",
    "gameOverMenuBtn",
    "mobileControls",
    "mobileInteractBtn",
  ];

  for (let i = 0; i < ids.length; i += 1) {
    const id = ids[i];
    ui[id] = document.getElementById(id);
  }
}

/**
 * Toggle visibility class on a UI panel safely.
 */
function setElementVisible(el, visible) {
  if (!el) return;
  el.classList.toggle("is-hidden", !visible);
}

/**
 * Format seconds as MM:SS, or return Relaxed when no timer applies.
 */
function formatTime(seconds) {
  if (seconds === null || seconds === undefined) {
    return "Relaxed";
  }
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Synchronize HUD values and screen overlays with current game state.
 */
function syncUI() {
  const inSession =
    game.state === GAME_STATES.PLAYING ||
    game.state === GAME_STATES.PAUSED ||
    game.state === GAME_STATES.LEVEL_COMPLETE ||
    game.state === GAME_STATES.GAME_OVER;

  setElementVisible(ui.hudBar, inSession);
  setElementVisible(ui.titleScreen, game.state === GAME_STATES.TITLE);
  setElementVisible(ui.instructionsPanel, game.instructionsOpen);
  setElementVisible(ui.pauseScreen, game.state === GAME_STATES.PAUSED);
  setElementVisible(
    ui.levelCompleteScreen,
    game.state === GAME_STATES.LEVEL_COMPLETE
  );
  setElementVisible(ui.gameOverScreen, game.state === GAME_STATES.GAME_OVER);
  setElementVisible(
    ui.mobileControls,
    game.state === GAME_STATES.PLAYING && game.touchControlsEnabled
  );

  if (ui.hudLevelValue) {
    ui.hudLevelValue.textContent = String(game.currentLevel);
  }
  if (ui.hudScoreValue) {
    ui.hudScoreValue.textContent = String(game.score);
  }
  if (ui.titleBestScore) {
    ui.titleBestScore.textContent = `Best Score: ${game.bestScore}`;
  }
  if (ui.hudPlantsValue) {
    ui.hudPlantsValue.textContent = `${game.plantsRestored} / ${game.totalPlants}`;
  }
  if (ui.hudEnergyValue) {
    ui.hudEnergyValue.textContent = String(game.magicEnergy);
  }
  if (ui.hudPuzzleValue && game.puzzle) {
    ui.hudPuzzleValue.textContent = game.puzzle.completed
      ? "Solved!"
      : `${game.puzzle.nextIndex} / ${game.puzzle.crystals.length}`;
  }
  if (ui.hudTimerValue) {
    ui.hudTimerValue.textContent = formatTime(game.timeRemaining);
    const isLowTime =
      game.timeRemaining !== null &&
      game.timeRemaining > 0 &&
      game.timeRemaining <= 15;
    ui.hudTimerValue.classList.toggle("is-low-time", isLowTime);
  }
  if (ui.pauseBtn) {
    ui.pauseBtn.textContent =
      game.state === GAME_STATES.PAUSED ? "Resume" : "Pause";
  }
  if (ui.muteBtn) {
    ui.muteBtn.textContent = game.muted ? "Muted" : "Sound";
  }
  if (ui.mobileInteractBtn) {
    const nearPlant =
      game.state === GAME_STATES.PLAYING ? findNearestDamagedPlant() : null;
    const nearCrystal =
      game.state === GAME_STATES.PLAYING ? findNearestCrystal() : null;
    const canAct = Boolean(nearPlant || nearCrystal);
    ui.mobileInteractBtn.classList.toggle("is-ready", canAct);
    ui.mobileInteractBtn.textContent = nearPlant
      ? "Restore"
      : nearCrystal
      ? "Crystal"
      : "Magic";
  }

  if (ui.completeScoreValue) {
    ui.completeScoreValue.textContent = String(game.score);
  }
  if (ui.completePlantsValue) {
    ui.completePlantsValue.textContent = `${game.plantsRestored} / ${game.totalPlants}`;
  }
  if (ui.completeDropletsValue) {
    const collectedDroplets = game.droplets.filter((d) => d.collected).length;
    ui.completeDropletsValue.textContent = `${collectedDroplets} / ${game.droplets.length}`;
  }
  if (ui.completePuzzleValue) {
    const totalCrystals = game.puzzle ? game.puzzle.crystals.length : 0;
    ui.completePuzzleValue.textContent =
      game.puzzle && game.puzzle.completed
        ? `Solved (${totalCrystals}/${totalCrystals})`
        : `${game.puzzle ? game.puzzle.nextIndex : 0}/${totalCrystals}`;
  }
  if (ui.completeTimeValue) {
    ui.completeTimeValue.textContent = formatTime(game.timeRemaining);
  }
  if (ui.completeScoreBreakdown) {
    const b = game.scoreBreakdown;
    const parts = [
      `Droplets +${b.droplets}`,
      `Plants +${b.restoration}`,
      `Bloom +${b.bloom}`,
      `Puzzle +${b.puzzle}`,
    ];
    if (b.timeBonus > 0) {
      parts.push(`Time +${b.timeBonus}`);
    }
    ui.completeScoreBreakdown.textContent = parts.join(" • ");
  }
  const hasNext = Boolean(LEVEL_DEFINITIONS[game.currentLevel + 1]);
  if (ui.levelCompleteTitle) {
    ui.levelCompleteTitle.textContent = hasNext
      ? "Garden Restored!"
      : "Enchanted Victory!";
  }
  if (ui.levelCompleteMessage) {
    ui.levelCompleteMessage.textContent = hasNext
      ? "Every magical plant is glowing with life again."
      : "You rescued all magical plants across the entire fairy garden!";
  }
  if (ui.nextLevelBtn) {
    setElementVisible(ui.nextLevelBtn, hasNext);
  }

  if (ui.gameOverScoreValue) {
    ui.gameOverScoreValue.textContent = String(game.score);
  }
  if (ui.gameOverPlantsValue) {
    ui.gameOverPlantsValue.textContent = `${game.plantsRestored} / ${game.totalPlants}`;
  }
  if (ui.gameOverDropletsValue) {
    const collectedDroplets = game.droplets.filter((d) => d.collected).length;
    ui.gameOverDropletsValue.textContent = `${collectedDroplets} / ${game.droplets.length}`;
  }
  if (ui.gameOverPuzzleValue) {
    const totalCrystals = game.puzzle ? game.puzzle.crystals.length : 0;
    ui.gameOverPuzzleValue.textContent =
      game.puzzle && game.puzzle.completed
        ? `Solved (${totalCrystals}/${totalCrystals})`
        : `${game.puzzle ? game.puzzle.nextIndex : 0} / ${totalCrystals}`;
  }
}

/**
 * Load and save best score safely via localStorage.
 */
function loadBestScore() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = Number(window.localStorage.getItem("fairyGardenBestScore") || 0);
      if (Number.isFinite(saved) && saved > 0) {
        game.bestScore = saved;
      }
    }
  } catch (_err) {
    // Ignore storage errors
  }
}

function updateBestScore() {
  if (game.score <= game.bestScore) return;
  game.bestScore = game.score;
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem("fairyGardenBestScore", String(game.bestScore));
    }
  } catch (_err) {
    // Ignore storage errors
  }
}

/**
 * Select a level on the title screen before starting.
 */
function selectLevel(levelNumber) {
  if (!LEVEL_DEFINITIONS[levelNumber]) return;
  game.selectedLevel = levelNumber;

  const levelButtons = [
    { btn: ui.selectLevel1Btn, id: 1 },
    { btn: ui.selectLevel2Btn, id: 2 },
  ];

  for (let i = 0; i < levelButtons.length; i += 1) {
    const item = levelButtons[i];
    if (!item.btn) continue;
    const isSelected = item.id === levelNumber;
    item.btn.classList.toggle("is-selected", isSelected);
    item.btn.setAttribute("aria-pressed", String(isSelected));
  }
}

/**
 * Create the playable fairy character at the starting glade position.
 */
function createFairyPlayer() {
  return {
    x: 160,
    y: 315,
    radius: CONFIG.PLAYER_RADIUS,
    halfWidth: CONFIG.PLAYER_HITBOX_HALF_W,
    halfHeight: CONFIG.PLAYER_HITBOX_HALF_H,
    speed: CONFIG.PLAYER_SPEED,
    facing: 1,
    wingPhase: 0,
    trailTimer: 0,
    castCooldown: 0,
    hitCooldown: 0,
    isMoving: false,
  };
}

/**
 * Spawn a glowing pixie-dust particle for fairy flight or wand casts.
 */
function spawnFlightSparkle(x, y, options = {}) {
  if (game.flightParticles.length >= CONFIG.MAX_FLIGHT_PARTICLES) {
    game.flightParticles.shift();
  }

  const palette = ["#7ef2c2", "#f6d365", "#d8b4fe", "#99f6e4"];
  const color =
    options.color || palette[Math.floor(Math.random() * palette.length)];

  game.flightParticles.push({
    x,
    y,
    vx: options.vx !== undefined ? options.vx : (Math.random() - 0.5) * 28,
    vy: options.vy !== undefined ? options.vy : -12 - Math.random() * 18,
    size: options.size !== undefined ? options.size : 1.8 + Math.random() * 2.2,
    age: 0,
    duration: options.duration !== undefined ? options.duration : 0.48 + Math.random() * 0.25,
    color,
    twinkle: Math.random() * Math.PI * 2,
  });
}

/**
 * Spawn a brief sparkle ring and pixie-dust motes when the fairy uses magic.
 */
function spawnMagicBurst(x, y, options = {}) {
  game.magicBursts.push({
    x,
    y,
    age: 0,
    duration: options.duration || 0.45,
    maxRadius: options.maxRadius || 46,
    strokeRgb: options.strokeRgb || "246, 211, 101",
    fillRgb: options.fillRgb || "126, 242, 194",
  });

  const count = options.particleCount || 8;
  for (let i = 0; i < count; i += 1) {
    const angle = (i * Math.PI * 2) / count + Math.random() * 0.35;
    const speed = 35 + Math.random() * 32;
    spawnFlightSparkle(x, y, {
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 2.2 + Math.random() * 1.8,
      duration: 0.45 + Math.random() * 0.2,
      color: options.particleColor,
    });
  }
}

/**
 * Spawn floating score or status text that rises and fades smoothly.
 */
function spawnFloatingEffect(x, y, text, color = "#67e8f9") {
  game.floatingEffects.push({
    x,
    y,
    text,
    color,
    age: 0,
    duration: 0.9,
  });
}

/**
 * Trigger aqua ripple, sparkle burst, and floating score popup on droplet pickup.
 */
function spawnDropletCollectEffect(droplet) {
  spawnMagicBurst(droplet.x, droplet.y, {
    duration: 0.5,
    maxRadius: 38,
    strokeRgb: "103, 232, 249",
    fillRgb: "56, 189, 248",
    particleCount: 10,
    particleColor: "#67e8f9",
  });
  spawnFloatingEffect(
    droplet.x,
    droplet.y - 12,
    `+${droplet.energyValue} Energy  +${droplet.scoreValue}`,
    "#a5f3fc"
  );
}

/**
 * Build collectible water droplets for a level.
 */
function createLevelDroplets(levelNumber) {
  const layout = DROPLET_LAYOUTS[levelNumber] || DROPLET_LAYOUTS[1];
  const droplets = [];
  for (let i = 0; i < layout.length; i += 1) {
    droplets.push({
      id: i + 1,
      x: layout[i].x,
      y: layout[i].y,
      radius: CONFIG.DROPLET_RADIUS,
      energyValue: 1,
      scoreValue: 25,
      phase: i * 0.9,
      collected: false,
    });
  }
  return droplets;
}

/**
 * Build solid garden obstacles for a level.
 */
function createLevelObstacles(levelNumber) {
  const layout = OBSTACLE_LAYOUTS[levelNumber] || OBSTACLE_LAYOUTS[1];
  const obstacles = [];
  for (let i = 0; i < layout.length; i += 1) {
    obstacles.push({
      id: i + 1,
      x: layout[i].x,
      y: layout[i].y,
      width: layout[i].width,
      height: layout[i].height,
      type: layout[i].type,
      solid: true,
    });
  }
  return obstacles;
}

/**
 * Build damaged magical plants for a level.
 */
function createLevelPlants(levelNumber) {
  const layout = PLANT_LAYOUTS[levelNumber] || PLANT_LAYOUTS[1];
  const plants = [];
  for (let i = 0; i < layout.length; i += 1) {
    const item = layout[i];
    plants.push({
      id: i + 1,
      x: item.x,
      y: item.y,
      radius: CONFIG.PLANT_RADIUS,
      type: item.type,
      name: item.name,
      energyCost: item.energyCost,
      scoreValue: item.scoreValue,
      bloomBonus: 50,
      restored: false,
      restoreProgress: 0,
      bloomState: BLOOM_STATES.DORMANT,
      bloomProgress: 0,
      bloomRewarded: false,
      bloomSparkleTimer: 0,
      phase: i * 1.1,
    });
  }
  return plants;
}

/**
 * Build the crystal sequence puzzle for a level.
 */
function createLevelPuzzle(levelNumber) {
  const def = PUZZLE_LAYOUTS[levelNumber] || PUZZLE_LAYOUTS[1];
  const crystals = [];
  for (let i = 0; i < def.crystals.length; i += 1) {
    const c = def.crystals[i];
    crystals.push({
      id: i + 1,
      x: c.x,
      y: c.y,
      color: c.color,
      label: c.label,
      activated: false,
      phase: i * 1.3,
    });
  }
  return {
    crystals,
    nextIndex: 0,
    completed: false,
    rewarded: false,
    bonusScore: def.bonusScore,
  };
}

/**
 * Build moving blockers for Level 2 (empty in Level 1).
 */
function createLevelMovingBlockers(levelNumber) {
  const layout = MOVING_BLOCKER_LAYOUTS[levelNumber] || [];
  const blockers = [];
  for (let i = 0; i < layout.length; i += 1) {
    const b = layout[i];
    blockers.push({
      id: i + 1,
      x: b.x,
      y: b.y,
      width: b.width,
      height: b.height,
      startX: b.startX,
      endX: b.endX,
      startY: b.startY,
      endY: b.endY,
      speed: b.speed,
      dir: 1,
      solid: true,
    });
  }
  return blockers;
}

/**
 * Build patrolling thorn-wisp enemies for Level 2 (empty in Level 1).
 */
function createLevelThornWisps(levelNumber) {
  const layout = THORN_WISP_LAYOUTS[levelNumber] || [];
  const wisps = [];
  for (let i = 0; i < layout.length; i += 1) {
    const w = layout[i];
    wisps.push({
      id: i + 1,
      x: w.x,
      y: w.y,
      radius: w.radius,
      startX: w.startX,
      endX: w.endX,
      startY: w.startY,
      endY: w.endY,
      speed: w.speed,
      dir: 1,
      phase: i * 1.7,
    });
  }
  return wisps;
}

/**
 * Create a rare drifting golden firefly that grants bonus energy and score.
 */
function createGoldenFirefly() {
  return {
    x: 480,
    y: 125,
    baseY: 125,
    radius: 11,
    active: true,
    respawnTimer: 0,
    phase: 0,
  };
}

/**
 * Start or restart a given level.
 * @param {number} levelNumber
 * @param {object} options
 */
function startLevel(levelNumber, options = {}) {
  const def = LEVEL_DEFINITIONS[levelNumber] || LEVEL_DEFINITIONS[1];
  game.currentLevel = def.id;
  game.selectedLevel = def.id;
  game.score = options.preserveScore ? game.score : 0;
  game.scoreBreakdown = {
    droplets: 0,
    restoration: 0,
    bloom: 0,
    puzzle: 0,
    timeBonus: 0,
  };
  game.magicEnergy = 0;
  game.plantsRestored = 0;
  game.totalPlants = def.totalPlants;
  game.timeRemaining = def.timeLimit;
  game.player = createFairyPlayer();
  game.obstacles = createLevelObstacles(def.id);
  game.movingBlockers = createLevelMovingBlockers(def.id);
  game.thornWisps = createLevelThornWisps(def.id);
  game.plants = createLevelPlants(def.id);
  game.puzzle = createLevelPuzzle(def.id);
  game.droplets = createLevelDroplets(def.id);
  game.goldenFirefly = createGoldenFirefly();
  game.magicBursts = [];
  game.flightParticles = [];
  game.floatingEffects = [];
  game.instructionsOpen = false;
  game.state = GAME_STATES.PLAYING;
  game.lastStatusNote = `Level ${def.id}: ${def.name}`;
  resetInputState();
  releaseButtonFocus();
  syncUI();
}

/**
 * Return to the main title screen.
 */
function returnToTitle() {
  game.state = GAME_STATES.TITLE;
  game.instructionsOpen = false;
  game.obstacles = [];
  game.movingBlockers = [];
  game.thornWisps = [];
  game.plants = [];
  game.puzzle = null;
  game.droplets = [];
  game.goldenFirefly = null;
  game.flightParticles = [];
  game.magicBursts = [];
  game.floatingEffects = [];
  resetInputState();
  selectLevel(game.selectedLevel);
  syncUI();
}

/**
 * Toggle between playing and paused states.
 */
function togglePause() {
  if (game.state === GAME_STATES.PLAYING) {
    game.state = GAME_STATES.PAUSED;
    resetInputState();
    syncUI();
  } else if (game.state === GAME_STATES.PAUSED) {
    game.state = GAME_STATES.PLAYING;
    releaseButtonFocus();
    syncUI();
  }
}

/**
 * Show or hide the instructions modal.
 */
function setInstructionsOpen(isOpen) {
  game.instructionsOpen = Boolean(isOpen);
  syncUI();
}

/**
 * Synthesize lightweight Web Audio chimes without external audio files.
 */
function playSoundEffect(type) {
  if (game.muted || typeof window === "undefined") return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  try {
    if (!game.audioCtx) {
      game.audioCtx = new AudioCtx();
    }
    const ctx = game.audioCtx;
    if (ctx.state === "suspended" && typeof ctx.resume === "function") {
      ctx.resume();
    }

    const presets = {
      droplet: [660, 880],
      restore: [523, 659, 784],
      bloom: [880, 1175],
      crystal: [740, 988],
      error: [220, 165],
      hit: [190, 120],
      win: [523, 659, 784, 1046],
      lose: [392, 330, 262],
    };
    const notes = presets[type] || [523];
    const now = ctx.currentTime;

    for (let i = 0; i < notes.length; i += 1) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === "error" || type === "hit" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(notes[i], now + i * 0.065);
      gain.gain.setValueAtTime(0.06, now + i * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.15);
    }
  } catch (_err) {
    // Ignore audio errors in restricted environments
  }
}

/**
 * Toggle sound effects mute state.
 */
function toggleMute() {
  game.muted = !game.muted;
  releaseButtonFocus();
  syncUI();
}

/**
 * Toggle mobile touch controls visibility during gameplay.
 */
function toggleTouchControls() {
  game.touchControlsEnabled = !game.touchControlsEnabled;
  releaseButtonFocus();
  syncUI();
}

/**
 * Bind all button, touch, and keyboard interactions.
 */
function bindUIEvents() {
  if (ui.selectLevel1Btn) {
    ui.selectLevel1Btn.addEventListener("click", () => selectLevel(1));
  }
  if (ui.selectLevel2Btn) {
    ui.selectLevel2Btn.addEventListener("click", () => selectLevel(2));
  }
  if (ui.startGameBtn) {
    ui.startGameBtn.addEventListener("click", () => startLevel(game.selectedLevel));
  }
  if (ui.instructionsBtn) {
    ui.instructionsBtn.addEventListener("click", () => setInstructionsOpen(true));
  }
  if (ui.closeInstructionsBtn) {
    ui.closeInstructionsBtn.addEventListener("click", () => setInstructionsOpen(false));
  }

  if (ui.pauseBtn) {
    ui.pauseBtn.addEventListener("click", togglePause);
  }
  if (ui.resumeBtn) {
    ui.resumeBtn.addEventListener("click", togglePause);
  }
  if (ui.restartBtn) {
    ui.restartBtn.addEventListener("click", () => startLevel(game.currentLevel));
  }
  if (ui.pauseRestartBtn) {
    ui.pauseRestartBtn.addEventListener("click", () => startLevel(game.currentLevel));
  }
  if (ui.pauseMenuBtn) {
    ui.pauseMenuBtn.addEventListener("click", returnToTitle);
  }

  if (ui.nextLevelBtn) {
    ui.nextLevelBtn.addEventListener("click", () => {
      const nextId = game.currentLevel + 1;
      if (LEVEL_DEFINITIONS[nextId]) {
        startLevel(nextId, { preserveScore: true });
      }
    });
  }
  if (ui.completeReplayBtn) {
    ui.completeReplayBtn.addEventListener("click", () => startLevel(game.currentLevel));
  }
  if (ui.completeMenuBtn) {
    ui.completeMenuBtn.addEventListener("click", returnToTitle);
  }

  if (ui.playAgainBtn) {
    ui.playAgainBtn.addEventListener("click", () => startLevel(game.currentLevel));
  }
  if (ui.gameOverMenuBtn) {
    ui.gameOverMenuBtn.addEventListener("click", returnToTitle);
  }

  if (ui.muteBtn) {
    ui.muteBtn.addEventListener("click", toggleMute);
  }
  if (ui.touchToggleBtn) {
    ui.touchToggleBtn.addEventListener("click", toggleTouchControls);
  }

  // Bind mobile D-pad buttons for press/release tracking
  const dpadButtons = document.querySelectorAll(".dpad-btn[data-dir]");
  for (let i = 0; i < dpadButtons.length; i += 1) {
    const btn = dpadButtons[i];
    const dir = btn.getAttribute("data-dir");
    if (!dir || !(dir in input)) continue;

    const press = (event) => {
      event.preventDefault();
      input[dir] = true;
      btn.classList.add("is-pressed");
    };
    const release = () => {
      input[dir] = false;
      btn.classList.remove("is-pressed");
    };

    btn.addEventListener("pointerdown", press);
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointerleave", release);
    btn.addEventListener("pointercancel", release);
  }

  if (ui.mobileInteractBtn) {
    const pressInteract = (event) => {
      event.preventDefault();
      input.interact = true;
      ui.mobileInteractBtn.classList.add("is-pressed");
    };
    const releaseInteract = () => {
      input.interact = false;
      ui.mobileInteractBtn.classList.remove("is-pressed");
    };

    ui.mobileInteractBtn.addEventListener("pointerdown", pressInteract);
    ui.mobileInteractBtn.addEventListener("pointerup", releaseInteract);
    ui.mobileInteractBtn.addEventListener("pointerleave", releaseInteract);
    ui.mobileInteractBtn.addEventListener("pointercancel", releaseInteract);
  }

  const keyDirectionMap = {
    ArrowUp: "up",
    w: "up",
    W: "up",
    ArrowDown: "down",
    s: "down",
    S: "down",
    ArrowLeft: "left",
    a: "left",
    A: "left",
    ArrowRight: "right",
    d: "right",
    D: "right",
  };

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && game.instructionsOpen) {
      setInstructionsOpen(false);
      return;
    }

    if (
      (event.key === "p" || event.key === "P") &&
      (game.state === GAME_STATES.PLAYING || game.state === GAME_STATES.PAUSED)
    ) {
      event.preventDefault();
      togglePause();
      return;
    }

    if (game.state !== GAME_STATES.PLAYING) {
      return;
    }

    const dir = keyDirectionMap[event.key];
    if (dir) {
      event.preventDefault();
      input[dir] = true;
    } else if (event.code === "Space" || event.key === " ") {
      event.preventDefault();
      input.interact = true;
    }
  });

  window.addEventListener("keyup", (event) => {
    const dir = keyDirectionMap[event.key];
    if (dir) {
      input[dir] = false;
    } else if (event.code === "Space" || event.key === " ") {
      if (game.state === GAME_STATES.PLAYING) {
        event.preventDefault();
      }
      input.interact = false;
    }
  });

  window.addEventListener("blur", resetInputState);

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && game.state === GAME_STATES.PLAYING) {
        togglePause();
      }
    });
  }
}

/**
 * Create soft ambient fireflies/sparkles for the enchanted backdrop.
 */
function createAmbientSparkles(count) {
  const sparkles = [];
  for (let i = 0; i < count; i += 1) {
    sparkles.push({
      x: Math.random() * CONFIG.CANVAS_WIDTH,
      y: Math.random() * CONFIG.CANVAS_HEIGHT,
      radius: 1.5 + Math.random() * 2.5,
      speedY: -8 - Math.random() * 14,
      driftPhase: Math.random() * Math.PI * 2,
      alphaPhase: Math.random() * Math.PI * 2,
    });
  }
  return sparkles;
}

/**
 * Return the axis-aligned collision rectangle for the fairy player.
 */
function getPlayerBounds(player) {
  const halfW = player.halfWidth || CONFIG.PLAYER_HITBOX_HALF_W;
  const halfH = player.halfHeight || CONFIG.PLAYER_HITBOX_HALF_H;
  return {
    x: player.x - halfW,
    y: player.y - halfH,
    width: halfW * 2,
    height: halfH * 2,
  };
}

/**
 * Check whether two axis-aligned rectangles overlap.
 */
function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

/**
 * Clamp the fairy inside the playable garden area.
 */
function clampPlayerToGardenBounds(player) {
  const minX = CONFIG.PLAYFIELD_PADDING + player.radius;
  const maxX = CONFIG.CANVAS_WIDTH - CONFIG.PLAYFIELD_PADDING - player.radius;
  const minY = CONFIG.PLAYFIELD_TOP_MARGIN + player.radius;
  const maxY = CONFIG.CANVAS_HEIGHT - CONFIG.PLAYFIELD_PADDING - player.radius;

  player.x = Math.min(Math.max(player.x, minX), maxX);
  player.y = Math.min(Math.max(player.y, minY), maxY);
}

/**
 * Push the fairy out along the minimum overlap axis if overlapping any solid obstacle.
 */
function separateFromObstacles(player, obstacles) {
  if (!obstacles || !obstacles.length) return;
  const halfW = player.halfWidth || CONFIG.PLAYER_HITBOX_HALF_W;
  const halfH = player.halfHeight || CONFIG.PLAYER_HITBOX_HALF_H;

  for (let i = 0; i < obstacles.length; i += 1) {
    const obs = obstacles[i];
    if (!obs.solid) continue;

    const box = getPlayerBounds(player);
    if (!rectsOverlap(box, obs)) continue;

    const overlapLeft = box.x + box.width - obs.x;
    const overlapRight = obs.x + obs.width - box.x;
    const overlapTop = box.y + box.height - obs.y;
    const overlapBottom = obs.y + obs.height - box.y;
    const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

    if (minOverlap === overlapLeft) {
      player.x = obs.x - halfW;
    } else if (minOverlap === overlapRight) {
      player.x = obs.x + obs.width + halfW;
    } else if (minOverlap === overlapTop) {
      player.y = obs.y - halfH;
    } else {
      player.y = obs.y + obs.height + halfH;
    }
  }
}

/**
 * Move the fairy along X and Y independently and resolve solid obstacle collisions.
 */
function movePlayerWithCollisions(player, dx, dy, obstacles) {
  const halfW = player.halfWidth || CONFIG.PLAYER_HITBOX_HALF_W;
  const halfH = player.halfHeight || CONFIG.PLAYER_HITBOX_HALF_H;

  if (dx !== 0) {
    player.x += dx;
    clampPlayerToGardenBounds(player);

    for (let i = 0; i < obstacles.length; i += 1) {
      const obs = obstacles[i];
      if (!obs.solid) continue;
      if (rectsOverlap(getPlayerBounds(player), obs)) {
        if (dx > 0) {
          player.x = obs.x - halfW;
        } else {
          player.x = obs.x + obs.width + halfW;
        }
      }
    }
  }

  if (dy !== 0) {
    player.y += dy;
    clampPlayerToGardenBounds(player);

    for (let i = 0; i < obstacles.length; i += 1) {
      const obs = obstacles[i];
      if (!obs.solid) continue;
      if (rectsOverlap(getPlayerBounds(player), obs)) {
        if (dy > 0) {
          player.y = obs.y - halfH;
        } else {
          player.y = obs.y + obs.height + halfH;
        }
      }
    }
  }

  separateFromObstacles(player, obstacles);
  clampPlayerToGardenBounds(player);
}

/**
 * Update fairy player movement, collision resolution, bounds clamping, and magic pulse.
 * @param {number} dt
 */
function updatePlayer(dt) {
  const { player } = game;
  if (!player) return;

  let moveX = 0;
  let moveY = 0;

  if (input.left) moveX -= 1;
  if (input.right) moveX += 1;
  if (input.up) moveY -= 1;
  if (input.down) moveY += 1;

  if (moveX !== 0 && moveY !== 0) {
    moveX *= Math.SQRT1_2;
    moveY *= Math.SQRT1_2;
  }

  if (moveX !== 0) {
    player.facing = moveX > 0 ? 1 : -1;
  }

  const prevX = player.x;
  const prevY = player.y;
  const dx = moveX * player.speed * dt;
  const dy = moveY * player.speed * dt;

  const allSolidObstacles = game.obstacles.concat(game.movingBlockers);
  movePlayerWithCollisions(player, dx, dy, allSolidObstacles);

  const actualDx = player.x - prevX;
  const actualDy = player.y - prevY;
  player.isMoving = Math.abs(actualDx) > 0.01 || Math.abs(actualDy) > 0.01;

  const wingSpeed = player.isMoving ? 18 : 10;
  player.wingPhase += wingSpeed * dt;

  if (player.isMoving) {
    player.trailTimer += dt;
    while (player.trailTimer >= CONFIG.TRAIL_SPAWN_INTERVAL) {
      player.trailTimer -= CONFIG.TRAIL_SPAWN_INTERVAL;
      spawnFlightSparkle(
        player.x - player.facing * 12 + (Math.random() - 0.5) * 10,
        player.y + 4 + (Math.random() - 0.5) * 10,
        {
          vx: -moveX * 26 + (Math.random() - 0.5) * 16,
          vy: -moveY * 18 - 8 + (Math.random() - 0.5) * 14,
        }
      );
    }
  } else {
    player.trailTimer = 0;
  }

  if (player.castCooldown > 0) {
    player.castCooldown = Math.max(0, player.castCooldown - dt);
  }
  if (player.hitCooldown > 0) {
    player.hitCooldown = Math.max(0, player.hitCooldown - dt);
  }

  if (input.interact && player.castCooldown === 0) {
    spawnMagicBurst(player.x + player.facing * 20, player.y - 4);
    const restored = tryRestoreNearbyPlant();
    if (!restored) {
      tryActivatePuzzleCrystal();
    }
    player.castCooldown = 0.28;
  }
}

/**
 * Find the closest crystal in the level's sequence puzzle within interaction range.
 */
function findNearestCrystal() {
  const { player, puzzle } = game;
  if (!player || !puzzle || puzzle.completed) return null;

  let nearest = null;
  let nearestDistSq = CONFIG.CRYSTAL_INTERACT_RADIUS * CONFIG.CRYSTAL_INTERACT_RADIUS;

  for (let i = 0; i < puzzle.crystals.length; i += 1) {
    const crystal = puzzle.crystals[i];
    if (crystal.activated) continue;

    const dx = player.x - crystal.x;
    const dy = player.y - crystal.y;
    const distSq = dx * dx + dy * dy;
    if (distSq <= nearestDistSq) {
      nearestDistSq = distSq;
      nearest = crystal;
    }
  }

  return nearest;
}

/**
 * Attempt to activate the nearest crystal in sequence (1 -> 2 -> ...).
 */
function tryActivatePuzzleCrystal() {
  const { puzzle } = game;
  if (!puzzle || puzzle.completed) return false;

  const crystal = findNearestCrystal();
  if (!crystal) return false;

  const expectedCrystal = puzzle.crystals[puzzle.nextIndex];
  if (crystal.id === expectedCrystal.id) {
    crystal.activated = true;
    puzzle.nextIndex += 1;
    game.score += 50;
    game.scoreBreakdown.puzzle += 50;
    playSoundEffect("crystal");

    spawnMagicBurst(crystal.x, crystal.y, {
      duration: 0.5,
      maxRadius: 42,
      strokeRgb: "216, 180, 254",
      fillRgb: "126, 242, 194",
      particleCount: 10,
      particleColor: crystal.color,
    });
    spawnFloatingEffect(
      crystal.x,
      crystal.y - 24,
      `+50 Crystal #${crystal.label}!`,
      crystal.color
    );

    if (puzzle.nextIndex >= puzzle.crystals.length) {
      puzzle.completed = true;
      if (!puzzle.rewarded) {
        puzzle.rewarded = true;
        game.score += puzzle.bonusScore;
        game.scoreBreakdown.puzzle += puzzle.bonusScore;
        spawnFloatingEffect(
          crystal.x,
          crystal.y - 44,
          `+${puzzle.bonusScore} Puzzle Solved!`,
          "#f6d365"
        );
      }
    }

    syncUI();
    return true;
  }

  // Wrong order: reset sequence and give clear feedback
  for (let i = 0; i < puzzle.crystals.length; i += 1) {
    puzzle.crystals[i].activated = false;
  }
  puzzle.nextIndex = 0;
  playSoundEffect("error");
  spawnFloatingEffect(
    crystal.x,
    crystal.y - 24,
    `Wrong order! Need #${puzzle.crystals[0].label}`,
    "#fda4af"
  );
  syncUI();
  return false;
}

/**
 * Check if all level objectives (plants restored + puzzle solved) are complete.
 */
function checkLevelObjectives() {
  if (game.state !== GAME_STATES.PLAYING) return;
  const allPlantsRestored = game.plantsRestored >= game.totalPlants;
  const puzzleSolved = !game.puzzle || game.puzzle.completed;

  if (allPlantsRestored && puzzleSolved) {
    if (game.timeRemaining !== null && game.timeRemaining > 0) {
      const timeBonus = Math.ceil(game.timeRemaining) * 5;
      game.score += timeBonus;
      game.scoreBreakdown.timeBonus += timeBonus;
    }
    game.unlockedLevel = Math.max(game.unlockedLevel, game.currentLevel + 1);
    game.state = GAME_STATES.LEVEL_COMPLETE;
    updateBestScore();
    playSoundEffect("win");
    resetInputState();
    syncUI();
  }
}

/**
 * Find the closest damaged (unrestored) plant within interaction range.
 */
function findNearestDamagedPlant() {
  const { player, plants } = game;
  if (!player || !plants.length) return null;

  let nearest = null;
  let nearestDistSq = CONFIG.PLANT_INTERACT_RADIUS * CONFIG.PLANT_INTERACT_RADIUS;

  for (let i = 0; i < plants.length; i += 1) {
    const plant = plants[i];
    if (plant.restored) continue;

    const dx = player.x - plant.x;
    const dy = player.y - plant.y;
    const distSq = dx * dx + dy * dy;
    if (distSq <= nearestDistSq) {
      nearestDistSq = distSq;
      nearest = plant;
    }
  }

  return nearest;
}

/**
 * Attempt to restore the nearest damaged plant using collected magic energy.
 */
function tryRestoreNearbyPlant() {
  const plant = findNearestDamagedPlant();
  if (!plant || plant.restored) return false;

  if (game.magicEnergy < plant.energyCost) {
    spawnFloatingEffect(
      plant.x,
      plant.y - 24,
      `Need ${plant.energyCost} Energy!`,
      "#fda4af"
    );
    return false;
  }

  plant.restored = true;
  plant.bloomState = BLOOM_STATES.BLOOMING;
  plant.bloomProgress = 0;
  plant.bloomSparkleTimer = 0;
  game.magicEnergy -= plant.energyCost;
  game.plantsRestored += 1;
  game.score += plant.scoreValue;
  game.scoreBreakdown.restoration += plant.scoreValue;
  playSoundEffect("restore");

  spawnMagicBurst(plant.x, plant.y - 6, {
    duration: 0.65,
    maxRadius: 56,
    strokeRgb: "126, 242, 194",
    fillRgb: "246, 211, 101",
    particleCount: 14,
    particleColor: "#f6d365",
  });
  spawnFloatingEffect(
    plant.x,
    plant.y - 28,
    `+${plant.scoreValue} Restored!`,
    "#7ef2c2"
  );
  syncUI();
  return true;
}

/**
 * Smoothly animate plant recovery, petal blooming, and one-time bloom scoring.
 * @param {number} dt
 */
function updatePlants(dt) {
  let scoreUpdated = false;

  for (let i = 0; i < game.plants.length; i += 1) {
    const plant = game.plants[i];
    if (!plant.restored) continue;

    if (plant.restoreProgress < 1) {
      plant.restoreProgress = Math.min(1, plant.restoreProgress + dt * 1.4);
    }

    if (plant.bloomState === BLOOM_STATES.BLOOMING) {
      plant.bloomProgress = Math.min(1, plant.bloomProgress + dt * 1.15);
      plant.bloomSparkleTimer += dt;

      if (plant.bloomSparkleTimer >= 0.16) {
        plant.bloomSparkleTimer = 0;
        spawnFlightSparkle(
          plant.x + (Math.random() - 0.5) * 24,
          plant.y - 10 + (Math.random() - 0.5) * 10,
          {
            vx: (Math.random() - 0.5) * 22,
            vy: -18 - Math.random() * 16,
            size: 2.0 + Math.random() * 1.5,
            duration: 0.55,
            color: "#f6d365",
          }
        );
      }

      if (plant.bloomProgress >= 1) {
        plant.bloomProgress = 1;
        plant.bloomState = BLOOM_STATES.BLOOMED;

        if (!plant.bloomRewarded) {
          plant.bloomRewarded = true;
          game.score += plant.bloomBonus;
          game.scoreBreakdown.bloom += plant.bloomBonus;
          scoreUpdated = true;
          playSoundEffect("bloom");

          spawnMagicBurst(plant.x, plant.y - 10, {
            duration: 0.55,
            maxRadius: 42,
            strokeRgb: "246, 211, 101",
            fillRgb: "216, 180, 254",
            particleCount: 8,
            particleColor: "#fef08a",
          });
          spawnFloatingEffect(
            plant.x,
            plant.y - 34,
            `+${plant.bloomBonus} Full Bloom!`,
            "#f6d365"
          );
        }
      }
    }
  }

  if (scoreUpdated) {
    syncUI();
  }
}

/**
 * Advance and prune fairy flight trail particles.
 * @param {number} dt
 */
function updateFlightParticles(dt) {
  for (let i = game.flightParticles.length - 1; i >= 0; i -= 1) {
    const p = game.flightParticles[i];
    p.age += dt;
    if (p.age >= p.duration) {
      game.flightParticles.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }
}

/**
 * Check fairy proximity to collectible water droplets and collect once.
 */
function updateDroplets() {
  const { player, droplets } = game;
  if (!player || !droplets.length) return;

  let collectedAny = false;

  for (let i = 0; i < droplets.length; i += 1) {
    const droplet = droplets[i];
    if (droplet.collected) continue;

    const dx = player.x - droplet.x;
    const dy = player.y - droplet.y;
    const pickupDistance = player.radius + droplet.radius + 4;

    if (dx * dx + dy * dy <= pickupDistance * pickupDistance) {
      droplet.collected = true;
      game.magicEnergy += droplet.energyValue;
      game.score += droplet.scoreValue;
      game.scoreBreakdown.droplets += droplet.scoreValue;
      playSoundEffect("droplet");
      spawnDropletCollectEffect(droplet);
      collectedAny = true;
    }
  }

  if (collectedAny) {
    syncUI();
  }
}

/**
 * Advance and prune rising floating score/status labels.
 * @param {number} dt
 */
function updateFloatingEffects(dt) {
  for (let i = game.floatingEffects.length - 1; i >= 0; i -= 1) {
    const fx = game.floatingEffects[i];
    fx.age += dt;
    if (fx.age >= fx.duration) {
      game.floatingEffects.splice(i, 1);
      continue;
    }
    fx.y -= 34 * dt;
  }
}

/**
 * Move a patrolling entity smoothly back and forth between start and end points.
 */
function advancePatrolEntity(entity, dt) {
  const spanX = entity.endX - entity.startX;
  const spanY = entity.endY - entity.startY;
  const dist = Math.hypot(spanX, spanY);
  if (dist < 0.001) return;

  const step = entity.speed * dt * entity.dir;
  const ux = spanX / dist;
  const uy = spanY / dist;
  entity.x += ux * step;
  entity.y += uy * step;

  const proj = (entity.x - entity.startX) * ux + (entity.y - entity.startY) * uy;
  if (proj >= dist) {
    entity.x = entity.endX;
    entity.y = entity.endY;
    entity.dir = -1;
  } else if (proj <= 0) {
    entity.x = entity.startX;
    entity.y = entity.startY;
    entity.dir = 1;
  }
}

/**
 * Update Level 2 moving blockers and keep the fairy outside them.
 * @param {number} dt
 */
function updateMovingBlockers(dt) {
  if (!game.movingBlockers.length) return;
  for (let i = 0; i < game.movingBlockers.length; i += 1) {
    advancePatrolEntity(game.movingBlockers[i], dt);
  }
  if (game.player) {
    separateFromObstacles(game.player, game.movingBlockers);
    clampPlayerToGardenBounds(game.player);
  }
}

/**
 * Update Level 2 patrolling thorn-wisps and handle fairy contact feedback.
 * @param {number} dt
 */
function updateThornWisps(dt) {
  const { player, thornWisps } = game;
  if (!thornWisps.length) return;

  for (let i = 0; i < thornWisps.length; i += 1) {
    const wisp = thornWisps[i];
    advancePatrolEntity(wisp, dt);

    if (!player || player.hitCooldown > 0) continue;

    const dx = player.x - wisp.x;
    const dy = player.y - wisp.y;
    const hitDist = player.radius + wisp.radius - 4;
    if (dx * dx + dy * dy <= hitDist * hitDist) {
      player.hitCooldown = 1.1;
      const dist = Math.hypot(dx, dy) || 1;
      player.x += (dx / dist) * 26;
      player.y += (dy / dist) * 26;
      separateFromObstacles(player, game.obstacles.concat(game.movingBlockers));
      clampPlayerToGardenBounds(player);

      if (game.timeRemaining !== null) {
        game.timeRemaining = Math.max(0, game.timeRemaining - 3);
      }

      spawnMagicBurst(player.x, player.y, {
        duration: 0.45,
        maxRadius: 36,
        strokeRgb: "255, 126, 157",
        fillRgb: "244, 63, 94",
        particleCount: 10,
        particleColor: "#ff7e9d",
      });
      playSoundEffect("hit");
      spawnFloatingEffect(player.x, player.y - 24, "Thorn Hit! -3s", "#fda4af");
      syncUI();
    }
  }
}

/**
 * Update the rare drifting golden firefly and handle fairy collection.
 * @param {number} dt
 */
function updateGoldenFirefly(dt) {
  const f = game.goldenFirefly;
  const { player } = game;
  if (!f) return;

  if (!f.active) {
    f.respawnTimer -= dt;
    if (f.respawnTimer <= 0) {
      f.active = true;
      f.phase = 0;
    }
    return;
  }

  f.phase += dt;
  f.x = 480 + Math.sin(f.phase * 0.65) * 260;
  f.y = f.baseY + Math.sin(f.phase * 2.1) * 34;

  if (!player) return;
  const dx = player.x - f.x;
  const dy = player.y - f.y;
  const hitDist = player.radius + f.radius + 4;
  if (dx * dx + dy * dy <= hitDist * hitDist) {
    f.active = false;
    f.respawnTimer = 18;
    game.magicEnergy += 1;
    game.score += 75;
    game.scoreBreakdown.droplets += 75;
    playSoundEffect("bloom");
    spawnMagicBurst(f.x, f.y, {
      duration: 0.55,
      maxRadius: 44,
      strokeRgb: "246, 211, 101",
      fillRgb: "254, 240, 138",
      particleCount: 12,
      particleColor: "#fef08a",
    });
    spawnFloatingEffect(f.x, f.y - 16, "+1 Energy  +75 Starlight!", "#f6d365");
    syncUI();
  }
}

/**
 * Update game state for the current frame.
 * @param {number} dt - Delta time in seconds since the last frame.
 */
function update(dt) {
  if (game.state === GAME_STATES.PAUSED) {
    return;
  }

  game.elapsedTime += dt;

  for (let i = 0; i < game.ambientSparkles.length; i += 1) {
    const sparkle = game.ambientSparkles[i];
    sparkle.y += sparkle.speedY * dt;
    sparkle.x += Math.sin(game.elapsedTime * 1.4 + sparkle.driftPhase) * 10 * dt;

    if (sparkle.y < -10) {
      sparkle.y = CONFIG.CANVAS_HEIGHT + 10;
      sparkle.x = Math.random() * CONFIG.CANVAS_WIDTH;
    }
  }

  if (game.state === GAME_STATES.PLAYING) {
    updatePlayer(dt);
    updateMovingBlockers(dt);
    updateThornWisps(dt);
    updateDroplets();
    updateGoldenFirefly(dt);
    updatePlants(dt);
    if (ui.mobileInteractBtn && game.touchControlsEnabled) {
      syncUI();
    }

    if (game.timeRemaining !== null) {
      const prevSec = Math.ceil(game.timeRemaining);
      game.timeRemaining = Math.max(0, game.timeRemaining - dt);
      const nextSec = Math.ceil(game.timeRemaining);
      if (nextSec !== prevSec) {
        syncUI();
      }
      if (game.timeRemaining <= 0) {
        game.state = GAME_STATES.GAME_OVER;
        playSoundEffect("lose");
        resetInputState();
        syncUI();
        return;
      }
    }

    checkLevelObjectives();
  }

  updateFlightParticles(dt);
  updateFloatingEffects(dt);

  for (let i = game.magicBursts.length - 1; i >= 0; i -= 1) {
    const burst = game.magicBursts[i];
    burst.age += dt;
    if (burst.age >= burst.duration) {
      game.magicBursts.splice(i, 1);
    }
  }
}

/**
 * Return the active scenery definition for the current or selected level.
 */
function getActiveScenery() {
  const levelId =
    game.state === GAME_STATES.TITLE ? game.selectedLevel : game.currentLevel;
  return GARDEN_SCENERY[levelId] || GARDEN_SCENERY[1];
}

/**
 * Render the enchanted forest background.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderBackdrop(ctx) {
  const { palette } = getActiveScenery();

  const skyGradient = ctx.createLinearGradient(0, 0, 0, CONFIG.CANVAS_HEIGHT);
  skyGradient.addColorStop(0, palette.skyTop);
  skyGradient.addColorStop(0.55, palette.skyMid);
  skyGradient.addColorStop(1, palette.skyBottom);
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

  // Soft purple-twilight horizon mist
  const mistGlow = ctx.createRadialGradient(340, 220, 30, 340, 220, 380);
  mistGlow.addColorStop(0, palette.mist);
  mistGlow.addColorStop(1, "rgba(167, 139, 250, 0)");
  ctx.fillStyle = mistGlow;
  ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

  // Soft magical moonlight glow
  const moonGlow = ctx.createRadialGradient(780, 95, 12, 780, 95, 200);
  moonGlow.addColorStop(0, "rgba(255, 244, 196, 0.36)");
  moonGlow.addColorStop(1, "rgba(255, 244, 196, 0)");
  ctx.fillStyle = moonGlow;
  ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

  // Distant rolling garden hills
  ctx.fillStyle = palette.farHill;
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(240, 355, 480, 410);
  ctx.quadraticCurveTo(720, 460, CONFIG.CANVAS_WIDTH, 385);
  ctx.lineTo(CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);
  ctx.lineTo(0, CONFIG.CANVAS_HEIGHT);
  ctx.closePath();
  ctx.fill();

  // Ambient glowing fireflies
  for (let i = 0; i < game.ambientSparkles.length; i += 1) {
    const s = game.ambientSparkles[i];
    const alpha = 0.35 + 0.45 * Math.abs(Math.sin(game.elapsedTime * 2 + s.alphaPhase));
    ctx.fillStyle = `rgba(176, 255, 212, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Draw a single layered fantasy tree.
 */
function drawFantasyTree(ctx, tree) {
  ctx.save();
  ctx.translate(tree.x, tree.y);
  ctx.scale(tree.scale, tree.scale);
  if (tree.layer === "back") {
    ctx.globalAlpha = 0.72;
  }

  // Curved mystical trunk
  ctx.fillStyle = "#3a2838";
  ctx.beginPath();
  ctx.moveTo(-11, 28);
  ctx.quadraticCurveTo(-8, 0, -5, -24);
  ctx.lineTo(6, -24);
  ctx.quadraticCurveTo(9, 2, 13, 28);
  ctx.closePath();
  ctx.fill();

  // Layered foliage puffs
  ctx.fillStyle = tree.canopy;
  ctx.beginPath();
  ctx.arc(0, -40, 32, 0, Math.PI * 2);
  ctx.arc(-22, -26, 23, 0, Math.PI * 2);
  ctx.arc(22, -25, 24, 0, Math.PI * 2);
  ctx.fill();

  // Magical canopy highlight rim
  ctx.fillStyle = tree.accent;
  ctx.globalAlpha *= 0.28;
  ctx.beginPath();
  ctx.arc(-6, -48, 19, 0, Math.PI * 2);
  ctx.arc(14, -36, 13, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Render layered fantasy trees framing the garden perimeter.
 */
function renderForestTrees(ctx, scenery) {
  const { trees } = scenery;
  for (let i = 0; i < trees.length; i += 1) {
    if (trees[i].layer === "back") {
      drawFantasyTree(ctx, trees[i]);
    }
  }
  for (let i = 0; i < trees.length; i += 1) {
    if (trees[i].layer !== "back") {
      drawFantasyTree(ctx, trees[i]);
    }
  }
}

/**
 * Render a winding moonlit stepping-stone garden path.
 */
function renderGardenPath(ctx, scenery) {
  const { pathPoints, palette } = scenery;
  if (!pathPoints || pathPoints.length < 2) return;

  ctx.save();

  // Soft glowing trail ribbon beneath the stepping stones
  ctx.strokeStyle = palette.pathRibbon;
  ctx.lineWidth = 44;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(pathPoints[0].x, pathPoints[0].y);
  for (let i = 1; i < pathPoints.length; i += 1) {
    const prev = pathPoints[i - 1];
    const curr = pathPoints[i];
    const midX = (prev.x + curr.x) / 2;
    const midY = (prev.y + curr.y) / 2;
    ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
  }
  const last = pathPoints[pathPoints.length - 1];
  ctx.lineTo(last.x, last.y);
  ctx.stroke();

  // Moonlit stepping stones
  for (let i = 0; i < pathPoints.length; i += 1) {
    const stone = pathPoints[i];
    ctx.save();
    ctx.translate(stone.x, stone.y);
    ctx.rotate(stone.rot);

    ctx.fillStyle = "rgba(9, 18, 22, 0.35)";
    ctx.beginPath();
    ctx.ellipse(2, 3, stone.rx, stone.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = palette.stoneBase;
    ctx.beginPath();
    ctx.ellipse(0, 0, stone.rx, stone.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = palette.stoneHighlight;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(-2, -1.5, stone.rx * 0.72, stone.ry * 0.65, 0, Math.PI, Math.PI * 1.9);
    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();
}

/**
 * Render softly glowing amber and teal mushrooms with subtle pulsing animation.
 */
function renderMushrooms(ctx, scenery) {
  const { mushrooms } = scenery;
  if (!mushrooms) return;

  for (let i = 0; i < mushrooms.length; i += 1) {
    const m = mushrooms[i];
    const pulse = 0.55 + 0.45 * Math.sin(game.elapsedTime * 2.4 + m.phase);
    const isAmber = m.glowType === "amber";
    const glowRgb = isAmber ? "251, 191, 36" : "94, 234, 212";
    const capColor = isAmber ? "#f59e0b" : "#14b8a6";
    const spotColor = isAmber ? "#fef3c7" : "#ccfbf1";

    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.scale(m.scale, m.scale);

    // Pulsing magical halo
    const haloRadius = 22 + pulse * 8;
    const halo = ctx.createRadialGradient(0, -8, 2, 0, -8, haloRadius);
    halo.addColorStop(0, `rgba(${glowRgb}, ${(0.34 + pulse * 0.22).toFixed(3)})`);
    halo.addColorStop(1, `rgba(${glowRgb}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -8, haloRadius, 0, Math.PI * 2);
    ctx.fill();

    // Stem
    ctx.fillStyle = "#efe6d8";
    ctx.beginPath();
    ctx.moveTo(-4, 6);
    ctx.quadraticCurveTo(-5, -2, -3, -8);
    ctx.lineTo(3, -8);
    ctx.quadraticCurveTo(5, -2, 4, 6);
    ctx.closePath();
    ctx.fill();

    // Glowing cap
    ctx.fillStyle = capColor;
    ctx.beginPath();
    ctx.arc(0, -7, 13, Math.PI, 0);
    ctx.quadraticCurveTo(13, -3, 0, -4);
    ctx.quadraticCurveTo(-13, -3, -13, -7);
    ctx.fill();

    // Cap spots
    ctx.fillStyle = spotColor;
    ctx.beginPath();
    ctx.arc(-5, -12, 2.1, 0, Math.PI * 2);
    ctx.arc(4, -14, 1.7, 0, Math.PI * 2);
    ctx.arc(6, -8.5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Tiny companion mushroom beside the main one
    ctx.fillStyle = "#e7ddd0";
    ctx.fillRect(10, 0, 3, 6);
    ctx.fillStyle = capColor;
    ctx.beginPath();
    ctx.arc(11.5, 0, 5.5, Math.PI, 0);
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Render gently swaying animated wildflowers and ferns.
 */
function renderWildflowers(ctx, scenery) {
  const { wildflowers } = scenery;
  if (!wildflowers) return;

  for (let i = 0; i < wildflowers.length; i += 1) {
    const item = wildflowers[i];
    const sway = Math.sin(game.elapsedTime * 1.9 + item.phase) * 0.14;

    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.scale(item.scale, item.scale);
    ctx.rotate(sway);

    if (item.kind === "fern") {
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";

      const fronds = [-0.55, -0.18, 0.2, 0.55];
      for (let f = 0; f < fronds.length; f += 1) {
        ctx.save();
        ctx.rotate(fronds[f]);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(3, -11, 0, -21);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      // Stem and leaves
      ctx.strokeStyle = "#4ade80";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.quadraticCurveTo(2, -6, 0, -14);
      ctx.stroke();

      // Blossom petals
      ctx.fillStyle = item.color;
      for (let p = 0; p < 5; p += 1) {
        const angle = (p * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(
          Math.cos(angle) * 4.5,
          -15 + Math.sin(angle) * 4.5,
          3.1,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // Glowing flower center
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(0, -15, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

/**
 * Render all enchanted garden scenery layers for the active level.
 */
function renderGardenScenery(ctx) {
  const scenery = getActiveScenery();
  const { palette } = scenery;

  // Foreground mossy glade
  ctx.save();
  ctx.fillStyle = palette.glade;
  ctx.beginPath();
  ctx.moveTo(0, 455);
  ctx.quadraticCurveTo(320, 420, 640, 455);
  ctx.quadraticCurveTo(810, 472, CONFIG.CANVAS_WIDTH, 442);
  ctx.lineTo(CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);
  ctx.lineTo(0, CONFIG.CANVAS_HEIGHT);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  renderGardenPath(ctx, scenery);
  renderWildflowers(ctx, scenery);
  renderMushrooms(ctx, scenery);
  renderForestTrees(ctx, scenery);
}

/**
 * Draw a rounded rectangle path safely across browsers.
 */
function traceRoundedRect(ctx, x, y, width, height, radius) {
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, width, height, radius);
    return;
  }
  ctx.rect(x, y, width, height);
}

/**
 * Render an enchanted meadow inside the active playfield.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderGardenPreview(ctx) {
  ctx.save();

  // Subtle top banner hint that leaves the center playfield open
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(10, 26, 20, 0.56)";
  ctx.beginPath();
  traceRoundedRect(ctx, 215, 64, 530, 34, 17);
  ctx.fill();
  ctx.strokeStyle = "rgba(126, 242, 194, 0.34)";
  ctx.lineWidth = 1.25;
  ctx.stroke();

  const levelDef = LEVEL_DEFINITIONS[game.currentLevel] || LEVEL_DEFINITIONS[1];
  const bannerText =
    levelDef.id === 1
      ? "Training: Collect droplets, restore 3 plants & activate crystals 1 → 2 (Space / Magic)"
      : "Challenge: Restore 5 plants & crystals 1 → 2 → 3 before 00:00! Avoid Thorn-Wisps!";
  ctx.fillStyle = "#f6d365";
  ctx.font = "600 13px 'Segoe UI', sans-serif";
  ctx.fillText(bannerText, CONFIG.CANVAS_WIDTH / 2, 86);

  ctx.restore();
}

/**
 * Draw a large decorative mossy garden rock obstacle.
 */
function drawRockObstacle(ctx, obs) {
  const { x, y, width, height } = obs;
  const cx = x + width / 2;
  const cy = y + height / 2;

  ctx.save();
  // Ground shadow
  ctx.fillStyle = "rgba(7, 16, 14, 0.42)";
  ctx.beginPath();
  ctx.ellipse(cx + 2, y + height - 2, width * 0.48, height * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main stone body
  const rockGrad = ctx.createLinearGradient(x, y, x, y + height);
  rockGrad.addColorStop(0, "#758999");
  rockGrad.addColorStop(0.55, "#4c5f6b");
  rockGrad.addColorStop(1, "#33424c");
  ctx.fillStyle = rockGrad;
  ctx.strokeStyle = "rgba(196, 232, 214, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + height - 6);
  ctx.quadraticCurveTo(x, cy, x + width * 0.22, y + 6);
  ctx.quadraticCurveTo(cx, y - 3, x + width * 0.78, y + 8);
  ctx.quadraticCurveTo(x + width, cy, x + width - 6, y + height - 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mossy top patch & subtle magical rune glint
  ctx.fillStyle = "#349468";
  ctx.beginPath();
  ctx.ellipse(cx - width * 0.12, y + height * 0.26, width * 0.26, height * 0.16, -0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(167, 243, 208, 0.45)";
  ctx.beginPath();
  ctx.arc(cx + width * 0.15, cy + 2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draw a solid ancient tree trunk obstacle.
 */
function drawTrunkObstacle(ctx, obs) {
  const { x, y, width, height } = obs;
  const cx = x + width / 2;

  ctx.save();
  // Ground shadow
  ctx.fillStyle = "rgba(7, 16, 14, 0.45)";
  ctx.beginPath();
  ctx.ellipse(cx, y + height - 2, width * 0.54, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Trunk & roots
  const barkGrad = ctx.createLinearGradient(x, y, x + width, y);
  barkGrad.addColorStop(0, "#472c3c");
  barkGrad.addColorStop(0.5, "#644151");
  barkGrad.addColorStop(1, "#392230");
  ctx.fillStyle = barkGrad;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + height - 4);
  ctx.quadraticCurveTo(x + 10, y + height * 0.55, x + 9, y + 12);
  ctx.lineTo(x + width - 9, y + 12);
  ctx.quadraticCurveTo(x + width - 10, y + height * 0.55, x + width - 2, y + height - 4);
  ctx.closePath();
  ctx.fill();

  // Bark rings / hollow glow
  ctx.strokeStyle = "rgba(255, 224, 189, 0.22)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - 5, y + 18);
  ctx.quadraticCurveTo(cx - 8, y + height * 0.55, cx - 3, y + height - 10);
  ctx.stroke();

  // Leafy crown cap at top of trunk
  ctx.fillStyle = game.currentLevel === 2 ? "#312e81" : "#1f684c";
  ctx.beginPath();
  ctx.arc(cx - 12, y + 10, 14, 0, Math.PI * 2);
  ctx.arc(cx + 12, y + 10, 14, 0, Math.PI * 2);
  ctx.arc(cx, y + 3, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(126, 242, 194, 0.35)";
  ctx.beginPath();
  ctx.arc(cx - 4, y + 1, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draw a mossy stone garden wall obstacle.
 */
function drawWallObstacle(ctx, obs) {
  const { x, y, width, height } = obs;

  ctx.save();
  ctx.fillStyle = "rgba(7, 16, 14, 0.42)";
  ctx.beginPath();
  traceRoundedRect(ctx, x + 2, y + 4, width, height, 6);
  ctx.fill();

  const wallGrad = ctx.createLinearGradient(x, y, x, y + height);
  wallGrad.addColorStop(0, "#6c678a");
  wallGrad.addColorStop(1, "#3f3b57");
  ctx.fillStyle = wallGrad;
  ctx.strokeStyle = "rgba(216, 180, 254, 0.42)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  traceRoundedRect(ctx, x, y, width, height, 6);
  ctx.fill();
  ctx.stroke();

  // Stone block seams
  ctx.strokeStyle = "rgba(22, 18, 38, 0.45)";
  ctx.lineWidth = 1.2;
  if (width >= height) {
    for (let sx = x + 24; sx < x + width - 10; sx += 26) {
      ctx.beginPath();
      ctx.moveTo(sx, y + 2);
      ctx.lineTo(sx, y + height - 2);
      ctx.stroke();
    }
  } else {
    for (let sy = y + 22; sy < y + height - 10; sy += 24) {
      ctx.beginPath();
      ctx.moveTo(x + 2, sy);
      ctx.lineTo(x + width - 2, sy);
      ctx.stroke();
    }
  }

  // Moss accent on top edge
  ctx.fillStyle = "rgba(94, 234, 212, 0.35)";
  ctx.beginPath();
  traceRoundedRect(ctx, x + 6, y + 2, Math.max(8, width - 12), 4, 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draw a rustic wooden garden fence obstacle (horizontal or vertical).
 */
function drawFenceObstacle(ctx, obs) {
  const { x, y, width, height } = obs;

  ctx.save();
  ctx.fillStyle = "rgba(7, 16, 14, 0.35)";
  ctx.beginPath();
  traceRoundedRect(ctx, x + 2, y + 4, width, height, 4);
  ctx.fill();

  const isHorizontal = width >= height;
  ctx.fillStyle = "#7c5338";
  ctx.strokeStyle = "#d9a97c";
  ctx.lineWidth = 1;

  if (isHorizontal) {
    // Horizontal rails
    ctx.fillRect(x, y + 7, width, 4);
    ctx.fillRect(x, y + height - 9, width, 4);

    // Vertical pickets
    for (let px = x + 4; px <= x + width - 12; px += 18) {
      ctx.beginPath();
      traceRoundedRect(ctx, px, y, 10, height, 3);
      ctx.fill();
      ctx.stroke();
    }
  } else {
    // Vertical rails
    ctx.fillRect(x + 6, y, 4, height);
    ctx.fillRect(x + width - 10, y, 4, height);

    // Horizontal posts
    for (let py = y + 4; py <= y + height - 12; py += 18) {
      ctx.beginPath();
      traceRoundedRect(ctx, x, py, width, 10, 3);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Draw a lush flowering bush / solid plant obstacle.
 */
function drawBushObstacle(ctx, obs) {
  const { x, y, width, height } = obs;
  const cx = x + width / 2;
  const cy = y + height / 2;

  ctx.save();
  ctx.fillStyle = "rgba(7, 16, 14, 0.38)";
  ctx.beginPath();
  ctx.ellipse(cx, y + height - 2, width * 0.48, height * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  const leafMain = game.currentLevel === 2 ? "#1e5b52" : "#1f6f4a";
  const leafTop = game.currentLevel === 2 ? "#2dd4bf" : "#4ade80";

  ctx.fillStyle = leafMain;
  ctx.beginPath();
  ctx.arc(x + width * 0.28, cy + 3, height * 0.38, 0, Math.PI * 2);
  ctx.arc(x + width * 0.72, cy + 3, height * 0.38, 0, Math.PI * 2);
  ctx.arc(cx, cy - 4, height * 0.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = leafTop;
  ctx.globalAlpha = 0.38;
  ctx.beginPath();
  ctx.arc(cx - 8, cy - 8, height * 0.24, 0, Math.PI * 2);
  ctx.arc(cx + 10, cy - 3, height * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Tiny blossoms on the bush
  const blossomColor = game.currentLevel === 2 ? "#d8b4fe" : "#ff7e9d";
  ctx.fillStyle = blossomColor;
  ctx.beginPath();
  ctx.arc(cx - 12, cy - 2, 3, 0, Math.PI * 2);
  ctx.arc(cx + 6, cy - 9, 2.8, 0, Math.PI * 2);
  ctx.arc(cx + 14, cy + 5, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Render all solid garden obstacles for the active level.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderObstacles(ctx) {
  for (let i = 0; i < game.obstacles.length; i += 1) {
    const obs = game.obstacles[i];
    if (obs.type === "rock") {
      drawRockObstacle(ctx, obs);
    } else if (obs.type === "trunk") {
      drawTrunkObstacle(ctx, obs);
    } else if (obs.type === "wall") {
      drawWallObstacle(ctx, obs);
    } else if (obs.type === "fence") {
      drawFenceObstacle(ctx, obs);
    } else {
      drawBushObstacle(ctx, obs);
    }
  }
}

/**
 * Render the crystal sequence puzzle objects and proximity prompt.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderPuzzle(ctx) {
  const { puzzle } = game;
  if (!puzzle) return;

  const nearestCrystal =
    game.state === GAME_STATES.PLAYING ? findNearestCrystal() : null;

  for (let i = 0; i < puzzle.crystals.length; i += 1) {
    const c = puzzle.crystals[i];
    const pulse = 0.65 + 0.35 * Math.sin(game.elapsedTime * 3.4 + c.phase);
    const bobY = Math.sin(game.elapsedTime * 2.5 + c.phase) * 2.5;

    ctx.save();
    ctx.translate(c.x, c.y + bobY);

    // Pedestal shadow
    ctx.fillStyle = "rgba(7, 16, 14, 0.4)";
    ctx.beginPath();
    ctx.ellipse(0, 15 - bobY, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glow halo
    const haloRadius = c.activated ? 26 + pulse * 6 : 16 + pulse * 3;
    const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, haloRadius);
    halo.addColorStop(0, c.activated ? c.color : "rgba(180, 200, 220, 0.25)");
    halo.addColorStop(1, "rgba(126, 242, 194, 0)");
    ctx.fillStyle = halo;
    ctx.globalAlpha = c.activated ? 0.55 : 0.3;
    ctx.beginPath();
    ctx.arc(0, 0, haloRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Proximity ring
    if (nearestCrystal && nearestCrystal.id === c.id) {
      ctx.strokeStyle = "rgba(216, 180, 254, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 21 + pulse * 2.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Crystal diamond
    ctx.fillStyle = c.activated ? c.color : "#475569";
    ctx.strokeStyle = c.activated ? "#ffffff" : "rgba(203, 213, 225, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(10, 0);
    ctx.lineTo(0, 14);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sequence number label
    ctx.textAlign = "center";
    ctx.font = "bold 11px 'Segoe UI', sans-serif";
    ctx.fillStyle = c.activated ? "#0f172a" : "#e2e8f0";
    ctx.fillText(c.label, 0, 4);

    // Prompt above nearest unactivated crystal
    if (nearestCrystal && nearestCrystal.id === c.id) {
      const prompt = `Space / Magic: Activate #${c.label}`;
      ctx.font = "600 11px 'Segoe UI', sans-serif";
      const boxW = Math.max(120, ctx.measureText(prompt).width + 18);
      ctx.fillStyle = "rgba(10, 26, 20, 0.85)";
      ctx.beginPath();
      traceRoundedRect(ctx, -boxW / 2, -40, boxW, 20, 10);
      ctx.fill();
      ctx.strokeStyle = "rgba(216, 180, 254, 0.75)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = "#e9d5ff";
      ctx.fillText(prompt, 0, -26);
    }

    ctx.restore();
  }
}

/**
 * Render damaged and restored magical plants plus nearby interaction prompts.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderPlants(ctx) {
  const nearestDamaged =
    game.state === GAME_STATES.PLAYING ? findNearestDamagedPlant() : null;

  for (let i = 0; i < game.plants.length; i += 1) {
    const plant = game.plants[i];
    const t = plant.restoreProgress;
    const b = plant.bloomProgress;
    const isHealthy = plant.restored;
    const isBloomed = plant.bloomState === BLOOM_STATES.BLOOMED;
    const pulse = 0.65 + 0.35 * Math.sin(game.elapsedTime * 3.2 + plant.phase);
    const droop = (1 - t) * 0.28;
    const bloomScale = 0.92 + 0.08 * b + (isBloomed ? Math.sin(game.elapsedTime * 2.2 + plant.phase) * 0.03 : 0);
    const floatY = isBloomed ? Math.sin(game.elapsedTime * 2.6 + plant.phase) * 1.8 : 0;

    ctx.save();
    ctx.translate(plant.x, plant.y + floatY);
    ctx.scale(bloomScale, bloomScale);

    // Ground shadow
    ctx.fillStyle = "rgba(7, 16, 14, 0.38)";
    ctx.beginPath();
    ctx.ellipse(0, 14, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Healthy & full-bloom magical aura
    if (t > 0.05) {
      const auraRadius = (26 + pulse * 8 + (isBloomed ? 8 : 0)) * Math.max(t, b);
      const aura = ctx.createRadialGradient(0, -4, 3, 0, -4, auraRadius);
      aura.addColorStop(0, `rgba(126, 242, 194, ${(0.42 * t).toFixed(3)})`);
      if (isBloomed) {
        aura.addColorStop(0.55, "rgba(246, 211, 101, 0.22)");
      }
      aura.addColorStop(1, "rgba(126, 242, 194, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -4, auraRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Highlight ring when fairy is in interaction range
    if (nearestDamaged && nearestDamaged.id === plant.id) {
      ctx.strokeStyle =
        game.magicEnergy >= plant.energyCost
          ? "rgba(246, 211, 101, 0.85)"
          : "rgba(253, 164, 175, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 2, 26 + pulse * 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Stem & leaves (droop when damaged, upright when restored)
    ctx.save();
    ctx.rotate(droop);
    ctx.strokeStyle = isHealthy ? "#34d399" : "#6b5e57";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.quadraticCurveTo(-3 * (1 - t), 0, 0, -10);
    ctx.stroke();

    // Side leaves
    ctx.fillStyle = isHealthy ? "#10b981" : "#5c534c";
    ctx.beginPath();
    ctx.ellipse(-8, 4, 7, 3.2, -0.5 + droop, 0, Math.PI * 2);
    ctx.ellipse(8, 3, 7, 3.2, 0.5 + droop, 0, Math.PI * 2);
    ctx.fill();

    // Plant head by type with smooth petal-opening bloom animation
    if (plant.type === "lotus") {
      const petalColor = isHealthy ? "#67e8f9" : "#7c6f78";
      const coreColor = isHealthy ? "#fef08a" : "#9ca3af";
      const spread = 4.5 + 4 * b;
      for (let p = -1; p <= 1; p += 1) {
        ctx.fillStyle = petalColor;
        ctx.beginPath();
        ctx.ellipse(p * spread, -12, 6, 10 * (0.72 + 0.28 * b), p * (0.2 + 0.22 * b), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = coreColor;
      ctx.beginPath();
      ctx.arc(0, -13, 4 + 1.2 * b, 0, Math.PI * 2);
      ctx.fill();
    } else if (plant.type === "fern") {
      const frondColor = isHealthy ? "#7ef2c2" : "#6d655e";
      ctx.strokeStyle = frondColor;
      ctx.lineWidth = 2.4;
      const spread = 0.65 + 0.35 * b;
      const angles = [-0.65 * spread, -0.22 * spread, 0.22 * spread, 0.65 * spread];
      for (let f = 0; f < angles.length; f += 1) {
        ctx.save();
        ctx.translate(0, -6);
        ctx.rotate(angles[f] + droop * 0.4);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(3, -9, 0, -16 * (0.75 + 0.25 * b));
        ctx.stroke();
        ctx.restore();
      }
    } else {
      const blossomColor = isHealthy ? "#ff7e9d" : "#786875";
      const centerColor = isHealthy ? "#f6d365" : "#9ca3af";
      const petalRadius = 5 + 3 * b;
      const rotOffset = b * 0.35;
      ctx.fillStyle = blossomColor;
      for (let p = 0; p < 5; p += 1) {
        const angle = (p * Math.PI * 2) / 5 + rotOffset;
        ctx.beginPath();
        ctx.arc(
          Math.cos(angle) * petalRadius,
          -12 + Math.sin(angle) * petalRadius,
          3.8 + 0.9 * b,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.fillStyle = centerColor;
      ctx.beginPath();
      ctx.arc(0, -12, 3.2 + 0.8 * b, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Interaction prompt above nearest damaged plant
    if (nearestDamaged && nearestDamaged.id === plant.id) {
      const canRestore = game.magicEnergy >= plant.energyCost;
      const label = canRestore
        ? `Space / Magic: Restore (${plant.energyCost} Energy)`
        : `Need ${plant.energyCost} Energy`;
      ctx.font = "600 11px 'Segoe UI', sans-serif";
      const boxW = Math.max(126, ctx.measureText(label).width + 18);
      ctx.fillStyle = "rgba(10, 26, 20, 0.85)";
      ctx.beginPath();
      traceRoundedRect(ctx, -boxW / 2, -46, boxW, 22, 11);
      ctx.fill();
      ctx.strokeStyle = canRestore
        ? "rgba(246, 211, 101, 0.75)"
        : "rgba(253, 164, 175, 0.75)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = canRestore ? "#f6d365" : "#fda4af";
      ctx.fillText(label, 0, -31);
    }

    ctx.restore();
  }
}

/**
 * Render glowing collectible magical water droplets.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderWaterDroplets(ctx) {
  for (let i = 0; i < game.droplets.length; i += 1) {
    const d = game.droplets[i];
    if (d.collected) continue;

    const bobY = Math.sin(game.elapsedTime * 3 + d.phase) * 4;
    const pulse = 0.65 + 0.35 * Math.sin(game.elapsedTime * 3.8 + d.phase);

    ctx.save();
    ctx.translate(d.x, d.y + bobY);

    // Aqua magical aura
    const auraRadius = 22 + pulse * 6;
    const aura = ctx.createRadialGradient(0, 2, 2, 0, 2, auraRadius);
    aura.addColorStop(0, "rgba(103, 232, 249, 0.55)");
    aura.addColorStop(0.55, "rgba(56, 189, 248, 0.22)");
    aura.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 2, auraRadius, 0, Math.PI * 2);
    ctx.fill();

    // Teardrop shape
    const dropGrad = ctx.createLinearGradient(0, -13, 0, 13);
    dropGrad.addColorStop(0, "#cffafe");
    dropGrad.addColorStop(0.45, "#67e8f9");
    dropGrad.addColorStop(1, "#0284c7");
    ctx.fillStyle = dropGrad;
    ctx.strokeStyle = "rgba(224, 242, 254, 0.85)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.bezierCurveTo(9, -3, 10, 4, 8, 8);
    ctx.arc(0, 5, 9, 0.3, Math.PI - 0.3);
    ctx.bezierCurveTo(-10, 4, -9, -3, 0, -13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner specular highlight
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    ctx.beginPath();
    ctx.ellipse(-3, 2, 2.2, 4.2, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Tiny orbiting sparkle mote
    const orbitAngle = game.elapsedTime * 2.6 + d.phase;
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(
      Math.cos(orbitAngle) * 14,
      Math.sin(orbitAngle) * 9,
      1.8,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Render the rare drifting golden firefly bonus.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderGoldenFirefly(ctx) {
  const f = game.goldenFirefly;
  if (!f || !f.active) return;

  const pulse = 0.7 + 0.3 * Math.sin(game.elapsedTime * 7);
  ctx.save();
  ctx.translate(f.x, f.y);

  const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 22 + pulse * 6);
  aura.addColorStop(0, "rgba(254, 240, 138, 0.75)");
  aura.addColorStop(1, "rgba(246, 211, 101, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, 22 + pulse * 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fef08a";
  ctx.beginPath();
  ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Render fairy flight trail sparkles behind the fairy.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderFlightParticles(ctx) {
  for (let i = 0; i < game.flightParticles.length; i += 1) {
    const p = game.flightParticles[i];
    const lifeRatio = 1 - p.age / p.duration;
    const twinkle = 0.7 + 0.3 * Math.sin(game.elapsedTime * 16 + p.twinkle);
    const alpha = Math.max(0, lifeRatio * twinkle);
    const radius = Math.max(0.5, p.size * (0.45 + 0.55 * lifeRatio));

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.fill();

    if (radius > 2) {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(p.x - radius * 1.4, p.y);
      ctx.lineTo(p.x + radius * 1.4, p.y);
      ctx.moveTo(p.x, p.y - radius * 1.4);
      ctx.lineTo(p.x, p.y + radius * 1.4);
      ctx.stroke();
    }
    ctx.restore();
  }
}

/**
 * Render magic sparkle bursts triggered by Space / Magic button.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderMagicBursts(ctx) {
  for (let i = 0; i < game.magicBursts.length; i += 1) {
    const burst = game.magicBursts[i];
    const progress = burst.age / burst.duration;
    const radius = 10 + burst.maxRadius * progress;
    const alpha = Math.max(0, 1 - progress);

    ctx.save();
    ctx.strokeStyle = `rgba(${burst.strokeRgb}, ${(alpha * 0.85).toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = `rgba(${burst.fillRgb}, ${(alpha * 0.32).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, radius * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Render floating score and energy popups.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderFloatingEffects(ctx) {
  for (let i = 0; i < game.floatingEffects.length; i += 1) {
    const fx = game.floatingEffects[i];
    const progress = fx.age / fx.duration;
    const alpha = Math.max(0, 1 - progress * progress);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = "center";
    ctx.font = "bold 14px 'Segoe UI', sans-serif";
    ctx.fillStyle = "rgba(8, 22, 18, 0.78)";
    ctx.fillText(fx.text, fx.x + 1, fx.y + 1);
    ctx.fillStyle = fx.color;
    ctx.fillText(fx.text, fx.x, fx.y);
    ctx.restore();
  }
}

/**
 * Render the animated guardian fairy character.
 * @param {CanvasRenderingContext2D} ctx
 * @param {object} player
 */
function renderFairy(ctx, player) {
  if (!player) return;

  const hoverY = Math.sin(game.elapsedTime * 4) * 3.5;
  const wingFlap = Math.sin(player.wingPhase) * 0.35;
  const flightTilt = player.isMoving ? 0.08 : 0;
  const wandPulse = 0.72 + 0.28 * Math.sin(game.elapsedTime * 5.2);
  const castBoost = player.castCooldown > 0 ? 1.45 : 1;

  ctx.save();
  ctx.translate(player.x, player.y + hoverY);

  // Soft magical aura
  const aura = ctx.createRadialGradient(0, 0, 6, 0, 0, 38);
  aura.addColorStop(0, "rgba(126, 242, 194, 0.42)");
  aura.addColorStop(1, "rgba(126, 242, 194, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(player.facing, 1);
  ctx.rotate(flightTilt);

  // Translucent fluttering fairy wings with lavender-mint shimmer
  ctx.save();
  ctx.translate(-6, -4);
  ctx.rotate(-0.35 + wingFlap);
  ctx.fillStyle = "rgba(190, 255, 240, 0.64)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(-10, -8, 13, 7, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(-9, 6, 10, 5.5, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(216, 180, 254, 0.36)";
  ctx.beginPath();
  ctx.ellipse(-10, -8, 7.5, 3.6, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Dress / gown
  ctx.fillStyle = "#5eead4";
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(-10, 16);
  ctx.quadraticCurveTo(0, 19, 10, 16);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = "#ffe5d4";
  ctx.beginPath();
  ctx.arc(0, -11, 7.5, 0, Math.PI * 2);
  ctx.fill();

  // Hair & floral crown accent
  ctx.fillStyle = "#f6d365";
  ctx.beginPath();
  ctx.arc(-1.5, -13.5, 7.5, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();

  ctx.fillStyle = "#ff7e9d";
  ctx.beginPath();
  ctx.arc(-4, -18, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#16261d";
  ctx.beginPath();
  ctx.arc(3, -11, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Glowing wand & pulsing starlight halo
  ctx.strokeStyle = "#d9b36c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(6, 2);
  ctx.lineTo(18, -6);
  ctx.stroke();

  const wandGlowRadius = (13 + wandPulse * 4) * castBoost;
  const wandGlow = ctx.createRadialGradient(19, -7, 1, 19, -7, wandGlowRadius);
  wandGlow.addColorStop(0, "rgba(255, 248, 185, 0.92)");
  wandGlow.addColorStop(0.45, "rgba(246, 211, 101, 0.45)");
  wandGlow.addColorStop(1, "rgba(126, 242, 194, 0)");
  ctx.fillStyle = wandGlow;
  ctx.beginPath();
  ctx.arc(19, -7, wandGlowRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff8c6";
  ctx.beginPath();
  ctx.arc(19, -7, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(19 - 5.5 * wandPulse, -7);
  ctx.lineTo(19 + 5.5 * wandPulse, -7);
  ctx.moveTo(19, -7 - 5.5 * wandPulse);
  ctx.lineTo(19, -7 + 5.5 * wandPulse);
  ctx.stroke();

  ctx.restore();
}

/**
 * Render Level 2 moving thorny hedge blockers.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderMovingBlockers(ctx) {
  for (let i = 0; i < game.movingBlockers.length; i += 1) {
    const b = game.movingBlockers[i];
    ctx.save();
    ctx.fillStyle = "rgba(7, 16, 14, 0.45)";
    ctx.beginPath();
    traceRoundedRect(ctx, b.x + 2, b.y + 4, b.width, b.height, 8);
    ctx.fill();

    const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.height);
    grad.addColorStop(0, "#4c1d95");
    grad.addColorStop(1, "#2e1065");
    ctx.fillStyle = grad;
    ctx.strokeStyle = "rgba(216, 180, 254, 0.65)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    traceRoundedRect(ctx, b.x, b.y, b.width, b.height, 8);
    ctx.fill();
    ctx.stroke();

    // Glowing thorn spikes
    ctx.fillStyle = "#f472b6";
    ctx.beginPath();
    ctx.arc(b.x + b.width * 0.3, b.y + b.height * 0.5, 3, 0, Math.PI * 2);
    ctx.arc(b.x + b.width * 0.7, b.y + b.height * 0.5, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Render Level 2 patrolling thorn-wisp enemies.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderThornWisps(ctx) {
  for (let i = 0; i < game.thornWisps.length; i += 1) {
    const w = game.thornWisps[i];
    const pulse = 0.7 + 0.3 * Math.sin(game.elapsedTime * 5 + w.phase);

    ctx.save();
    ctx.translate(w.x, w.y);

    const aura = ctx.createRadialGradient(0, 0, 3, 0, 0, 24 + pulse * 5);
    aura.addColorStop(0, "rgba(255, 126, 157, 0.55)");
    aura.addColorStop(1, "rgba(244, 63, 94, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 24 + pulse * 5, 0, Math.PI * 2);
    ctx.fill();

    // Spiky outer ring
    ctx.fillStyle = "#be185d";
    ctx.beginPath();
    for (let s = 0; s < 6; s += 1) {
      const angle = (s * Math.PI * 2) / 6 + game.elapsedTime * 2.5;
      ctx.lineTo(Math.cos(angle) * (w.radius + 3), Math.sin(angle) * (w.radius + 3));
      const midAngle = angle + Math.PI / 6;
      ctx.lineTo(Math.cos(midAngle) * (w.radius - 4), Math.sin(midAngle) * (w.radius - 4));
    }
    ctx.closePath();
    ctx.fill();

    // Inner core
    ctx.fillStyle = "#fda4af";
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Render the current frame onto the canvas.
 */
function render() {
  const { ctx } = game;
  if (!ctx) return;

  ctx.clearRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);
  renderBackdrop(ctx);
  renderGardenScenery(ctx);

  if (game.state !== GAME_STATES.TITLE) {
    renderGardenPreview(ctx);
    renderObstacles(ctx);
    renderMovingBlockers(ctx);
    renderPuzzle(ctx);
    renderPlants(ctx);
    renderWaterDroplets(ctx);
    renderGoldenFirefly(ctx);
    renderThornWisps(ctx);
    renderFlightParticles(ctx);
    renderMagicBursts(ctx);
    renderFairy(ctx, game.player);
    renderFloatingEffects(ctx);
  }
}

/**
 * Main requestAnimationFrame loop.
 * @param {number} timestamp
 */
function gameLoop(timestamp) {
  if (!game.lastTimestamp) {
    game.lastTimestamp = timestamp;
  }

  const rawDelta = (timestamp - game.lastTimestamp) / 1000;
  const dt = Math.min(Math.max(rawDelta, 0), CONFIG.MAX_DELTA_SECONDS);
  game.lastTimestamp = timestamp;

  update(dt);
  render();

  game.animationFrameId = window.requestAnimationFrame(gameLoop);
}

/**
 * Initialize canvas context, UI controls, initial state, and start the loop.
 */
function initGame() {
  const canvas = document.getElementById("gameCanvas");
  if (!canvas) {
    console.error("Game canvas element (#gameCanvas) not found.");
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("Unable to acquire 2D rendering context.");
    return;
  }

  canvas.width = CONFIG.CANVAS_WIDTH;
  canvas.height = CONFIG.CANVAS_HEIGHT;

  game.canvas = canvas;
  game.ctx = ctx;
  game.ambientSparkles = createAmbientSparkles(CONFIG.AMBIENT_SPARKLE_COUNT);
  game.touchControlsEnabled =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;
  game.lastTimestamp = 0;

  cacheDOMElements();
  loadBestScore();
  bindUIEvents();
  selectLevel(1);
  syncUI();

  if (game.animationFrameId !== null) {
    window.cancelAnimationFrame(game.animationFrameId);
  }
  game.animationFrameId = window.requestAnimationFrame(gameLoop);
}

window.addEventListener("DOMContentLoaded", initGame);

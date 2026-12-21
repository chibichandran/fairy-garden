"use strict";

/**
 * Fairy Garden – The Magical Plant Rescue
 * Phase 2: Game Interface, Screens, HUD & Interactive Navigation
 */

const CONFIG = {
  CANVAS_WIDTH: 960,
  CANVAS_HEIGHT: 540,
  MAX_DELTA_SECONDS: 0.05,
  AMBIENT_SPARKLE_COUNT: 28,
  PLAYER_SPEED: 235,
  PLAYER_RADIUS: 20,
  PLAYFIELD_TOP_MARGIN: 68,
  PLAYFIELD_PADDING: 28,
};

const GAME_STATES = {
  TITLE: "title",
  PLAYING: "playing",
  PAUSED: "paused",
  LEVEL_COMPLETE: "level_complete",
  GAME_OVER: "game_over",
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

const game = {
  canvas: null,
  ctx: null,
  state: GAME_STATES.TITLE,
  currentLevel: 1,
  selectedLevel: 1,
  score: 0,
  magicEnergy: 0,
  plantsRestored: 0,
  totalPlants: LEVEL_DEFINITIONS[1].totalPlants,
  timeRemaining: null,
  elapsedTime: 0,
  lastTimestamp: 0,
  animationFrameId: null,
  ambientSparkles: [],
  player: null,
  magicBursts: [],
  instructionsOpen: false,
  touchControlsEnabled: false,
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
    "hudTimerValue",
    "touchToggleBtn",
    "pauseBtn",
    "restartBtn",
    "titleScreen",
    "selectLevel1Btn",
    "selectLevel2Btn",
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
    "nextLevelBtn",
    "completeReplayBtn",
    "completeMenuBtn",
    "gameOverScreen",
    "gameOverMessage",
    "gameOverScoreValue",
    "gameOverPlantsValue",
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
  if (ui.hudPlantsValue) {
    ui.hudPlantsValue.textContent = `${game.plantsRestored} / ${game.totalPlants}`;
  }
  if (ui.hudTimerValue) {
    ui.hudTimerValue.textContent = formatTime(game.timeRemaining);
  }
  if (ui.pauseBtn) {
    ui.pauseBtn.textContent =
      game.state === GAME_STATES.PAUSED ? "Resume" : "Pause";
  }

  if (ui.completeScoreValue) {
    ui.completeScoreValue.textContent = String(game.score);
  }
  if (ui.completePlantsValue) {
    ui.completePlantsValue.textContent = `${game.plantsRestored} / ${game.totalPlants}`;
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
    speed: CONFIG.PLAYER_SPEED,
    facing: 1,
    wingPhase: 0,
    castCooldown: 0,
    isMoving: false,
  };
}

/**
 * Spawn a brief sparkle ring when the fairy uses magic / interacts.
 */
function spawnMagicBurst(x, y) {
  game.magicBursts.push({
    x,
    y,
    age: 0,
    duration: 0.45,
    maxRadius: 46,
  });
}

/**
 * Start or restart a given level.
 */
function startLevel(levelNumber) {
  const def = LEVEL_DEFINITIONS[levelNumber] || LEVEL_DEFINITIONS[1];
  game.currentLevel = def.id;
  game.selectedLevel = def.id;
  game.score = 0;
  game.magicEnergy = 0;
  game.plantsRestored = 0;
  game.totalPlants = def.totalPlants;
  game.timeRemaining = def.timeLimit;
  game.player = createFairyPlayer();
  game.magicBursts = [];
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
        startLevel(nextId);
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
 * Update fairy player movement, bounds clamping, and magic pulse animation.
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

  player.isMoving = moveX !== 0 || moveY !== 0;

  if (moveX !== 0 && moveY !== 0) {
    moveX *= Math.SQRT1_2;
    moveY *= Math.SQRT1_2;
  }

  if (moveX !== 0) {
    player.facing = moveX > 0 ? 1 : -1;
  }

  player.x += moveX * player.speed * dt;
  player.y += moveY * player.speed * dt;

  const minX = CONFIG.PLAYFIELD_PADDING + player.radius;
  const maxX = CONFIG.CANVAS_WIDTH - CONFIG.PLAYFIELD_PADDING - player.radius;
  const minY = CONFIG.PLAYFIELD_TOP_MARGIN + player.radius;
  const maxY = CONFIG.CANVAS_HEIGHT - CONFIG.PLAYFIELD_PADDING - player.radius;

  player.x = Math.min(Math.max(player.x, minX), maxX);
  player.y = Math.min(Math.max(player.y, minY), maxY);

  const wingSpeed = player.isMoving ? 18 : 10;
  player.wingPhase += wingSpeed * dt;

  if (player.castCooldown > 0) {
    player.castCooldown = Math.max(0, player.castCooldown - dt);
  }

  if (input.interact && player.castCooldown === 0) {
    spawnMagicBurst(player.x + player.facing * 20, player.y - 4);
    player.castCooldown = 0.28;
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
  }

  for (let i = game.magicBursts.length - 1; i >= 0; i -= 1) {
    const burst = game.magicBursts[i];
    burst.age += dt;
    if (burst.age >= burst.duration) {
      game.magicBursts.splice(i, 1);
    }
  }
}

/**
 * Render the enchanted forest background.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderBackdrop(ctx) {
  const skyGradient = ctx.createLinearGradient(0, 0, 0, CONFIG.CANVAS_HEIGHT);
  skyGradient.addColorStop(0, "#102822");
  skyGradient.addColorStop(0.55, "#193c30");
  skyGradient.addColorStop(1, "#1e4b36");
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

  // Soft magical moonlight glow
  const moonGlow = ctx.createRadialGradient(780, 95, 12, 780, 95, 190);
  moonGlow.addColorStop(0, "rgba(255, 244, 196, 0.35)");
  moonGlow.addColorStop(1, "rgba(255, 244, 196, 0)");
  ctx.fillStyle = moonGlow;
  ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

  // Distant rolling garden hills
  ctx.fillStyle = "#163529";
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

  // Foreground mossy glade
  ctx.fillStyle = "#20543a";
  ctx.beginPath();
  ctx.moveTo(0, 455);
  ctx.quadraticCurveTo(320, 420, 640, 455);
  ctx.quadraticCurveTo(810, 472, CONFIG.CANVAS_WIDTH, 442);
  ctx.lineTo(CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);
  ctx.lineTo(0, CONFIG.CANVAS_HEIGHT);
  ctx.closePath();
  ctx.fill();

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
  ctx.fillStyle = "#f6d365";
  ctx.font = "600 13px 'Segoe UI', sans-serif";
  ctx.fillText(
    `Level ${levelDef.id}: ${levelDef.name}  •  Move: Arrows / WASD  •  Magic: Space`,
    CONFIG.CANVAS_WIDTH / 2,
    86
  );

  ctx.restore();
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
    ctx.strokeStyle = `rgba(246, 211, 101, ${(alpha * 0.85).toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = `rgba(126, 242, 194, ${(alpha * 0.32).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(burst.x, burst.y, radius * 0.55, 0, Math.PI * 2);
    ctx.fill();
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

  // Translucent fluttering fairy wings
  ctx.save();
  ctx.translate(-6, -4);
  ctx.rotate(-0.35 + wingFlap);
  ctx.fillStyle = "rgba(190, 255, 240, 0.62)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(-10, -8, 13, 7, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(-9, 6, 10, 5.5, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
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

  // Glowing wand
  ctx.strokeStyle = "#d9b36c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(6, 2);
  ctx.lineTo(18, -6);
  ctx.stroke();

  ctx.fillStyle = "#fff3a6";
  ctx.beginPath();
  ctx.arc(19, -7, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Render the current frame onto the canvas.
 */
function render() {
  const { ctx } = game;
  if (!ctx) return;

  ctx.clearRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);
  renderBackdrop(ctx);

  if (game.state !== GAME_STATES.TITLE) {
    renderGardenPreview(ctx);
    renderMagicBursts(ctx);
    renderFairy(ctx, game.player);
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
  bindUIEvents();
  selectLevel(1);
  syncUI();

  if (game.animationFrameId !== null) {
    window.cancelAnimationFrame(game.animationFrameId);
  }
  game.animationFrameId = window.requestAnimationFrame(gameLoop);
}

window.addEventListener("DOMContentLoaded", initGame);

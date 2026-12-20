"use strict";

/**
 * Fairy Garden – The Magical Plant Rescue
 * Phase 1: Core Game Architecture & Animation Loop
 */

const CONFIG = {
  CANVAS_WIDTH: 960,
  CANVAS_HEIGHT: 540,
  MAX_DELTA_SECONDS: 0.05,
  AMBIENT_SPARKLE_COUNT: 28,
};

const GAME_STATES = {
  TITLE: "title",
  PLAYING: "playing",
  PAUSED: "paused",
  LEVEL_COMPLETE: "level_complete",
  GAME_OVER: "game_over",
};

const game = {
  canvas: null,
  ctx: null,
  state: GAME_STATES.TITLE,
  currentLevel: 1,
  score: 0,
  magicEnergy: 0,
  plantsRestored: 0,
  totalPlants: 0,
  elapsedTime: 0,
  lastTimestamp: 0,
  animationFrameId: null,
  ambientSparkles: [],
};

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
 * Update game state for the current frame.
 * @param {number} dt - Delta time in seconds since the last frame.
 */
function update(dt) {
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
}

/**
 * Render the enchanted forest background and Phase 1 status preview.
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
 * Render the current frame onto the canvas.
 */
function render() {
  const { ctx } = game;
  if (!ctx) return;

  ctx.clearRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);
  renderBackdrop(ctx);

  // Phase 1 placeholder title banner on canvas
  ctx.save();
  ctx.textAlign = "center";

  ctx.fillStyle = "rgba(10, 24, 19, 0.62)";
  ctx.beginPath();
  ctx.roundRect(190, 175, 580, 170, 18);
  ctx.fill();
  ctx.strokeStyle = "rgba(126, 242, 194, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#f6d365";
  ctx.font = "bold 34px 'Segoe UI', sans-serif";
  ctx.fillText("Fairy Garden", CONFIG.CANVAS_WIDTH / 2, 232);

  ctx.fillStyle = "#d9fff0";
  ctx.font = "20px 'Segoe UI', sans-serif";
  ctx.fillText("The Magical Plant Rescue", CONFIG.CANVAS_WIDTH / 2, 268);

  ctx.fillStyle = "#8ce9c0";
  ctx.font = "15px 'Segoe UI', sans-serif";
  ctx.fillText(
    "Phase 1: Core Architecture & Game Loop Ready",
    CONFIG.CANVAS_WIDTH / 2,
    312
  );
  ctx.restore();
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
 * Initialize canvas context, initial state, and start the loop.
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
  game.lastTimestamp = 0;

  if (game.animationFrameId !== null) {
    window.cancelAnimationFrame(game.animationFrameId);
  }
  game.animationFrameId = window.requestAnimationFrame(gameLoop);
}

window.addEventListener("DOMContentLoaded", initGame);

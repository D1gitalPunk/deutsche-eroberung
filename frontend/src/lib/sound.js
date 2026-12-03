import confetti from "canvas-confetti";
import { thump } from "@/lib/music";

let ctx;
const isMuted = () => localStorage.getItem("de-muted") === "1";
const tone = (f, at, dur, type = "sine", vol = 0.12) => {
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(vol, ctx.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + at); o.stop(ctx.currentTime + at + dur + 0.02);
};
const play = (notes) => {
  if (isMuted()) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    notes.forEach(([f, at, dur, type, vol]) => tone(f, at, dur, type, vol));
  } catch { /* audio unavailable */ }
};

export const sfx = {
  correct: () => play([[660, 0, 0.1, "triangle"], [990, 0.09, 0.18, "triangle"]]),
  wrong: () => play([[220, 0, 0.18, "square", 0.06], [165, 0.14, 0.25, "square", 0.06]]),
  combo: () => {
    play([[587, 0, 0.1, "triangle"], [880, 0.12, 0.25, "triangle"]]);
    if (!isMuted() && ctx) [0, 0.14, 0.28, 0.5].forEach((t, k) => thump(ctx.currentTime + t, k === 3 ? 0.45 : 0.3, ctx));
  },
  star: (i = 0) => play([[880 + i * 220, 0, 0.25, "sine", 0.15]]),
  chest: () => play([[523, 0, 0.1], [659, 0.1, 0.1], [784, 0.2, 0.1], [1047, 0.3, 0.35]]),
  rankup: () => play([[392, 0, 0.15, "triangle"], [523, 0.15, 0.15, "triangle"], [659, 0.3, 0.15, "triangle"], [784, 0.45, 0.5, "triangle"]]),
  tap: () => play([[440, 0, 0.05, "sine", 0.05]]),
};

export const burst = (opts = {}) => confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 }, colors: ["#4F7A3A", "#2F5D8A", "#D4A648", "#9E2F2A", "#B8692A"], ...opts });

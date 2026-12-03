let ctx; let timer = null; let master; let step = 0;
const isMuted = () => localStorage.getItem("de-muted") === "1";
const SCALE = [146.83, 164.81, 174.61, 196, 220, 246.94, 261.63, 293.66, 329.63, 349.23];
const MELODY = [7, 6, 4, 5, 4, 3, 2, 0, 2, 3, 4, 2, 3, 1, 0, -1, 4, 5, 7, 6, 4, 3, 4, -1, 2, 4, 3, 2, 1, 0, 0, -1];
const BEAT = 0.55;

const pluck = (f, at, vol = 0.05) => {
  const o = ctx.createOscillator(); const g = ctx.createGain(); const lp = ctx.createBiquadFilter();
  o.type = "triangle"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = 1800;
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, at + 1.1);
  o.connect(lp).connect(g).connect(master); o.start(at); o.stop(at + 1.2);
};
const drone = () => {
  [73.42, 110].forEach((f) => {
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = f;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 320;
    g.gain.value = 0.018; o.connect(lp).connect(g).connect(master); o.start();
  });
};
export const thump = (at, vol = 0.25, ctxOverride) => {
  const c = ctxOverride || ctx; const dest = ctxOverride ? c.destination : master;
  const o = c.createOscillator(); const g = c.createGain();
  o.type = "sine"; o.frequency.setValueAtTime(130, at); o.frequency.exponentialRampToValueAtTime(48, at + 0.25);
  g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.35);
  o.connect(g).connect(dest); o.start(at); o.stop(at + 0.4);
};
const tick = () => {
  const now = ctx.currentTime + 0.05;
  for (let k = 0; k < 4; k++) {
    const n = MELODY[step % MELODY.length]; const at = now + k * BEAT;
    if (n >= 0) pluck(SCALE[n], at);
    if (step % 8 === 0) pluck(SCALE[0] / 2, at, 0.06);
    if (step % 4 === 0) thump(at, 0.05);
    step++;
  }
};

export const startMusic = () => {
  if (isMuted() || timer) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (!master) { master = ctx.createGain(); master.gain.value = 0.7; master.connect(ctx.destination); drone(); }
    ctx.resume(); master.gain.setTargetAtTime(0.7, ctx.currentTime, 0.4);
    tick(); timer = setInterval(tick, BEAT * 4 * 1000);
  } catch { /* audio unavailable */ }
};
export const stopMusic = () => {
  if (timer) { clearInterval(timer); timer = null; }
  if (master) master.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
};

// WebAudio synth for every sound: rising find chimes, wrong buzz, hint shimmer, clock ticks, stamp thump.
let ctx = null;
let muted = false;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.18, slideTo = 0) {
  const a = audio();
  if (!a || muted) return;
  const t = a.currentTime + start;
  const o = a.createOscillator();
  const v = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  v.gain.setValueAtTime(0.0001, t);
  v.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(v).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const note = (step) => 523.25 * 2 ** (SCALE[Math.min(step, SCALE.length - 1)] / 12);

// A three-note arpeggio that starts higher the longer the streak.
export function chimeFound(streak) {
  const base = Math.min(streak - 1, 7);
  [0, 1, 2].forEach((k) => tone(note(base + k), k * 0.07, 0.35, 'triangle', 0.2));
  tone(note(base + 3) * 2, 0.21, 0.4, 'sine', 0.08);
}

export function buzzWrong() {
  tone(180, 0, 0.25, 'sawtooth', 0.12, 90);
}

export function shimmerHint() {
  for (let k = 0; k < 5; k++) tone(1200 + k * 220, k * 0.04, 0.25, 'sine', 0.05);
}

export function tickClock(urgent) {
  tone(urgent ? 1400 : 900, 0, 0.05, 'square', 0.04);
}

export function thumpStamp() {
  tone(120, 0, 0.3, 'sine', 0.35, 50);
  tone(60, 0.02, 0.25, 'triangle', 0.2);
  [0, 4, 7, 12].forEach((s, k) => tone(523.25 * 2 ** (s / 12), 0.25 + k * 0.09, 0.5, 'triangle', 0.14));
}

export function blipUi() {
  tone(660, 0, 0.06, 'triangle', 0.08);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

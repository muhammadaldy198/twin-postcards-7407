// Saved progress in localStorage: unlocked postcards, stars and best scores, daily stamps, endless record.
const KEY = 'twin-postcards-album-v1';

function blank() {
  return { unlocked: 1, levels: {}, stamps: [], endlessBest: 0 };
}

export function loadProgress() {
  try {
    return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return blank();
  }
}

export function saveProgress(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* private mode: play on without saving */ }
}

// Stars for a clear: 3 = no hints and half the clock left, 2 = at most one hint or a quarter left, else 1.
export function starsFor({ hintsUsed, timeLeft, seconds }) {
  const share = timeLeft / seconds;
  if (hintsUsed === 0 && share >= 0.5) return 3;
  if (hintsUsed <= 1 || share >= 0.25) return 2;
  return 1;
}

export function recordClear(p, levelNumber, id, stars, score) {
  const prev = p.levels[id] ?? { stars: 0, best: 0 };
  p.levels[id] = { stars: Math.max(prev.stars, stars), best: Math.max(prev.best, score) };
  p.unlocked = Math.max(p.unlocked, levelNumber + 1);
  saveProgress(p);
}

export function recordStamp(p, key) {
  if (!p.stamps.includes(key)) p.stamps.push(key);
  saveProgress(p);
}

export function recordEndless(p, cleared) {
  p.endlessBest = Math.max(p.endlessBest, cleared);
  saveProgress(p);
}

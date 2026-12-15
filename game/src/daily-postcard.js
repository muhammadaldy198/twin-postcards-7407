// Daily postcard: the date picks one scene and a subset of its changes, the same for every player.
import { LEVELS } from './level-catalog.js';
import { seeded } from './paint-kit.js';

export function dateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function hash(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

export function dailyPick(key = dateKey()) {
  const rnd = seeded(hash(`twin-postcards:${key}`));
  const pool = LEVELS.slice(1);
  const level = pool[Math.floor(rnd() * pool.length)];
  const ids = level.scene.diffs.map((d) => d.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const count = Math.min(ids.length, 6 + Math.floor(rnd() * 3));
  return { key, level, diffIds: ids.slice(0, count), seconds: 70 + count * 8 };
}

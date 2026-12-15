// Endless chain: shuffled postcards one after another; the clock carries over with a bonus per clear.
import { LEVELS } from './level-catalog.js';
import { seeded } from './paint-kit.js';

export const CARRY_BONUS = 25;
export const CHAIN_START_SECONDS = 75;
const DIFFS_PER_CARD = 6;

export function createChain(seed = Date.now()) {
  return { rnd: seeded(seed), cleared: 0, total: 0, lastId: null };
}

// The next postcard in the chain: a level (never the same twice in a row) and 6 of its changes.
export function nextLink(chain) {
  let level;
  do level = LEVELS[Math.floor(chain.rnd() * LEVELS.length)];
  while (level.scene.id === chain.lastId);
  chain.lastId = level.scene.id;
  const ids = level.scene.diffs.map((d) => d.id).sort(() => chain.rnd() - 0.5);
  return { level, diffIds: ids.slice(0, Math.min(ids.length, DIFFS_PER_CARD)) };
}

// Seconds the next link starts with after clearing one with `left` seconds remaining.
export function carryClock(chain, left) {
  chain.cleared += 1;
  return Math.round(left + CARRY_BONUS);
}

// The seven postcards in album order, with each level's clock, ghost rival and unlock rules.
import { seasidePostOffice } from './scene-seaside-post-office.js';
import { marketMorning } from './scene-market-morning.js';
import { clockworkBakery } from './scene-clockwork-bakery.js';
import { rainyGreenhouse } from './scene-rainy-greenhouse.js';
import { harborNoon } from './scene-harbor-noon.js';
import { mountainCableCars } from './scene-mountain-cable-cars.js';
import { festivalRooftops } from './scene-festival-rooftops.js';

// seconds: the clock; ghostPace: share of the clock the rival needs to find every difference.
export const LEVELS = [
  { scene: seasidePostOffice, seconds: 90, ghost: 'Postmaster Pip', ghostPace: 0.7 },
  { scene: marketMorning, seconds: 110, ghost: 'Granny Greengage', ghostPace: 0.68 },
  { scene: clockworkBakery, seconds: 140, ghost: 'Baker Brass', ghostPace: 0.66 },
  { scene: rainyGreenhouse, seconds: 145, ghost: 'Mossy Mabel', ghostPace: 0.64 },
  { scene: harborNoon, seconds: 150, ghost: 'Captain Gull', ghostPace: 0.62 },
  { scene: mountainCableCars, seconds: 155, ghost: 'Yodel Yuki', ghostPace: 0.6 },
  { scene: festivalRooftops, seconds: 160, ghost: 'Lantern Lou', ghostPace: 0.58 },
];

export const HINTS_PER_LEVEL = 3;

export function levelById(id) {
  return LEVELS.find((l) => l.scene.id === id) ?? LEVELS[0];
}

export function levelIndex(id) {
  return LEVELS.findIndex((l) => l.scene.id === id);
}

export function nextLevel(id) {
  return LEVELS[levelIndex(id) + 1] ?? null;
}

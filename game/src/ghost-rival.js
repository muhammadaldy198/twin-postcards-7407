// Ghost rival: a stamp that races along the progress track at the level's pace.
export const GHOST_BONUS = 300;

export function createGhost(name, total, seconds, pace) {
  return { name, total, finishAt: seconds * pace, elapsed: 0, beaten: false, won: false };
}

export function tickGhost(ghost, dt) {
  ghost.elapsed += dt;
  if (!ghost.beaten && ghost.elapsed >= ghost.finishAt) ghost.won = true;
}

// How many differences the ghost has "found" so far (fractional, for smooth movement).
export function ghostFound(ghost) {
  return Math.min(ghost.total, (ghost.elapsed / ghost.finishAt) * ghost.total);
}

// Called when the player clears the postcard: true if they beat the rival.
export function settleGhost(ghost) {
  ghost.beaten = !ghost.won;
  return ghost.beaten;
}

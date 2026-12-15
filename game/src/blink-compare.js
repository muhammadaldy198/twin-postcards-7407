// Blink compare: while held, the original panel flickers to the twin so changes pop.
// Classic modes get a 4 second blink budget per postcard; Blink mode is unlimited.
export const BLINK_BUDGET = 4;
const FLICKER_HZ = 5;

export function createBlink() {
  return { held: false, budget: BLINK_BUDGET, free: false, used: 0 };
}

export function resetBlink(blink, free) {
  blink.held = false;
  blink.free = free;
  blink.budget = BLINK_BUDGET;
}

export function setBlinkHeld(blink, held) {
  blink.held = held && (blink.free || blink.budget > 0);
  return blink.held;
}

// Spend budget while held; returns false when the budget runs dry.
export function tickBlink(blink, dt) {
  if (!blink.held) return false;
  blink.used += dt;
  if (!blink.free) {
    blink.budget = Math.max(0, blink.budget - dt);
    if (blink.budget === 0) blink.held = false;
  }
  return blink.held;
}

// Whether the original panel shows the twin image at time t (seconds).
export function showingTwin(blink, t) {
  return blink.held && Math.floor(t * FLICKER_HZ * 2) % 2 === 0;
}

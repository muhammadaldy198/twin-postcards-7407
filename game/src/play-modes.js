// The five ways to play an album page: what each mode changes about the clock, panels and scoring.
export const MODES = {
  classic: { id: 'classic', label: 'Classic', tag: 'SIDE BY SIDE', desc: 'Original left, twin right. Find every planted change.', clock: 1, scoreMult: 1, mirror: false, blinkFree: false },
  blink: { id: 'blink', label: 'Blink', tag: 'BLINK x1.5', desc: 'Hold SPACE to flicker the twin over the original. Shorter clock, 1.5x points.', clock: 0.8, scoreMult: 1.5, mirror: false, blinkFree: true },
  mirror: { id: 'mirror', label: 'Mirror', tag: 'MIRROR TWIN', desc: 'The twin is flipped left-to-right. Signs read backwards. 1.3x points.', clock: 1.1, scoreMult: 1.3, mirror: true, blinkFree: false },
  endless: { id: 'endless', label: 'Endless', tag: 'ENDLESS CHAIN', desc: 'Postcard after postcard. Leftover seconds carry over plus a bonus.', clock: 1, scoreMult: 1, mirror: false, blinkFree: false },
  daily: { id: 'daily', label: 'Daily Postcard', tag: 'DAILY POSTCARD', desc: "Today's scene and changes, the same for everyone. Earn the date stamp.", clock: 1, scoreMult: 1.2, mirror: false, blinkFree: false },
};

export function modeById(id) {
  return MODES[id] ?? MODES.classic;
}

// Mirror mode geometry: maps between scene space and the flipped twin panel.
import { W } from './paint-kit.js';

// A point on a panel (logical coords) to scene coords. Only the twin panel flips.
export function panelToScene(side, x, y, mirror) {
  return side === 'right' && mirror ? { x: W - x, y } : { x, y };
}

// A scene point to where it appears on the given panel.
export function sceneToPanel(side, x, y, mirror) {
  return side === 'right' && mirror ? { x: W - x, y } : { x, y };
}

// Draw an offscreen twin image onto a panel, flipped when mirror mode is on.
export function blitTwin(g, image, w, h, mirror) {
  if (!mirror) { g.drawImage(image, 0, 0, w, h); return; }
  g.save();
  g.translate(w, 0);
  g.scale(-1, 1);
  g.drawImage(image, 0, 0, w, h);
  g.restore();
}

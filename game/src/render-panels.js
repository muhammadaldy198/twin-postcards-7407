// Paints the two postcard panels each frame: cached original/twin images plus every marker on top.
import { W, H } from './paint-kit.js';
import { blitTwin, sceneToPanel } from './mirror-mode.js';
import { drawFoundRing, drawWrongMark, drawConfetti, drawScorePop } from './found-markers.js';
import { drawHintRing } from './hint-ring.js';

const LENS = 0.09; // lens radius as a share of panel width: an 18% wide lens
const ZOOM = 2;

function paintScene(scene, active, px, dpr) {
  const c = document.createElement('canvas');
  c.width = Math.round(px * dpr);
  c.height = Math.round(px * (H / W) * dpr);
  const g = c.getContext('2d');
  g.scale(c.width / W, c.height / H);
  g.lineCap = 'round';
  scene.draw(g, (id) => active.has(id));
  return c;
}

export function createPanels(left, right) {
  const P = { left, right, scene: null, active: new Set(), mirror: false, base: null, twin: null, cssW: 600 };

  P.setScene = (scene, activeIds, mirror) => {
    P.scene = scene;
    P.active = new Set(activeIds);
    P.mirror = mirror;
    P.rebuild();
  };

  P.rebuild = () => {
    if (!P.scene) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    P.base = paintScene(P.scene, new Set(), P.cssW, dpr);
    P.twin = paintScene(P.scene, P.active, P.cssW, dpr);
  };

  P.resize = (cssW) => {
    P.cssW = cssW;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const c of [left, right]) {
      c.style.width = `${cssW}px`;
      c.style.height = `${cssW * (H / W)}px`;
      c.width = Math.round(cssW * dpr);
      c.height = Math.round(cssW * (H / W) * dpr);
    }
    P.rebuild();
  };

  // Client pixel to logical panel coordinates.
  P.toLogical = (side, clientX, clientY) => {
    const r = (side === 'left' ? left : right).getBoundingClientRect();
    return { x: ((clientX - r.left) / r.width) * W, y: ((clientY - r.top) / r.height) * H };
  };

  P.clientPoint = (side, x, y) => {
    const r = (side === 'left' ? left : right).getBoundingClientRect();
    return { x: r.left + (x / W) * r.width, y: r.top + (y / H) * r.height };
  };

  P.draw = (view) => {
    for (const side of ['left', 'right']) {
      const c = side === 'left' ? left : right;
      const g = c.getContext('2d');
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, c.width, c.height);
      if (!P.base) continue;
      if (side === 'left') g.drawImage(view.blinkTwin ? P.twin : P.base, 0, 0, c.width, c.height);
      else blitTwin(g, P.twin, c.width, c.height, P.mirror);
      g.setTransform(c.width / W, 0, 0, c.height / H, 0, 0);
      const map = (x, y) => sceneToPanel(side, x, y, P.mirror);
      for (const d of view.diffs) {
        if (!view.found.has(d.id)) continue;
        const p = map(d.x, d.y);
        drawFoundRing(g, p.x, p.y, d.r, view.t - view.found.get(d.id));
      }
      if (view.hint) { const p = map(view.hint.x, view.hint.y); drawHintRing(g, view.hint, p.x, p.y, view.t); }
      for (const w of view.wrongs) if (w.side === side) drawWrongMark(g, w.x, w.y, view.t - w.at);
      drawConfetti(g, view.confetti, (x) => map(x, 0).x);
      for (const s of view.pops) { const p = map(s.x, s.y); drawScorePop(g, p.x, p.y, s.text, view.t - s.at, s.bad); }
      if (view.crosshair?.visible) drawCrosshair(g, view.crosshair, side, P.mirror);
      if (view.lens) drawLens(g, P, side, view.lens);
    }
  };
  return P;
}

function drawCrosshair(g, ch, side, mirror) {
  const own = ch.side === side;
  const scene = ch.side === 'right' && mirror ? { x: W - ch.x, y: ch.y } : { x: ch.x, y: ch.y };
  const p = sceneToPanel(side, scene.x, scene.y, mirror);
  g.save();
  g.globalAlpha = own ? 1 : 0.45;
  for (const [w, c] of [[6, '#ffffff'], [3, '#e8222a']]) {
    g.lineWidth = w; g.strokeStyle = c;
    g.beginPath(); g.arc(p.x, p.y, 16, 0, Math.PI * 2);
    g.moveTo(p.x - 26, p.y); g.lineTo(p.x - 8, p.y); g.moveTo(p.x + 8, p.y); g.lineTo(p.x + 26, p.y);
    g.moveTo(p.x, p.y - 26); g.lineTo(p.x, p.y - 8); g.moveTo(p.x, p.y + 8); g.lineTo(p.x, p.y + 26);
    g.stroke();
  }
  g.restore();
}

// Small twin magnifier: the same spot zoomed on both panels.
function drawLens(g, P, side, lens) {
  const sceneX = lens.side === 'right' && P.mirror ? W - lens.x : lens.x;
  const p = sceneToPanel(side, sceneX, lens.y, P.mirror);
  const r = W * LENS;
  g.save();
  g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#ffffff'; g.fillRect(p.x - r, p.y - r, r * 2, r * 2);
  g.translate(p.x, p.y); g.scale(ZOOM, ZOOM); g.translate(-p.x, -p.y);
  const src = side === 'left' ? P.base : P.twin;
  g.save();
  if (side === 'right' && P.mirror) { g.translate(W, 0); g.scale(-1, 1); }
  g.drawImage(src, 0, 0, W, H);
  g.restore();
  g.restore();
  g.lineWidth = 5; g.strokeStyle = '#2a2238';
  g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 2; g.strokeStyle = '#ffffff'; g.stroke();
}

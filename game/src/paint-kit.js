// Shared ink-and-gouache drawing helpers every postcard scene paints with.
// Scenes draw in a fixed 600 x 420 logical space; the panels scale it.

export const W = 600;
export const H = 420;
export const INK = '#2a2238';
export const FONT = '"Trebuchet MS", "Segoe UI", "Noto Sans", "DejaVu Sans", sans-serif';

function finish(g, fill, stroke, lw) {
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.lineWidth = lw; g.strokeStyle = stroke; g.lineJoin = 'round'; g.stroke(); }
}

export function box(g, x, y, w, h, fill, stroke = INK, lw = 2.5, r = 0) {
  g.beginPath();
  if (r) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h);
  finish(g, fill, stroke, lw);
}

export function dot(g, x, y, r, fill, stroke = INK, lw = 2) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  finish(g, fill, stroke, lw);
}

export function oval(g, x, y, rx, ry, fill, stroke = INK, lw = 2, rot = 0) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  finish(g, fill, stroke, lw);
}

export function shape(g, pts, fill, stroke = INK, lw = 2.5, close = true) {
  g.beginPath();
  g.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  if (close) g.closePath();
  finish(g, fill, stroke, lw);
}

export function line(g, x1, y1, x2, y2, color = INK, lw = 2.5) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.lineCap = 'round';
  g.lineWidth = lw;
  g.strokeStyle = color;
  g.stroke();
}

export function label(g, str, x, y, size, color = INK, align = 'center', weight = 800) {
  g.font = `${weight} ${size}px ${FONT}`;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(str, x, y);
}

export function sky(g, y0, y1, top, bottom) {
  const grad = g.createLinearGradient(0, y0, 0, y1);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, y0, W, y1 - y0);
}

export function band(g, x, y, w, h, top, bottom) {
  const grad = g.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(x, y, w, h);
}

export function sun(g, x, y, r, core = '#ffd23f') {
  g.save();
  g.globalAlpha = 0.35;
  dot(g, x, y, r * 1.5, '#fff3b0', null);
  g.restore();
  dot(g, x, y, r, core, '#e89a1c', 3);
}

export function cloud(g, x, y, s = 1, fill = '#ffffff') {
  g.beginPath();
  g.arc(x - 22 * s, y + 4 * s, 14 * s, 0, Math.PI * 2);
  g.arc(x, y - 6 * s, 20 * s, 0, Math.PI * 2);
  g.arc(x + 22 * s, y + 4 * s, 15 * s, 0, Math.PI * 2);
  g.rect(x - 22 * s, y + 2 * s, 44 * s, 16 * s);
  g.fillStyle = fill;
  g.fill();
}

// Striped awning with a scalloped hem; colours alternate per stripe.
export function awning(g, x, y, w, h, colors, stripes = 6) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = colors[i % colors.length];
    g.fillRect(x + i * sw, y, sw, h);
    g.beginPath();
    g.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI);
    g.fill();
  }
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + w, y);
  g.lineTo(x + w, y + h);
  for (let i = stripes - 1; i >= 0; i--) g.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI, false);
  g.closePath();
  g.lineWidth = 2.5;
  g.strokeStyle = INK;
  g.stroke();
}

export function pine(g, x, base, h, color = '#2f9e5b') {
  box(g, x - 4, base - 10, 8, 10, '#8a5a32', INK, 2);
  shape(g, [x, base - h, x + h * 0.32, base - 10, x - h * 0.32, base - 10], color, INK, 2.5);
  shape(g, [x, base - h, x + h * 0.2, base - h * 0.5, x - h * 0.2, base - h * 0.5], '#4cc27a', null);
}

export function flower(g, x, y, r, petal, centre = '#ffd23f') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    dot(g, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.8, petal, INK, 1.5);
  }
  dot(g, x, y, r * 0.7, centre, INK, 1.5);
}

// Deterministic pseudo-random numbers so both twins share every unplanted detail.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

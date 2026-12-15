// Hints: choose one unfound change and draw a pulsing dashed ring around it,
// sized so it never overlaps a found marker.
export const HINT_COST = 50;

export function pickHint(diffs, found, previous) {
  const open = diffs.filter((d) => !found.has(d.id));
  if (open.length === 0) return null;
  const keep = previous && open.find((d) => d.id === previous.id);
  if (keep) return previous;
  // Room around a candidate before its ring would touch a found ring (found rings are drawn at r + 12).
  const room = (t) => Math.min(Infinity, ...diffs.filter((d) => found.has(d.id)).map((d) => Math.hypot(d.x - t.x, d.y - t.y) - (d.r + 18)));
  const target = open.slice().sort((a, b) => (room(b) - b.r) - (room(a) - a.r))[0];
  const radius = Math.max(target.r + 4, Math.min(target.r + 26, room(target) - 8));
  return { id: target.id, x: target.x, y: target.y, r: radius };
}

export function drawHintRing(g, hint, x, y, t) {
  const pulse = 1 + 0.08 * Math.sin(t * 6);
  g.save();
  g.setLineDash([10, 7]);
  g.lineDashOffset = -t * 30;
  g.lineWidth = 7;
  g.strokeStyle = 'rgba(255,255,255,0.95)';
  g.beginPath(); g.arc(x, y, hint.r * pulse, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 4;
  g.strokeStyle = '#a23cff';
  g.stroke();
  g.restore();
}

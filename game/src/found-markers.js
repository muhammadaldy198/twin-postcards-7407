// Feedback drawn on the panels: gold found rings with check badges, wrong-click X and ink blots,
// confetti bursts and floating score pops.
const CONFETTI = ['#ff4f81', '#ffd23f', '#3fcf8e', '#3ab0ff', '#b06cff', '#ff8a3c'];

export function drawFoundRing(g, x, y, r, age) {
  const grow = Math.min(1, age / 0.25);
  const rr = (r + 12) * (0.6 + 0.4 * grow) + (1 - grow) * 14;
  g.save();
  g.lineWidth = 11;
  g.strokeStyle = 'rgba(42,34,56,0.9)';
  g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 7;
  g.strokeStyle = '#ffc928';
  g.stroke();
  g.lineWidth = 2;
  g.strokeStyle = '#fff6c2';
  g.beginPath(); g.arc(x, y, rr - 2, 0, Math.PI * 2); g.stroke();
  // check badge at the ring's upper right
  const bx = x + rr * 0.72, by = y - rr * 0.72;
  g.beginPath(); g.arc(bx, by, 12, 0, Math.PI * 2);
  g.fillStyle = '#22b455'; g.fill();
  g.lineWidth = 3; g.strokeStyle = '#ffffff'; g.stroke();
  g.beginPath(); g.moveTo(bx - 6, by); g.lineTo(bx - 1.5, by + 5); g.lineTo(bx + 6.5, by - 5);
  g.lineWidth = 3.5; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
  g.restore();
}

export function drawWrongMark(g, x, y, age) {
  const life = 1.4;
  if (age > life) return false;
  const fade = 1 - age / life;
  g.save();
  g.globalAlpha = fade * 0.55;
  g.fillStyle = '#2a2238';
  for (let k = 0; k < 6; k++) {
    const a = k * 1.05;
    g.beginPath(); g.arc(x + Math.cos(a) * 9, y + Math.sin(a) * 7, 7 + (k % 3) * 2, 0, Math.PI * 2); g.fill();
  }
  g.globalAlpha = Math.min(1, fade * 2);
  g.lineCap = 'round';
  for (const [w, c] of [[11, '#ffffff'], [7, '#e8222a']]) {
    g.lineWidth = w; g.strokeStyle = c;
    g.beginPath(); g.moveTo(x - 13, y - 13); g.lineTo(x + 13, y + 13); g.moveTo(x + 13, y - 13); g.lineTo(x - 13, y + 13); g.stroke();
  }
  g.restore();
  return true;
}

export function burstConfetti(list, x, y) {
  for (let k = 0; k < 26; k++) {
    const a = Math.random() * Math.PI * 2, s = 60 + Math.random() * 160;
    list.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, life: 0.9 + Math.random() * 0.4, age: 0, c: CONFETTI[k % CONFETTI.length], spin: Math.random() * 6 });
  }
}

export function stepConfetti(list, dt) {
  for (const p of list) { p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 320 * dt; }
  for (let i = list.length - 1; i >= 0; i--) if (list[i].age > list[i].life) list.splice(i, 1);
}

export function drawConfetti(g, list, mapX) {
  for (const p of list) {
    g.save();
    g.globalAlpha = 1 - p.age / p.life;
    g.translate(mapX(p.x), p.y);
    g.rotate(p.spin * p.age * 3);
    g.fillStyle = p.c;
    g.fillRect(-4, -2.5, 8, 5);
    g.restore();
  }
}

export function drawScorePop(g, x, y, text, age, bad = false) {
  if (age > 1) return false;
  g.save();
  g.globalAlpha = 1 - age;
  g.font = '900 26px "Trebuchet MS", "Noto Sans", sans-serif';
  g.textAlign = 'center';
  g.lineWidth = 6; g.strokeStyle = '#2a2238';
  g.strokeText(text, x, y - 30 - age * 40);
  g.fillStyle = bad ? '#ff5a5a' : '#ffe14d';
  g.fillText(text, x, y - 30 - age * 40);
  g.restore();
  return true;
}

// Postcard 3: a bakery run by a wall of brass gears. Eleven differences.
import { W, INK, box, dot, oval, shape, line, label, band } from './paint-kit.js';

function gear(g, x, y, r, teeth, fill) {
  g.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 ? r : r + 5;
    g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  g.closePath();
  g.fillStyle = fill; g.fill();
  g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
  dot(g, x, y, r * 0.35, '#fff3d6', INK, 2);
}

function croissant(g, x, y, tilt) {
  g.save(); g.translate(x, y); g.rotate(tilt);
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (1.15 + i * 0.175);
    const s = i === 2 ? 9 : i === 1 || i === 3 ? 7.5 : 5.5;
    oval(g, Math.cos(a) * 12, Math.sin(a) * 12 + 8, s, s * 0.8, '#e9a04a', INK, 1.8, a);
  }
  g.restore();
}

function cupcake(g, x, cherry) {
  shape(g, [x - 13, 232, x + 13, 232, x + 9, 248, x - 9, 248], '#5bc0ff', INK, 2);
  g.beginPath(); g.arc(x, 232, 14, Math.PI, 0); g.closePath();
  g.fillStyle = '#ffd0e4'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
  if (cherry) dot(g, x, 214, 4.5, '#e8222a', INK, 1.5);
}

export const clockworkBakery = {
  id: 'bakery',
  title: 'Clockwork Bakery',
  blurb: 'Gears tick, bread rises, the menu keeps changing.',
  diffs: [
    { id: 'clock', name: 'Minute hand', x: 300, y: 90, r: 40 },
    { id: 'gear', name: 'Small gear', x: 238, y: 128, r: 22 },
    { id: 'cherry', name: 'Cupcake cherry', x: 270, y: 214, r: 13 },
    { id: 'cake', name: 'Cake layer', x: 390, y: 216, r: 33 },
    { id: 'price', name: 'Pie price', x: 560, y: 114, r: 16 },
    { id: 'baguette', name: 'Baguette count', x: 81, y: 70, r: 28 },
    { id: 'hours', name: 'Opening hours', x: 540, y: 239, r: 16 },
    { id: 'lamp', name: 'Lamp shade', x: 190, y: 32, r: 34 },
    { id: 'croissant', name: 'Croissant turned', x: 95, y: 163, r: 28 },
    { id: 'register', name: 'Till total', x: 449, y: 220, r: 18 },
    { id: 'sack', name: 'Sack stripe', x: 75, y: 358, r: 33 },
  ],
  draw(g, on) {
    band(g, 0, 0, W, 300, '#fff1d6', '#ffdcae');
    for (let x = 15; x < W; x += 30) box(g, x, 0, 10, 300, 'rgba(255,190,140,0.25)', null);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 20; c++) box(g, c * 30, 300 + r * 30, 30, 30, (r + c) % 2 ? '#ffb3c7' : '#fff7f0', null);
    line(g, 0, 300, W, 300, INK, 3);

    gear(g, 225, 60, 20, 10, '#e0a63a');
    gear(g, 378, 58, 18, 9, '#d18f2a');
    gear(g, 360, 130, 13, 8, '#e0a63a');
    if (!on('gear')) gear(g, 238, 128, 12, 7, '#c9822b');
    dot(g, 300, 90, 46, '#c98a2f', INK, 3);
    dot(g, 300, 90, 38, '#fffaf0', INK, 2);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(g, 300 + Math.cos(a) * 31, 90 + Math.sin(a) * 31, 300 + Math.cos(a) * 35, 90 + Math.sin(a) * 35, INK, i % 3 ? 1.5 : 3);
    }
    line(g, 300, 90, 314, 100, INK, 4);
    const mA = on('clock') ? -Math.PI / 6 : -Math.PI / 2;
    line(g, 300, 90, 300 + Math.cos(mA) * 29, 90 + Math.sin(mA) * 29, '#c2185b', 3);
    dot(g, 300, 90, 4, INK, null);

    for (const [lx, id] of [[190, 'lamp'], [410, null]]) {
      line(g, lx, 0, lx, 20, INK, 2);
      shape(g, [lx - 18, 20, lx + 18, 20, lx + 28, 44, lx - 28, 44], id && on(id) ? '#3fcf8e' : '#ff6b6b', INK, 2.5);
      dot(g, lx, 48, 5, '#fff3a6', INK, 1.5);
    }

    // Shelves of bread
    for (const sy of [110, 180, 250]) box(g, 18, sy, 144, 8, '#a8693a', INK, 2.5);
    const bag = [[48, -0.2], [64, 0.05], [81, 0.3]];
    bag.forEach(([bx, rot], i) => { if (!(i === 2 && on('baguette'))) oval(g, bx, 72, 6.5, 22, '#e9a04a', INK, 2, rot); });
    box(g, 36, 86, 60, 24, '#c98a4a', INK, 2.5, 4);
    for (let k = 0; k < 3; k++) line(g, 40 + k * 20, 90, 52 + k * 20, 106, '#9a6230', 2);
    oval(g, 125, 98, 22, 12, '#d98c3a', INK, 2);
    for (let k = 0; k < 3; k++) line(g, 112 + k * 10, 92, 118 + k * 10, 104, '#ffe0b0', 2);
    croissant(g, 45, 163, 0);
    croissant(g, 95, 163, on('croissant') ? -0.45 : 0.45);
    croissant(g, 140, 163, 0);
    for (const px of [48, 96]) {
      g.beginPath(); g.arc(px - 8, 236, 9, 0, Math.PI * 2); g.arc(px + 8, 236, 9, 0, Math.PI * 2);
      g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); g.strokeStyle = '#b8682a'; g.lineWidth = 4; g.stroke();
    }
    box(g, 128, 214, 26, 36, 'rgba(200,240,255,0.8)', INK, 2, 6);
    dot(g, 141, 236, 6, '#a8693a', INK, 1.5);

    // Chalkboard menu
    box(g, 455, 48, 130, 130, '#a8693a', INK, 3, 4);
    box(g, 463, 56, 114, 114, '#2f5d50', null);
    label(g, 'MENU', 520, 70, 16, '#ffffff');
    const rows = [['BUN', '2'], ['PIE', on('price') ? '8' : '6'], ['TART', '4'], ['CAKE', '9']];
    rows.forEach(([n, p], i) => {
      label(g, n, 472, 92 + i * 22, 14, '#fff3c4', 'left');
      label(g, p, 560, 92 + i * 22, 15, '#ffd23f');
    });

    // Door with sign
    box(g, 495, 190, 90, 110, '#7a4b8c', INK, 3, 4);
    box(g, 505, 200, 70, 48, '#bfe9ff', INK, 2, 3);
    dot(g, 576, 262, 4, '#ffd23f', INK, 1.5);
    line(g, 525, 200, 540, 210, INK, 1.5); line(g, 555, 200, 540, 210, INK, 1.5);
    box(g, 512, 210, 56, 38, '#ffffff', INK, 2, 4);
    label(g, 'OPEN', 540, 223, 14, '#2fa36b');
    label(g, on('hours') ? '8-5' : '8-6', 540, 239, 11, INK);

    // Counter, display case, cake and till
    box(g, 150, 250, 320, 14, '#a8693a', INK, 3);
    box(g, 156, 264, 308, 66, '#ff9fb5', INK, 3);
    for (let k = 0; k < 7; k++) box(g, 166 + k * 44, 272, 30, 50, '#ffc2d1', INK, 1.5, 6);
    box(g, 182, 202, 156, 48, 'rgba(210,245,255,0.55)', INK, 2.5, 4);
    [200, 235, 270, 305].forEach((x, i) => cupcake(g, x, !(i === 2 && on('cherry'))));
    line(g, 190, 206, 206, 222, 'rgba(255,255,255,0.9)', 3);
    box(g, 386, 230, 8, 16, '#d0d0e0', INK, 2);
    oval(g, 390, 248, 34, 4, '#e0e0f0', INK, 2);
    box(g, 358, 226, 64, 18, '#f5d0a0', INK, 2, 3);
    box(g, 362, 208, 56, 18, on('cake') ? '#7bd389' : '#ff6b9a', INK, 2, 3);
    box(g, 366, 192, 48, 16, '#fff7f0', INK, 2, 3);
    line(g, 390, 192, 390, 182, '#5bc0ff', 3);
    dot(g, 390, 178, 3, '#ffb31a', null);
    box(g, 428, 210, 42, 40, '#5f6b8a', INK, 2.5, 4);
    box(g, 432, 214, 34, 13, '#1d2b3a', null);
    label(g, on('register') ? '12.80' : '12.50', 449, 221, 10, '#7dff9a');
    for (let k = 0; k < 3; k++) box(g, 434 + k * 11, 232, 8, 6, '#ffd23f', INK, 1);

    // Flour sacks
    shape(g, [48, 400, 44, 336, 58, 322, 92, 322, 106, 336, 102, 400], '#f3ead8', INK, 2.5);
    box(g, 48, 350, 54, 16, on('sack') ? '#e8483f' : '#3a7bd5', INK, 2);
    label(g, 'FLOUR', 75, 358, 11, '#ffffff');
    shape(g, [116, 404, 114, 356, 124, 346, 150, 346, 160, 356, 158, 404], '#efe1c4', INK, 2.5);
    oval(g, 260, 380, 40, 10, '#d9a066', INK, 2);
    line(g, 210, 380, 222, 380, INK, 4); line(g, 298, 380, 310, 380, INK, 4);
  },
};

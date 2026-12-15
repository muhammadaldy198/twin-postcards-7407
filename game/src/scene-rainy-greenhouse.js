// Postcard 4: potting bench in a glasshouse while summer rain streaks the panes. Eleven differences.
import { W, INK, box, dot, oval, shape, line, label, sky, band, flower, seeded } from './paint-kit.js';

function pot(g, x, colour) {
  shape(g, [x - 24, 226, x + 24, 226, x + 18, 262, x - 18, 262], colour, INK, 2.5);
  box(g, x - 27, 222, 54, 9, colour, INK, 2.5, 2);
}

export const rainyGreenhouse = {
  id: 'greenhouse',
  title: 'Rainy Greenhouse',
  blurb: 'Summer rain on the glass, seedlings everywhere.',
  diffs: [
    { id: 'cactus', name: 'Cactus arm', x: 79, y: 196, r: 20 },
    { id: 'petal', name: 'Flower colour', x: 150, y: 172, r: 22 },
    { id: 'pot', name: 'Pot colour', x: 240, y: 242, r: 38 },
    { id: 'leaf', name: 'Missing leaf', x: 347, y: 172, r: 20 },
    { id: 'label', name: 'Plant label', x: 432, y: 214, r: 18 },
    { id: 'tomato', name: 'Tomato count', x: 522, y: 190, r: 15 },
    { id: 'basket', name: 'Basket bloom', x: 322, y: 66, r: 16 },
    { id: 'thermo', name: 'Thermometer', x: 405, y: 124, r: 30 },
    { id: 'snail', name: 'Snail shell', x: 540, y: 150, r: 20 },
    { id: 'can', name: 'Watering can', x: 96, y: 370, r: 36 },
    { id: 'frog', name: 'Frog', x: 482, y: 378, r: 26 },
  ],
  draw(g, on) {
    sky(g, 0, 250, '#c9f1ec', '#effcf6');
    const rnd = seeded(41);
    for (let i = 0; i < 70; i++) {
      const x = rnd() * W, y = rnd() * 230;
      line(g, x, y, x - 3, y + 14, 'rgba(90,160,200,0.45)', 1.5);
    }
    // Glass frame
    for (let x = 0; x <= W; x += 100) line(g, x, 0, x, 222, '#ffffff', 7);
    line(g, 0, 118, W, 118, '#ffffff', 6);
    for (let x = 0; x <= W; x += 100) line(g, x, 0, x, 222, '#9fb8c6', 1.5);
    shape(g, [0, 0, W, 0, W, 14, 0, 14], '#ffffff', '#9fb8c6', 1.5);

    // Hanging basket
    line(g, 300, 14, 280, 66, INK, 1.5); line(g, 300, 14, 320, 66, INK, 1.5);
    g.beginPath(); g.arc(300, 66, 28, 0, Math.PI); g.closePath(); g.fillStyle = '#a8693a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke();
    for (const [fx, c] of [[280, '#ff6b9a'], [300, '#ffd23f']]) flower(g, fx, 62, 6, c);
    if (on('basket')) flower(g, 322, 64, 6, '#b06cff');
    line(g, 274, 70, 268, 96, '#2fa36b', 3); line(g, 326, 70, 334, 92, '#2fa36b', 3);

    // Thermometer and snail on the glass
    box(g, 396, 80, 18, 70, '#ffffff', INK, 2, 9);
    dot(g, 405, 152, 9, '#ff3b3b', INK, 2);
    const top = on('thermo') ? 100 : 126;
    box(g, 402, top, 6, 150 - top, '#ff3b3b', null);
    for (let k = 0; k < 5; k++) line(g, 410, 92 + k * 11, 414, 92 + k * 11, INK, 1.2);
    oval(g, 534, 160, 16, 5, '#c9b38f', INK, 1.5);
    dot(g, 540, 150, 10, on('snail') ? '#ff8ad8' : '#f5a623', INK, 2);
    g.beginPath(); g.arc(540, 150, 5, 0, Math.PI * 1.5); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke();
    line(g, 522, 158, 518, 148, INK, 1.5); line(g, 525, 158, 524, 148, INK, 1.5);

    // Bench
    box(g, 14, 262, 572, 12, '#a8693a', INK, 3);
    for (const lx of [36, 300, 560]) box(g, lx - 5, 274, 10, 56, '#8a5a32', INK, 2.5);
    band(g, 0, 330, W, 90, '#b7d9b0', '#8fc28a');
    const r2 = seeded(9);
    for (let i = 0; i < 50; i++) dot(g, r2() * W, 336 + r2() * 80, 2.2, '#77a873', null);

    // Pot 1: cactus
    pot(g, 60, '#e07a4a');
    box(g, 50, 160, 20, 64, '#3fbf6a', INK, 2.5, 10);
    box(g, 32, 180, 12, 26, '#3fbf6a', INK, 2.5, 6); line(g, 38, 206, 50, 206, INK, 2.5);
    if (!on('cactus')) { box(g, 76, 184, 12, 22, '#3fbf6a', INK, 2.5, 6); line(g, 70, 202, 82, 202, INK, 2.5); }
    for (let k = 0; k < 4; k++) line(g, 56 + (k % 2) * 8, 170 + k * 12, 58 + (k % 2) * 8, 172 + k * 12, INK, 1.5);
    // Pot 2: daisy
    pot(g, 150, '#ffcf5a');
    line(g, 150, 222, 150, 180, '#2fa36b', 3);
    oval(g, 140, 204, 10, 4, '#3fbf6a', INK, 1.5, -0.5);
    flower(g, 150, 172, 8, on('petal') ? '#b06cff' : '#ff4f5e');
    // Pot 3: fern
    pot(g, 240, on('pot') ? '#3a8ee0' : '#e07a4a');
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.45; oval(g, 240 + Math.cos(a) * 22, 214 + Math.sin(a) * 22, 6, 20, '#2fa36b', INK, 1.8, a + Math.PI / 2); }
    // Pot 4: tall leafy plant
    pot(g, 330, '#ff9fb5');
    line(g, 330, 222, 330, 140, '#2fa36b', 3.5);
    oval(g, 313, 196, 16, 6, '#3fbf6a', INK, 1.8, -0.4);
    oval(g, 314, 160, 15, 6, '#3fbf6a', INK, 1.8, -0.5);
    oval(g, 346, 194, 16, 6, '#3fbf6a', INK, 1.8, 0.4);
    if (!on('leaf')) oval(g, 346, 172, 15, 6, '#3fbf6a', INK, 1.8, 0.5);
    oval(g, 330, 136, 7, 12, '#3fbf6a', INK, 1.8);
    // Pot 5: seedling tray with label
    pot(g, 420, '#e07a4a');
    for (let k = 0; k < 4; k++) { line(g, 404 + k * 10, 222, 404 + k * 10, 204, '#2fa36b', 2); oval(g, 404 + k * 10, 202, 5, 3, '#3fbf6a', INK, 1.2); }
    line(g, 432, 226, 432, 220, INK, 2);
    box(g, 421, 206, 24, 16, '#ffffff', INK, 1.8, 2);
    label(g, on('label') ? '1' : '7', 433, 214, 12, '#1d4fa8');
    // Pot 6: tomatoes
    pot(g, 510, '#ffcf5a');
    line(g, 510, 222, 510, 160, '#2fa36b', 3); line(g, 510, 190, 524, 178, '#2fa36b', 2.5);
    oval(g, 496, 174, 12, 5, '#3fbf6a', INK, 1.5, 0.4);
    dot(g, 500, 198, 7, '#ff3b3b', INK, 1.8);
    dot(g, 512, 208, 7, '#ff3b3b', INK, 1.8);
    if (!on('tomato')) dot(g, 522, 190, 7, '#ff3b3b', INK, 1.8);

    // Floor props
    box(g, 72, 352, 48, 38, on('can') ? '#ffd23f' : '#3fbf6a', INK, 2.5, 6);
    line(g, 120, 360, 140, 344, INK, 4);
    box(g, 136, 338, 10, 10, '#9fb8c6', INK, 1.5, 2);
    g.beginPath(); g.arc(96, 352, 14, Math.PI, 0); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    if (!on('frog')) {
      oval(g, 482, 384, 18, 11, '#5fd068', INK, 2.5);
      dot(g, 474, 370, 6, '#5fd068', INK, 2); dot(g, 490, 370, 6, '#5fd068', INK, 2);
      dot(g, 474, 370, 2.4, INK, null); dot(g, 490, 370, 2.4, INK, null);
      g.beginPath(); g.arc(482, 382, 6, 0.2, Math.PI - 0.2); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke();
    }
    for (let k = 0; k < 3; k++) box(g, 230 + k * 36, 372, 28, 30, '#e07a4a', INK, 2, 3);
    oval(g, 388, 398, 30, 9, '#7fc8ff', '#5aa0d0', 1.5);
    label(g, 'SEEDS', 280, 362, 12, '#7a4b8c');
  },
};

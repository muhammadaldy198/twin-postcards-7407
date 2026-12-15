// Postcard 2: three market stalls under bunting on a cobbled square. Seven differences.
import { W, INK, box, dot, oval, shape, line, label, sky, band, awning, flower, seeded } from './paint-kit.js';

const BUNT = ['#ff4f81', '#ffd23f', '#3ab0ff', '#3fcf8e'];
const buntX = (i) => 25 + i * 50;
const buntY = (x) => 22 + 12 * Math.sin((Math.PI * x) / W);

export const marketMorning = {
  id: 'market',
  title: 'Market Morning',
  blurb: 'Fruit, cheese and flowers before the crowds.',
  diffs: [
    { id: 'shutter', name: 'Shutter colour', x: 41, y: 87, r: 33 },
    { id: 'bunting', name: 'Bunting flag', x: buntX(7), y: buntY(buntX(7)) + 10, r: 22 },
    { id: 'apple', name: 'Missing apple', x: 101, y: 226, r: 18 },
    { id: 'price', name: 'Cheese price', x: 330, y: 228, r: 32 },
    { id: 'scale', name: 'Scale needle', x: 250, y: 216, r: 20 },
    { id: 'flower', name: 'Tulip colour', x: 540, y: 248, r: 16 },
    { id: 'cat', name: 'Cat tail', x: 215, y: 366, r: 46 },
  ],
  draw(g, on) {
    sky(g, 0, 200, '#9edcff', '#fff6e0');
    const fronts = ['#ff9fb5', '#9ff0c9', '#ffe07a', '#a9c8ff'];
    for (let b = 0; b < 4; b++) {
      const x = b * 150;
      box(g, x, 46 + (b % 2) * 14, 150, 200, fronts[b], INK, 2.5);
      shape(g, [x - 4, 46 + (b % 2) * 14, x + 154, 46 + (b % 2) * 14, x + 140, 36 + (b % 2) * 14, x + 10, 36 + (b % 2) * 14], '#7a4b8c', INK, 2);
      for (const wx of [25, 95]) {
        const X = x + wx, Y = 70 + (b % 2) * 6;
        box(g, X, Y, 32, 34, '#d8f3ff', INK, 2, 3);
        line(g, X + 16, Y, X + 16, Y + 34, INK, 1.5);
        const shut = b === 0 && wx === 25 && on('shutter') ? '#3a6fe0' : '#2fa36b';
        box(g, X - 9, Y, 8, 34, shut, INK, 1.5);
        box(g, X + 33, Y, 8, 34, shut, INK, 1.5);
      }
    }
    // Bunting
    g.beginPath(); g.moveTo(0, buntY(0));
    for (let x = 0; x <= W; x += 20) g.lineTo(x, buntY(x));
    g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    for (let i = 0; i < 12; i++) {
      const x = buntX(i), y = buntY(x);
      let c = BUNT[i % 4];
      if (i === 7 && on('bunting')) c = '#ff8a3c';
      shape(g, [x - 14, y, x + 14, y, x, y + 26], c, INK, 2);
    }
    band(g, 0, 300, W, 120, '#f1d2a4', '#d9b07a');
    const rnd = seeded(7);
    for (let i = 0; i < 40; i++) oval(g, rnd() * W, 305 + rnd() * 112, 12, 5, '#e5bf8b', '#c79a61', 1.2);

    const stalls = [
      { x: 20, sign: 'FRUIT', colors: ['#ffffff', '#ff4f5e'] },
      { x: 210, sign: 'CHEESE', colors: ['#ffffff', '#ffb31a'] },
      { x: 400, sign: 'FLOWERS', colors: ['#ffffff', '#3fcf8e'] },
    ];
    for (const s of stalls) {
      line(g, s.x + 6, 180, s.x + 6, 300, INK, 5);
      line(g, s.x + 174, 180, s.x + 174, 300, INK, 5);
      awning(g, s.x - 6, 150, 192, 26, s.colors, 8);
      box(g, s.x + 40, 124, 100, 26, '#fff8e8', INK, 2.5, 6);
      label(g, s.sign, s.x + 90, 138, 17, INK);
      box(g, s.x, 268, 180, 12, '#b5773f', INK, 2.5);
      box(g, s.x + 6, 280, 168, 46, s.colors[1], INK, 2.5);
      for (let k = 0; k < 6; k++) box(g, s.x + 10 + k * 28, 284, 14, 38, 'rgba(255,255,255,0.35)', null);
    }
    // Fruit stall: apples and oranges in crates
    box(g, 35, 240, 80, 28, '#d79a5a', INK, 2.5);
    for (let k = 0; k < 4; k++) if (!(k === 3 && on('apple'))) dot(g, 53 + k * 16, 226, 8, '#ff3b3b', INK, 2);
    for (let k = 0; k < 5; k++) dot(g, 45 + k * 16, 236, 8, '#e8222a', INK, 2);
    line(g, 35, 254, 115, 254, INK, 1.5);
    box(g, 122, 240, 72, 28, '#d79a5a', INK, 2.5);
    for (let k = 0; k < 3; k++) dot(g, 140 + k * 18, 226, 9, '#ff9a1f', INK, 2);
    for (let k = 0; k < 4; k++) dot(g, 131 + k * 18, 236, 9, '#ff8a00', INK, 2);
    box(g, 70, 196, 40, 18, '#ffffff', INK, 2, 4);
    label(g, '1.50', 90, 205, 12, INK);
    // Cheese stall: wheels, price flag, hanging scale
    for (let k = 0; k < 3; k++) {
      oval(g, 360 - k * 4, 250 - k * 14, 24, 9, '#ffd23f', INK, 2);
      box(g, 336 - k * 4, 250 - k * 14, 48, 8, '#ffc31f', null);
    }
    shape(g, [222, 268, 284, 268, 284, 240], '#ffe36b', INK, 2.5);
    dot(g, 258, 258, 3, '#f0b400', null); dot(g, 272, 250, 2.5, '#f0b400', null);
    line(g, 250, 176, 250, 202, INK, 2);
    dot(g, 250, 216, 14, '#ffffff', INK, 2.5);
    if (on('scale')) line(g, 250, 216, 259, 206, '#e8222a', 2.5); else line(g, 250, 216, 241, 206, '#e8222a', 2.5);
    line(g, 330, 241, 330, 268, INK, 2);
    box(g, 302, 215, 56, 26, '#ffffff', INK, 2.5, 5);
    label(g, on('price') ? '3.80' : '3.20', 330, 229, 16, '#c2185b');
    // Flower stall: buckets of tulips
    for (let k = 0; k < 3; k++) {
      const bx = 440 + k * 50;
      for (let f = 0; f < 3; f++) {
        const fx = bx + f * 10, fy = 248 + (f % 2) * 8;
        line(g, fx, fy, fx, 266, '#2fa36b', 2);
        let c = ['#ff4f81', '#ffd23f', '#b06cff'][k];
        if (k === 2 && f === 0 && on('flower')) c = '#ffd23f';
        shape(g, [fx - 6, fy - 8, fx - 6, fy + 2, fx + 6, fy + 2, fx + 6, fy - 8, fx + 3, fy - 4, fx, fy - 9, fx - 3, fy - 4], c, INK, 1.5);
      }
      box(g, bx - 10, 258, 40, 12, '#8fa3b8', INK, 2, 2);
    }
    // Cat
    if (on('cat')) {
      g.beginPath(); g.moveTo(203, 378); g.quadraticCurveTo(178, 382, 184, 352); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
      g.strokeStyle = '#ff9a3c'; g.lineWidth = 4; g.stroke();
    } else {
      g.beginPath(); g.moveTo(227, 378); g.quadraticCurveTo(252, 382, 246, 352); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
      g.strokeStyle = '#ff9a3c'; g.lineWidth = 4; g.stroke();
    }
    oval(g, 215, 366, 15, 19, '#ff9a3c', INK, 2.5);
    shape(g, [205, 334, 207, 322, 213, 331], '#ff9a3c', INK, 2);
    shape(g, [225, 334, 223, 322, 217, 331], '#ff9a3c', INK, 2);
    dot(g, 215, 340, 11, '#ff9a3c', INK, 2.5);
    dot(g, 211, 338, 1.6, INK, null); dot(g, 219, 338, 1.6, INK, null);
    // Shoppers' basket and lamp post
    box(g, 520, 360, 50, 30, '#d79a5a', INK, 2.5, 6);
    g.beginPath(); g.arc(545, 360, 20, Math.PI, 0); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    dot(g, 532, 356, 7, '#ff3b3b', INK, 1.5); oval(g, 552, 354, 12, 5, '#ffe36b', INK, 1.5);
    line(g, 395, 415, 395, 300, INK, 4);
    box(g, 384, 283, 22, 18, '#fff3a6', INK, 2.5, 3);
  },
};

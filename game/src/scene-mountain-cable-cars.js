// Postcard 6: three cable cars climbing to a summit station over pines and a chalet. Thirteen differences.
import { W, INK, box, dot, shape, line, label, sky, sun, cloud, pine } from './paint-kit.js';

const cableY = (x) => 320 - 0.484 * (x - 60);

function car(g, x, colour, num, windows) {
  const cy = cableY(x);
  line(g, x, cy, x, cy + 16, INK, 2.5);
  dot(g, x, cy, 4, '#5f6b8a', INK, 1.5);
  box(g, x - 25, cy + 16, 50, 34, colour, INK, 2.5, 6);
  box(g, x - 28, cy + 14, 56, 6, '#5f6b8a', INK, 2, 2);
  const ww = 40 / windows;
  for (let k = 0; k < windows; k++) box(g, x - 20 + k * ww + 1, cy + 22, ww - 3, 12, '#d8f3ff', INK, 1.5, 2);
  label(g, num, x, cy + 43, 13, '#ffffff');
}

function bird(g, x, y) {
  g.beginPath(); g.moveTo(x - 8, y - 4); g.lineTo(x, y + 2); g.lineTo(x + 8, y - 4);
  g.strokeStyle = INK; g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
}

export const mountainCableCars = {
  id: 'cablecars',
  title: 'Mountain Cable Cars',
  blurb: 'Up to the summit, one wobbly car at a time.',
  diffs: [
    { id: 'cloud', name: 'Missing cloud', x: 400, y: 38, r: 38 },
    { id: 'bird', name: 'Bird count', x: 240, y: 60, r: 14 },
    { id: 'snow', name: 'Snow cap', x: 150, y: 138, r: 20 },
    { id: 'flag', name: 'Station flag', x: 560, y: 42, r: 18 },
    { id: 'carcolour', name: 'Car colour', x: 450, y: 162, r: 34 },
    { id: 'carnum', name: 'Car number', x: 310, y: 242, r: 13 },
    { id: 'window', name: 'Car windows', x: 170, y: 295, r: 26 },
    { id: 'pulley', name: 'Pulley spokes', x: 60, y: 318, r: 16 },
    { id: 'scarf', name: 'Skier scarf', x: 231, y: 271, r: 14 },
    { id: 'tree', name: 'Missing pine', x: 250, y: 372, r: 34 },
    { id: 'chimney', name: 'Chimney', x: 529, y: 282, r: 20 },
    { id: 'light', name: 'Window light', x: 528, y: 342, r: 20 },
    { id: 'sign', name: 'Altitude sign', x: 81, y: 389, r: 15 },
  ],
  draw(g, on) {
    sky(g, 0, 300, '#4fbfff', '#e8f8ff');
    sun(g, 86, 56, 26);
    if (!on('cloud')) cloud(g, 400, 40, 0.9);
    cloud(g, 200, 120, 0.7);
    bird(g, 270, 76); bird(g, 222, 82);
    if (!on('bird')) bird(g, 240, 60);
    shape(g, [0, 270, 150, 110, 240, 200, 330, 70, 440, 190, 520, 100, 600, 170, 600, 310, 0, 310], '#8fa8e0', INK, 2.5);
    shape(g, [240, 200, 330, 70, 440, 190], '#7a93d0', null);
    shape(g, [330, 70, 356, 100, 342, 96, 330, 108, 318, 96, 304, 100], '#ffffff', INK, 2);
    shape(g, [520, 100, 544, 124, 530, 120, 520, 130, 508, 120, 496, 124], '#ffffff', INK, 2);
    if (on('snow')) shape(g, [150, 110, 172, 134, 160, 130, 150, 152, 140, 130, 128, 134], '#ffffff', INK, 2);
    else shape(g, [150, 110, 172, 134, 160, 130, 150, 140, 140, 130, 128, 134], '#ffffff', INK, 2);
    shape(g, [0, 300, 100, 282, 200, 296, 320, 276, 420, 290, 520, 280, 600, 290, 600, 420, 0, 420], '#7fdc8f', INK, 2.5);
    shape(g, [0, 340, 160, 326, 330, 342, 600, 324, 600, 420, 0, 420], '#5cc77a', null);

    // Summit station and flag
    box(g, 536, 66, 60, 36, '#ff6b6b', INK, 2.5, 3);
    shape(g, [530, 68, 600, 68, 590, 56, 540, 56], '#5f6b8a', INK, 2);
    line(g, 548, 56, 548, 32, INK, 2.5);
    shape(g, [550, 34, 572, 40, 550, 48], on('flag') ? '#3a6fe0' : '#ffd23f', INK, 2);
    // Cables
    line(g, 60, 320, 560, 78, INK, 2.5);
    line(g, 60, 312, 560, 70, '#5f6b8a', 1.5);
    car(g, 170, '#ffd23f', '1', on('window') ? 3 : 2);
    car(g, 310, '#3fcf8e', on('carnum') ? '5' : '2', 2);
    car(g, 450, on('carcolour') ? '#3a6fe0' : '#ff4f5e', '3', 2);
    // Valley station
    box(g, 20, 300, 80, 42, '#ffe07a', INK, 2.5, 3);
    shape(g, [14, 302, 106, 302, 96, 290, 24, 290], '#7a4b8c', INK, 2);
    dot(g, 60, 318, 12, '#ffffff', INK, 2.5);
    const spokes = on('pulley') ? 6 : 4;
    for (let k = 0; k < spokes; k++) { const a = (k / spokes) * Math.PI; line(g, 60 - Math.cos(a) * 10, 318 - Math.sin(a) * 10, 60 + Math.cos(a) * 10, 318 + Math.sin(a) * 10, INK, 2); }
    // Skier
    line(g, 214, 292, 248, 288, '#e8483f', 3);
    line(g, 228, 278, 224, 290, INK, 3); line(g, 234, 278, 238, 290, INK, 3);
    box(g, 224, 262, 14, 18, '#3a6fe0', INK, 2, 4);
    box(g, 223, 265, 16, 5, on('scarf') ? '#3fcf8e' : '#ff4f81', INK, 1.5, 2);
    dot(g, 231, 257, 6, '#ffd8b0', INK, 2);
    // Pines
    for (const px of [130, 190, 250, 310, 370]) if (!(px === 250 && on('tree'))) pine(g, px, 402, 62);
    // Chalet
    box(g, 420, 310, 140, 92, '#c98a4a', INK, 3);
    for (let k = 0; k < 5; k++) line(g, 420, 324 + k * 16, 560, 324 + k * 16, '#a8693a', 2);
    if (!on('chimney')) box(g, 522, 268, 14, 26, '#9aa3b0', INK, 2.5);
    shape(g, [408, 314, 490, 262, 572, 314], '#e8483f', INK, 3);
    box(g, 432, 330, 26, 24, '#2a3b5a', INK, 2.5, 2);
    box(g, 515, 330, 26, 24, on('light') ? '#ffe36b' : '#2a3b5a', INK, 2.5, 2);
    box(g, 476, 352, 28, 50, '#7a4b8c', INK, 2.5, 3);
    // Altitude sign
    line(g, 50, 402, 50, 414, INK, 3); line(g, 116, 402, 116, 414, INK, 3);
    box(g, 30, 352, 108, 50, '#ffffff', INK, 2.5, 6);
    label(g, 'SUMMIT', 84, 368, 15, '#e8483f');
    label(g, on('sign') ? '2480' : '2400', 72, 389, 16, INK);
    label(g, 'm', 108, 389, 15, INK);
  },
};

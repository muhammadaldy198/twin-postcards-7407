// Postcard 5: lighthouse, sailboats and a fish hut on a bright harbour at midday. Twelve differences.
import { W, INK, box, dot, oval, shape, line, label, sky, band, sun, cloud } from './paint-kit.js';

function gull(g, x, y, s = 1) {
  g.beginPath();
  g.moveTo(x - 12 * s, y); g.quadraticCurveTo(x - 6 * s, y - 7 * s, x, y);
  g.quadraticCurveTo(x + 6 * s, y - 7 * s, x + 12 * s, y);
  g.strokeStyle = INK; g.lineWidth = 2.5; g.lineCap = 'round'; g.stroke();
}

export const harborNoon = {
  id: 'harbor',
  title: 'Harbor at Noon',
  blurb: 'Boats in, nets out, gulls everywhere.',
  diffs: [
    { id: 'flag', name: 'Lighthouse flag', x: 75, y: 18, r: 26 },
    { id: 'stripe', name: 'Lighthouse stripe', x: 75, y: 159, r: 26 },
    { id: 'gull', name: 'Missing gull', x: 300, y: 65, r: 18 },
    { id: 'boatnum', name: 'Boat number', x: 192, y: 277, r: 16 },
    { id: 'sail', name: 'Sail stripe', x: 358, y: 209, r: 27 },
    { id: 'oar', name: 'Rowing oar', x: 455, y: 249, r: 16 },
    { id: 'buoy', name: 'Buoy colour', x: 540, y: 262, r: 16 },
    { id: 'crate', name: 'Top crate', x: 155, y: 327, r: 25 },
    { id: 'lifebuoy', name: 'Life ring colour', x: 262, y: 362, r: 26 },
    { id: 'rope', name: 'Rope coil', x: 345, y: 390, r: 25 },
    { id: 'price', name: 'Fish price', x: 549, y: 337, r: 16 },
    { id: 'fish', name: 'Fish sign turned', x: 530, y: 382, r: 26 },
  ],
  draw(g, on) {
    sky(g, 0, 206, '#5cc6ff', '#dff5ff');
    sun(g, 520, 52, 28);
    cloud(g, 200, 44, 1);
    cloud(g, 400, 80, 0.8);
    gull(g, 250, 92);
    if (!on('gull')) gull(g, 300, 68);
    gull(g, 440, 120, 0.8);
    shape(g, [380, 206, 430, 186, 480, 192, 540, 176, 600, 190, 600, 206], '#7fcf8f', INK, 2);
    band(g, 0, 204, W, 130, '#2fb8e0', '#1786c2');
    for (let i = 0; i < 14; i++) {
      const x = (i * 83) % 600, y = 222 + ((i * 37) % 100);
      g.beginPath(); g.arc(x, y, 9, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = '#c8f0ff'; g.lineWidth = 2; g.stroke();
    }
    // Lighthouse
    shape(g, [20, 250, 34, 226, 116, 226, 130, 250], '#9aa3b0', INK, 2.5);
    shape(g, [52, 228, 98, 228, 90, 62, 60, 62], '#ffffff', INK, 3);
    const bands = [[200, 216], [150, 168], [106, 122]];
    bands.forEach(([y0, y1], i) => {
      const t0 = (228 - y0) / 166, t1 = (228 - y1) / 166;
      const c = i === 1 && on('stripe') ? '#3a6fe0' : '#e8483f';
      shape(g, [52 + 8 * t1, y1, 98 - 8 * t1, y1, 98 - 8 * t0, y0, 52 + 8 * t0, y0], c, INK, 2);
    });
    box(g, 58, 44, 34, 18, '#fff3a6', INK, 2.5, 3);
    shape(g, [54, 44, 96, 44, 75, 30], '#e8483f', INK, 2.5);
    line(g, 75, 30, 75, 12, INK, 2.5);
    if (on('flag')) shape(g, [74, 13, 54, 18, 74, 24], '#3fcf8e', INK, 2);
    else shape(g, [76, 13, 96, 18, 76, 24], '#3fcf8e', INK, 2);

    // Boat A
    shape(g, [130, 262, 232, 262, 220, 292, 142, 292], '#ffd23f', INK, 3);
    label(g, on('boatnum') ? '01' : '07', 192, 277, 15, INK);
    line(g, 180, 262, 180, 150, INK, 3);
    shape(g, [183, 156, 183, 254, 230, 254], '#ffffff', INK, 2.5);
    shape(g, [177, 170, 177, 254, 140, 254], '#9fe3ff', INK, 2.5);
    // Boat B with striped sail
    shape(g, [288, 272, 404, 272, 390, 300, 300, 300], '#e8483f', INK, 3);
    for (let k = 0; k < 3; k++) dot(g, 315 + k * 30, 286, 5, '#fff', INK, 1.5);
    line(g, 340, 272, 340, 166, INK, 3);
    const sailX = (y) => 343 + ((y - 170) / 92) * 52;
    const sb = [[170, 196, '#ffffff'], [196, 222, on('sail') ? '#3fcf8e' : '#ff8a3c'], [222, 264, '#ffffff']];
    for (const [y0, y1, c] of sb) shape(g, [343, y0, sailX(y0), y0, sailX(y1), y1, 343, y1], c, INK, 2);
    // Rowing boat
    shape(g, [400, 238, 448, 238, 442, 250, 406, 250], '#7fcf8f', INK, 2.5);
    line(g, 400, 244, 388, 254, INK, 3);
    if (!on('oar')) line(g, 448, 244, 462, 254, INK, 3);
    dot(g, 424, 230, 6, '#ffb3c7', INK, 2);
    // Buoys
    dot(g, 250, 316, 8, '#e8483f', INK, 2);
    dot(g, 540, 262, 8, on('buoy') ? '#e8483f' : '#ffd23f', INK, 2);
    line(g, 540, 254, 540, 246, INK, 2);

    // Quay
    band(g, 0, 332, W, 88, '#d9d2c5', '#bdb3a3');
    line(g, 0, 332, W, 332, INK, 3);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) box(g, c * 64 + (r % 2) * 32, 340 + r * 27, 60, 23, 'rgba(255,255,255,0.18)', 'rgba(80,70,60,0.35)', 1.2, 3);
    // Crates
    for (let k = 0; k < 3; k++) box(g, 110 + k * 30, 372, 30, 30, '#d79a5a', INK, 2.5);
    for (let k = 0; k < 2; k++) box(g, 125 + k * 30, 342, 30, 30, '#c98a4a', INK, 2.5);
    if (!on('crate')) box(g, 140, 312, 30, 30, '#e0a868', INK, 2.5);
    for (const [cx, cy] of [[110, 372], [140, 372], [170, 372], [125, 342], [155, 342]]) line(g, cx + 4, cy + 4, cx + 26, cy + 26, '#9a6230', 1.5);
    // Bollard with life ring
    box(g, 256, 338, 12, 50, '#5f6b8a', INK, 2.5, 3);
    dot(g, 262, 362, 18, '#ffffff', INK, 2.5);
    const ringC = on('lifebuoy') ? '#3a6fe0' : '#ff4f5e';
    for (let k = 0; k < 4; k++) {
      g.beginPath(); g.arc(262, 362, 13.5, k * Math.PI / 2, k * Math.PI / 2 + Math.PI / 4); g.strokeStyle = ringC; g.lineWidth = 8; g.lineCap = 'butt'; g.stroke();
    }
    dot(g, 262, 362, 9, '#bdb3a3', INK, 2);
    if (!on('rope')) {
      for (let k = 0; k < 3; k++) oval(g, 345, 392 - k * 5, 18 - k * 3, 7 - k, null, '#c98a4a', 4);
    }
    // Fish hut
    box(g, 470, 300, 120, 110, '#7fd3ff', INK, 3);
    shape(g, [462, 302, 598, 302, 584, 280, 476, 280], '#ffffff', INK, 2.5);
    for (let k = 0; k < 5; k++) box(g, 478 + k * 22, 282, 11, 18, '#3a6fe0', null);
    box(g, 494, 322, 72, 28, '#ffffff', INK, 2.5, 5);
    label(g, on('price') ? 'FISH 6' : 'FISH 5', 530, 337, 15, '#1d4fa8');
    box(g, 504, 366, 52, 32, '#ffd23f', INK, 2, 4);
    g.save(); g.translate(530, 382); if (on('fish')) g.scale(-1, 1);
    oval(g, -4, 0, 14, 8, '#ff8a3c', INK, 2);
    shape(g, [10, 0, 20, -8, 20, 8], '#ff8a3c', INK, 2);
    dot(g, -12, -2, 1.8, INK, null);
    g.restore();
    box(g, 572, 330, 14, 70, '#e8483f', INK, 2);
  },
};

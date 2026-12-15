// Postcard 7: lantern strings, laundry and balloons over four rooftops on festival day. Fourteen subtle differences.
import { W, INK, box, dot, oval, shape, line, label, sky, sun, flower, seeded } from './paint-kit.js';

const LANTERNS = ['#ff4f5e', '#ffd23f', '#3fcf8e', '#3ab0ff', '#b06cff'];
const stringY = (x) => 98 + 34 * Math.sin((Math.PI * x) / W);
const lanternX = (i) => 30 + i * 54;

function windowBox(g, x, y, w, h, shutter, shutterR = shutter) {
  box(g, x, y, w, h, '#fff3c4', INK, 2.5, 3);
  line(g, x + w / 2, y, x + w / 2, y + h, INK, 1.5);
  line(g, x, y + h / 2, x + w, y + h / 2, INK, 1.5);
  if (shutter) {
    box(g, x - 10, y, 9, h, shutter, INK, 1.8);
    box(g, x + w + 1, y, 9, h, shutterR, INK, 1.8);
  }
}

function tiles(g, pts, rows, colour) {
  g.save();
  g.beginPath(); g.moveTo(pts[0], pts[1]); g.lineTo(pts[2], pts[3]); g.lineTo(pts[4], pts[5]); g.closePath(); g.clip();
  for (let k = 1; k <= rows; k++) {
    const y = pts[3] + ((pts[1] - pts[3]) * k) / (rows + 1);
    line(g, 0, y, W, y, colour, 2);
  }
  g.restore();
}

export const festivalRooftops = {
  id: 'festival',
  title: 'Festival Rooftops',
  blurb: 'Fourteen sly changes hidden in the party.',
  diffs: [
    { id: 'bow', name: 'Kite tail bow', x: 144, y: 104, r: 13 },
    { id: 'antenna', name: 'Antenna bar', x: 95, y: 146, r: 14 },
    { id: 'chimney', name: 'Chimney height', x: 238, y: 111, r: 16 },
    { id: 'pigeon', name: 'Pigeon facing', x: 170, y: 121, r: 19 },
    { id: 'lantern', name: 'Lantern colour', x: lanternX(6), y: stringY(lanternX(6)) + 12, r: 16 },
    { id: 'banner', name: 'Banner number', x: 394, y: 170, r: 13 },
    { id: 'cat', name: 'Cat ear', x: 400, y: 192, r: 12 },
    { id: 'vane', name: 'Weathervane', x: 510, y: 98, r: 31 },
    { id: 'balloon', name: 'Balloon colour', x: 574, y: 80, r: 17 },
    { id: 'tile', name: 'Roof tile patch', x: 480, y: 162, r: 14 },
    { id: 'shutter', name: 'Shutter colour', x: 251, y: 220, r: 24 },
    { id: 'plant', name: 'Window plant', x: 60, y: 280, r: 20 },
    { id: 'shirt', name: 'Shirt colour', x: 340, y: 268, r: 20 },
    { id: 'door', name: 'Door number', x: 500, y: 338, r: 14 },
  ],
  draw(g, on) {
    sky(g, 0, 260, '#ffb3c1', '#fff0bf');
    sun(g, 470, 78, 32, '#ffe066');
    const rnd = seeded(77);
    for (let i = 0; i < 26; i++) dot(g, rnd() * W, rnd() * 70, 2, LANTERNS[i % 5], null);
    // Kite
    shape(g, [120, 28, 138, 52, 120, 76, 102, 52], '#3ab0ff', INK, 2.5);
    line(g, 102, 52, 138, 52, INK, 1.5); line(g, 120, 28, 120, 76, INK, 1.5);
    g.beginPath(); g.moveTo(120, 76); g.bezierCurveTo(126, 90, 140, 96, 162, 116);
    g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke();
    [[125, 84], [134, 94], [144, 104], [156, 112]].forEach(([bx, by], i) => {
      if (i === 2 && on('bow')) return;
      shape(g, [bx - 6, by - 4, bx + 6, by + 4, bx + 6, by - 4, bx - 6, by + 4], '#ff4f5e', INK, 1.2);
    });
    // Balloons
    for (const [bx, by] of [[556, 92], [574, 80], [590, 98]]) line(g, bx, by + 11, 575, 152, INK, 1.2);
    oval(g, 556, 92, 10, 12, '#3fcf8e', INK, 2);
    oval(g, 574, 80, 10, 12, on('balloon') ? '#ff6b3c' : '#ff4f81', INK, 2);
    oval(g, 590, 98, 10, 12, '#ffd23f', INK, 2);

    // House 4 (pink, right)
    box(g, 420, 180, 180, 240, '#ff9fc7', INK, 3);
    shape(g, [410, 184, 510, 124, 610, 184], '#c84a3a', INK, 3);
    tiles(g, [410, 184, 510, 124, 610, 184], 4, '#9e3426');
    if (on('tile')) box(g, 472, 157, 16, 10, '#e07a5a', null);
    line(g, 510, 124, 510, 90, INK, 2.5);
    if (on('vane')) { line(g, 492, 98, 528, 98, INK, 2.5); shape(g, [492, 92, 482, 98, 492, 104], '#ffd23f', INK, 1.5); shape(g, [528, 92, 534, 98, 528, 104], INK, null); }
    else { line(g, 492, 98, 528, 98, INK, 2.5); shape(g, [528, 92, 538, 98, 528, 104], '#ffd23f', INK, 1.5); shape(g, [492, 92, 486, 98, 492, 104], INK, null); }
    windowBox(g, 446, 210, 36, 40, '#3a6fe0');
    windowBox(g, 540, 210, 36, 40, '#3a6fe0');
    box(g, 440, 280, 140, 8, '#7a4b8c', INK, 2);
    for (let k = 0; k < 8; k++) line(g, 446 + k * 18, 288, 446 + k * 18, 312, INK, 2);
    line(g, 440, 312, 580, 312, INK, 3);
    for (let k = 0; k < 4; k++) flower(g, 456 + k * 36, 272, 5, LANTERNS[k]);
    box(g, 480, 350, 40, 70, '#3a6fe0', INK, 3, 4);
    box(g, 488, 330, 24, 16, '#ffffff', INK, 2, 3);
    label(g, on('door') ? '3' : '8', 500, 338, 12, INK);

    // House 3 (teal, middle) with laundry
    box(g, 270, 230, 150, 190, '#5fd0c0', INK, 3);
    shape(g, [262, 234, 345, 190, 428, 234], '#e0663a', INK, 3);
    tiles(g, [262, 234, 345, 190, 428, 234], 2, '#b44a26');
    dot(g, 345, 310, 18, '#fff3c4', INK, 2.5);
    line(g, 327, 310, 363, 310, INK, 1.5); line(g, 345, 292, 345, 328, INK, 1.5);
    box(g, 320, 360, 50, 60, '#ff8f6b', INK, 3, 4);
    g.beginPath(); g.moveTo(280, 256); g.quadraticCurveTo(345, 266, 410, 256); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke();
    for (const [sx, c] of [[300, '#ffffff'], [340, on('shirt') ? '#b06cff' : '#3a6fe0'], [380, '#ffd23f']]) {
      shape(g, [sx - 12, 260, sx - 4, 258, sx + 4, 258, sx + 12, 260, sx + 14, 268, sx + 8, 268, sx + 8, 280, sx - 8, 280, sx - 8, 268, sx - 14, 268], c, INK, 1.8);
    }
    // Cat on house 3 roof
    oval(g, 395, 214, 9, 11, '#3d3550', INK, 1.5);
    dot(g, 395, 200, 8, '#3d3550', INK, 1.5);
    shape(g, [388, 196, 389, 187, 394, 194], '#3d3550', INK, 1.2);
    if (!on('cat')) shape(g, [402, 196, 401, 187, 396, 194], '#3d3550', INK, 1.2);
    dot(g, 392, 200, 1.4, '#ffd23f', null); dot(g, 398, 200, 1.4, '#ffd23f', null);

    // House 2 (mustard, tall)
    if (on('chimney')) box(g, 230, 104, 16, 40, '#9e5a3a', INK, 2.5); else box(g, 230, 118, 16, 26, '#9e5a3a', INK, 2.5);
    box(g, 130, 170, 140, 250, '#ffd25a', INK, 3);
    shape(g, [120, 174, 200, 110, 280, 174], '#c84a3a', INK, 3);
    tiles(g, [120, 174, 200, 110, 280, 174], 3, '#9e3426');
    windowBox(g, 150, 200, 36, 40, '#2fa36b');
    windowBox(g, 210, 200, 36, 40, '#2fa36b', on('shutter') ? '#8fd14f' : '#2fa36b');
    windowBox(g, 150, 280, 36, 40, '#2fa36b');
    windowBox(g, 210, 280, 36, 40, '#2fa36b');
    box(g, 180, 350, 40, 70, '#7a4b8c', INK, 3, 4);
    // Pigeon on house 2 roof
    oval(g, 170, 128, 10, 7, '#b8c0d8', INK, 1.8);
    const hx = on('pigeon') ? 179 : 161;
    dot(g, hx, 120, 5, '#b8c0d8', INK, 1.8);
    shape(g, [hx + (on('pigeon') ? 4 : -4), 119, hx + (on('pigeon') ? 9 : -9), 121, hx + (on('pigeon') ? 4 : -4), 123], '#ffb347', null);

    // House 1 (terracotta, left)
    box(g, -2, 210, 132, 210, '#ff8f6b', INK, 3);
    shape(g, [-10, 214, 65, 160, 140, 214], '#a83a5a', INK, 3);
    tiles(g, [-10, 214, 65, 160, 140, 214], 2, '#7e2440');
    line(g, 95, 182, 95, 140, INK, 2.5);
    line(g, 84, 162, 106, 162, INK, 2.5);
    line(g, 87, 154, 103, 154, INK, 2.5);
    if (!on('antenna')) line(g, 90, 146, 100, 146, INK, 2.5);
    windowBox(g, 40, 236, 40, 40, null);
    box(g, 34, 292, 52, 7, '#8a5a32', INK, 2);
    if (!on('plant')) {
      box(g, 52, 280, 16, 12, '#e07a4a', INK, 1.8);
      oval(g, 55, 272, 5, 9, '#3fbf6a', INK, 1.5, -0.4); oval(g, 65, 272, 5, 9, '#3fbf6a', INK, 1.5, 0.4);
    }
    windowBox(g, 40, 330, 40, 40, null);

    // Banner between houses 2 and 4
    line(g, 270, 160, 284, 158, INK, 1.5); line(g, 406, 158, 420, 182, INK, 1.5);
    box(g, 282, 156, 124, 28, '#ffffff', INK, 2.5, 4);
    label(g, 'FIESTA', 330, 171, 16, '#e8483f');
    label(g, '2', 384, 171, 16, '#3a6fe0');
    label(g, on('banner') ? '1' : '4', 395, 171, 16, '#3a6fe0');

    // Lantern string across the whole skyline
    g.beginPath(); g.moveTo(0, stringY(0));
    for (let x = 0; x <= W; x += 15) g.lineTo(x, stringY(x));
    g.strokeStyle = INK; g.lineWidth = 1.8; g.stroke();
    for (let i = 0; i < 11; i++) {
      const x = lanternX(i), y = stringY(x) + 12;
      let c = LANTERNS[i % 5];
      if (i === 6 && on('lantern')) c = '#ff8a3c';
      line(g, x, y - 12, x, y - 9, INK, 1.5);
      oval(g, x, y, 8, 10, c, INK, 1.8);
      box(g, x - 4, y - 11, 8, 3, INK, null);
      box(g, x - 4, y + 9, 8, 3, INK, null);
    }
  },
};

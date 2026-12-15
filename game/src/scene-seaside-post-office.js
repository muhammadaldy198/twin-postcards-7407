// Postcard 1: a whitewashed post office on the beach. Five bold differences.
import { W, INK, box, dot, oval, shape, line, label, sky, band, sun, cloud, flower, awning } from './paint-kit.js';

export const seasidePostOffice = {
  id: 'seaside',
  title: 'Seaside Post Office',
  blurb: 'A sunny warm-up on the promenade.',
  diffs: [
    { id: 'flag', name: 'Roof flag colour', x: 347, y: 34, r: 26 },
    { id: 'gull', name: 'Gull on the roof', x: 446, y: 98, r: 26 },
    { id: 'clock', name: 'Clock hand', x: 320, y: 190, r: 26 },
    { id: 'number', name: 'House number', x: 269, y: 277, r: 24 },
    { id: 'boat', name: 'Sailboat', x: 90, y: 244, r: 41 },
  ],
  draw(g, on) {
    sky(g, 0, 232, '#7fd0ff', '#fff4d6');
    sun(g, 540, 62, 30);
    cloud(g, 120, 70, 1.1);
    cloud(g, 470, 30, 0.8);
    cloud(g, 230, 40, 0.7);
    band(g, 0, 230, W, 80, '#2fc2d9', '#1a9cc4');
    for (let i = 0; i < 9; i++) {
      const x = 20 + i * 70, y = 250 + (i % 3) * 16;
      g.beginPath(); g.arc(x, y, 10, Math.PI * 1.1, Math.PI * 1.9); g.strokeStyle = '#d6f6ff'; g.lineWidth = 2.5; g.stroke();
    }
    band(g, 0, 300, W, 120, '#ffe7a8', '#f5c977');
    for (let i = 0; i < 26; i++) dot(g, (i * 97) % 600, 320 + ((i * 53) % 95), 2, '#e3b062', null);

    if (!on('boat')) {
      shape(g, [62, 264, 120, 264, 112, 276, 70, 276], '#ff6b4a', INK, 2.5);
      line(g, 90, 264, 90, 214, INK, 2.5);
      shape(g, [92, 216, 92, 260, 118, 260], '#ffffff', INK, 2);
      shape(g, [88, 222, 88, 260, 66, 260], '#ffd23f', INK, 2);
    }

    // Post office
    shape(g, [175, 116, 465, 116, 430, 70, 210, 70], '#e8483f', INK, 3);
    for (let i = 0; i < 5; i++) line(g, 205 + i * 10, 80 + i * 8, 435 - i * 10, 80 + i * 8, '#b8302b', 2);
    line(g, 330, 70, 330, 18, INK, 3);
    shape(g, [332, 22, 362, 26, 362, 46, 332, 44], on('flag') ? '#3a6fe0' : '#ff4f81', INK, 2);
    if (!on('gull')) {
      oval(g, 446, 104, 15, 9, '#ffffff', INK, 2);
      dot(g, 457, 94, 7, '#ffffff', INK, 2);
      shape(g, [463, 93, 472, 96, 463, 98], '#ffb347', INK, 1.5);
      dot(g, 459, 92, 1.6, INK, null);
      line(g, 442, 113, 442, 118, '#ff9a3c', 2.5);
      line(g, 450, 113, 450, 118, '#ff9a3c', 2.5);
    }
    box(g, 195, 116, 250, 214, '#fff4dc', INK, 3);
    box(g, 215, 126, 210, 34, '#e8483f', INK, 2.5, 6);
    label(g, 'POST OFFICE', 320, 144, 22, '#ffffff');
    dot(g, 320, 190, 20, '#ffffff', INK, 3);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      dot(g, 320 + Math.cos(a) * 15, 190 + Math.sin(a) * 15, 1.4, INK, null);
    }
    line(g, 320, 190, 320, 176, INK, 3);
    if (on('clock')) line(g, 320, 190, 309, 190, '#e8483f', 3.5); else line(g, 320, 190, 331, 190, '#e8483f', 3.5);

    for (const wx of [215, 370]) {
      box(g, wx, 196, 55, 50, '#9fe3ff', INK, 2.5, 4);
      line(g, wx + 27, 196, wx + 27, 246, INK, 2);
      line(g, wx, 221, wx + 55, 221, INK, 2);
      box(g, wx - 4, 246, 63, 12, '#8a5a32', INK, 2);
      for (let k = 0; k < 4; k++) flower(g, wx + 6 + k * 14, 243, 4, k % 2 ? '#ff6b9a' : '#ffffff');
    }
    box(g, 295, 248, 50, 82, '#3a7bd5', INK, 3, 4);
    box(g, 302, 256, 36, 30, '#5f9bf0', INK, 1.5, 3);
    dot(g, 336, 296, 3, '#ffd23f', INK, 1.5);
    box(g, 252, 265, 34, 24, '#ffffff', INK, 2, 4);
    label(g, on('number') ? '17' : '12', 269, 278, 17, '#1d4fa8');
    awning(g, 286, 238, 68, 14, ['#ffffff', '#3a7bd5'], 6);

    // Pillar box, lamp and beach props
    box(g, 470, 276, 32, 62, '#e8483f', INK, 3, 6);
    oval(g, 486, 277, 18, 10, '#e8483f', INK, 3);
    box(g, 476, 292, 20, 5, INK, null);
    label(g, 'MAIL', 486, 314, 10, '#ffffff');
    line(g, 160, 330, 160, 220, INK, 4);
    dot(g, 160, 214, 10, '#fff3a6', INK, 2.5);
    shape(g, [130, 380, 190, 380, 160, 350], '#ff6b9a', INK, 2);
    line(g, 160, 350, 160, 395, INK, 3);
    shape(g, [100, 352, 160, 330, 220, 352], '#ffd23f', INK, 2.5);
    shape(g, [130, 344, 160, 330, 190, 344], '#3ab0ff', null);
    dot(g, 520, 380, 14, '#ffffff', INK, 2);
    g.beginPath(); g.arc(520, 380, 14, -0.6, 0.9); g.lineTo(520, 380); g.fillStyle = '#ff4f81'; g.fill();
    box(g, 420, 360, 22, 26, '#3ab0ff', INK, 2);
    line(g, 420, 362, 431, 348, INK, 2); line(g, 442, 362, 431, 348, INK, 2);
    dot(g, 60, 360, 9, '#ff8a3c', INK, 2);
    for (let i = 0; i < 5; i++) line(g, 60, 360, 60 + Math.cos(i * 1.25) * 14, 360 + Math.sin(i * 1.25) * 14, INK, 1.5);
  },
};

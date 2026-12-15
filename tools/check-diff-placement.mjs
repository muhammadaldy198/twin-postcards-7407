// Renders every scene with each planted change alone and checks that every changed pixel lies
// inside that change's hit circle, and that each change alters enough pixels to be seen.
// Run: NODE_PATH=<dir with playwright> node tools/check-diff-placement.mjs
import { createRequire } from 'node:module';
import { serveGame } from './static-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { server, url } = await serveGame();
const browser = await chromium.launch();
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(url);
const report = await page.evaluate(async () => {
  const { LEVELS } = await import('./src/level-catalog.js');
  const W = 600, H = 420;
  const render = (scene, ids) => {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.lineCap = 'round';
    scene.draw(g, (id) => ids.has(id));
    return g.getImageData(0, 0, W, H).data;
  };
  const out = [];
  for (const { scene } of LEVELS) {
    const base = render(scene, new Set());
    for (const d of scene.diffs) {
      const twin = render(scene, new Set([d.id]));
      let inside = 0, outside = 0, worst = 0;
      for (let i = 0; i < base.length; i += 4) {
        const delta = Math.abs(base[i] - twin[i]) + Math.abs(base[i + 1] - twin[i + 1]) + Math.abs(base[i + 2] - twin[i + 2]);
        if (delta < 40) continue;
        const p = i / 4, x = p % W, y = Math.floor(p / W);
        const dist = Math.hypot(x + 0.5 - d.x, y + 0.5 - d.y);
        if (dist <= d.r) inside++; else { outside++; worst = Math.max(worst, dist - d.r); }
      }
      out.push({ scene: scene.id, id: d.id, inside, outside, worst: Math.round(worst * 10) / 10 });
    }
  }
  return out;
});
let bad = 0;
for (const r of report) {
  const ok = r.outside <= 3 && r.inside >= 25;
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${r.scene.padEnd(11)} ${r.id.padEnd(10)} inside=${r.inside} outside=${r.outside} worst=${r.worst}px`);
}
console.log(`${report.length} differences checked, ${bad} failing${errors.length ? `, page errors: ${errors.join('; ')}` : ''}`);
await browser.close();
server.close();
process.exitCode = bad || errors.length ? 1 : 0;

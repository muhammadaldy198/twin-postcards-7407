// Captures the four store screenshots, every one a two-panel hunt in a different scene and mode.
// Run: NODE_PATH=<dir with playwright> node take-screenshots.mjs
import { createRequire } from 'node:module';
import { statSync, mkdirSync } from 'node:fs';
import { serveGame } from './tools/static-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const MAX_BYTES = 240 * 1024;

const SHOTS = [
  { file: '1-cover.jpg', level: 'bakery', mode: 'classic', first: ['clock'], wrongAt: [560, 392], then: ['cake', 'baguette', 'sack', 'price', 'lamp'], hint: true, clock: 26.99, ghost: 0.62 },
  { file: '2-harbor.jpg', level: 'harbor', mode: 'classic', first: ['flag', 'sail', 'crate', 'fish'], clock: 88.99, ghost: 0.25, crosshair: { side: 'right', keys: ['ArrowRight', 'ArrowRight', 'ArrowDown'] } },
  { file: '3-greenhouse.jpg', level: 'greenhouse', mode: 'mirror', first: ['cactus', 'pot', 'frog', 'thermo', 'basket'], clock: 61.99, ghost: 0.35 },
  { file: '4-festival.jpg', level: 'festival', mode: 'blink', first: ['banner', 'vane', 'shirt'], clock: 104.99, ghost: 0.3, lens: { side: 'left', x: 168, y: 300 } },
];

mkdirSync('screenshots', { recursive: true });
const { server, url } = await serveGame();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(url);
await page.waitForFunction(() => window.__game);

for (const s of SHOTS) {
  await page.evaluate((s) => window.__game.startLevel(s.level, s.mode), s);
  await page.waitForTimeout(150);
  for (const id of s.first) await page.evaluate((id) => window.__game.markDifference(id), id);
  if (s.wrongAt) {
    await page.evaluate(([x, y]) => window.__game.clickPanel('left', x, y), s.wrongAt);
    await page.waitForTimeout(1500);
    for (const id of s.then) { await page.evaluate((id) => window.__game.markDifference(id), id); await page.waitForTimeout(60); }
  }
  if (s.hint) await page.evaluate(() => window.__game.useHint());
  if (s.crosshair) for (const k of s.crosshair.keys) await page.keyboard.press(k);
  await page.waitForTimeout(1150);
  await page.evaluate((s) => { window.__game.setGhost(s.ghost); window.__game.setClock(s.clock); }, s);
  await page.waitForTimeout(450);
  if (s.lens) {
    const p = await page.evaluate((l) => window.__game.panelPoint(l.side, l.x, l.y), s.lens);
    await page.mouse.move(p.x, p.y);
    await page.keyboard.down('Shift');
    await page.waitForTimeout(80);
  }
  let quality = 86, size = Infinity;
  while (size > MAX_BYTES && quality > 40) {
    await page.screenshot({ path: `screenshots/${s.file}`, type: 'jpeg', quality });
    size = statSync(`screenshots/${s.file}`).size;
    quality -= 6;
  }
  if (s.lens) await page.keyboard.up('Shift');
  const st = await page.evaluate(() => window.__game.state());
  console.log(`${s.file}: ${st.level}/${st.mode} found ${st.found.length} left ${st.left} streak x${st.streak} hint=${st.hint} ${(size / 1024).toFixed(0)}KB q${quality + 6}`);
}
if (errors.length) { console.error('page errors:', errors); process.exitCode = 1; }
await browser.close();
server.close();

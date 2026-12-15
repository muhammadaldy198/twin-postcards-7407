// Plays the game through real mouse and keyboard input and checks each rule:
// correct click, wrong click, hint, blink, mirror, daily, endless, pause, level clear and unlock.
// Run: NODE_PATH=<dir with playwright> node tools/smoke-test.mjs
import { createRequire } from 'node:module';
import { serveGame } from './static-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { server, url } = await serveGame();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('requestfailed', (r) => errors.push(`request failed ${r.url()}`));
page.on('request', (r) => { if (!r.url().startsWith(url)) errors.push(`network request ${r.url()}`); });
await page.goto(url);
await page.waitForFunction(() => window.__game);
const st = () => page.evaluate(() => window.__game.state());
let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${info ? ` (${info})` : ''}`); };
const clickDiff = async (id, side = 'right') => { const p = await page.evaluate(([id, side]) => window.__game.diffPoint(id, side), [id, side]); await page.mouse.click(p.x, p.y); };

check('menu shows album with 7 postcards', (await page.locator('.album .card').count()) === 7);
await page.locator('.album .card').first().click();
let s = await st();
check('clicking postcard 1 starts Seaside classic', s.phase === 'play' && s.level === 'seaside' && s.total === 5);

await clickDiff('flag', 'right');
s = await st();
check('mouse click on a difference marks it', s.found.includes('flag') && s.left === 4 && s.streak === 1, `left=${s.left}`);
const chips = await page.locator('.chip.found').count();
check('found chip shows the name', chips === 1 && (await page.locator('.chip.found').first().textContent()).includes('Roof flag'));
await clickDiff('clock', 'left');
check('marking works on the original panel too', (await st()).found.includes('clock'));

const before = await st();
const wp = await page.evaluate(() => window.__game.panelPoint('left', 560, 400));
await page.mouse.click(wp.x, wp.y);
s = await st();
check('wrong click costs ~10s and resets streak', before.timeLeft - s.timeLeft > 9.5 && s.streak === 0, `dt=${(before.timeLeft - s.timeLeft).toFixed(1)}`);

await page.keyboard.press('h');
s = await st();
check('H gives a hint on an unfound change', s.hint && s.unfound.includes(s.hint) && s.hintsLeft === 2);

await page.keyboard.down('Space');
await page.waitForTimeout(300);
s = await st();
check('holding Space blinks the twin over the original', s.blinkHeld);
await page.keyboard.up('Space');
check('releasing Space stops the blink', !(await st()).blinkHeld);

await page.keyboard.press('p');
s = await st();
const t0 = s.timeLeft;
await page.waitForTimeout(600);
const s2 = await st();
check('P pauses: cover shown and clock frozen', s.paused && (await page.locator('#pause-cover').isVisible()) && Math.abs(s2.timeLeft - t0) < 0.01);
await page.keyboard.press('p');
check('P resumes', !(await st()).paused);

// Keyboard crosshair: move onto the gull diff and press Enter
const gull = (await page.evaluate(() => window.__game.levels()))[0].diffs.find((d) => d.id === 'gull');
const ch = (await st()).crosshair;
const dx = Math.round((gull.x - ch.x) / 12), dy = Math.round((gull.y - ch.y) / 12);
await page.keyboard.press('Tab');
for (let i = 0; i < Math.abs(dx); i++) await page.keyboard.press(dx > 0 ? 'ArrowRight' : 'ArrowLeft');
for (let i = 0; i < Math.abs(dy); i++) await page.keyboard.press(dy > 0 ? 'ArrowDown' : 'ArrowUp');
await page.keyboard.press('Enter');
check('keyboard crosshair + Enter marks a change', (await st()).found.includes('gull'));

for (const id of (await st()).unfound) await clickDiff(id);
await page.waitForTimeout(900);
s = await st();
check('finding all ends the level with a clear card', s.phase === 'clear' && s.overlay && (await page.locator('.result h2').textContent()).includes('stamped'));
check('clearing postcard 1 unlocks postcard 2', s.unlocked >= 2);
await page.locator('.result button.main').click();
s = await st();
check('Next button opens Market Morning', s.level === 'market' && s.phase === 'play');

await page.evaluate(() => window.__game.setMode('mirror'));
s = await st();
const m = await page.evaluate(() => { const d = window.__game.levels()[1].diffs[0]; return { d, p: window.__game.diffPoint(d.id, 'right'), q: window.__game.panelPoint('right', 600 - d.x, d.y) }; });
check('mirror mode flips the twin and its hit map', s.mirror && Math.abs(m.p.x - m.q.x) < 0.5);
await page.mouse.click(m.p.x, m.p.y);
check('click on the mirrored spot marks it', (await st()).found.includes(m.d.id));
check('mirror panel is labelled', (await page.locator('#twin-tag').textContent()) === 'MIRROR TWIN');

await page.evaluate(() => window.__game.startLevel(null, 'daily'));
const d1 = await st();
await page.evaluate(() => window.__game.startLevel(null, 'daily'));
const d2 = await st();
check('daily postcard is date-seeded and repeatable', d1.daily && d1.level === d2.level && d1.unfound.join() === d2.unfound.join(), `${d1.daily} ${d1.level} ${d1.total} diffs`);
for (const id of d2.unfound) await clickDiff(id);
await page.waitForTimeout(900);
check('daily clear earns a stamp', (await st()).stamps === 1);

await page.evaluate(() => window.__game.startLevel('harbor', 'endless', { seed: 7 }));
s = await st();
for (const id of s.unfound) await clickDiff(id);
await page.waitForTimeout(900);
const left = (await st()).timeLeft;
await page.locator('.result button.main').click();
s = await st();
check('endless chain carries clock + 25s into the next card', s.mode === 'endless' && s.level !== 'harbor' && Math.abs(s.timeLeft - (Math.round(left + 25))) < 1, `t=${s.timeLeft.toFixed(1)}`);

await page.evaluate(() => { window.__game.startLevel('festival', 'blink'); window.__game.setGhost(1.01); });
await page.waitForTimeout(100);
check('ghost rival finishing is reported', (await page.locator('#ghost-state').textContent()) === 'RIVAL FINISHED');
await page.evaluate(() => window.__game.setClock(0.2));
await page.waitForTimeout(400);
check('time running out shows the out-of-time card', (await st()).phase === 'over' && (await page.locator('.result h2').textContent()).includes('Out of time'));

check('no page errors or network requests', errors.length === 0, errors.join('; '));
console.log(`${pass} passed, ${fail} failed`);
await browser.close();
server.close();
process.exitCode = fail ? 1 : 0;

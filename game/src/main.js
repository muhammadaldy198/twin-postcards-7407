// Game flow: starts postcards in each mode, judges marks, runs the clock, rival and effects,
// and exposes window.__game hooks that call the same functions as the controls.
import { levelById, levelIndex, nextLevel, LEVELS, HINTS_PER_LEVEL } from './level-catalog.js';
import { MODES, modeById } from './play-modes.js';
import { createPanels } from './render-panels.js';
import { bindInput } from './marking-input.js';
import { panelToScene, sceneToPanel } from './mirror-mode.js';
import { createBlink, resetBlink, setBlinkHeld, tickBlink, showingTwin } from './blink-compare.js';
import { createGhost, tickGhost, settleGhost, ghostFound, GHOST_BONUS } from './ghost-rival.js';
import { dailyPick } from './daily-postcard.js';
import { createChain, nextLink, carryClock, CHAIN_START_SECONDS } from './endless-chain.js';
import { pickHint, HINT_COST } from './hint-ring.js';
import { burstConfetti, stepConfetti } from './found-markers.js';
import { setupHud, updateHud, markChip, hintChip, bumpCounter, flashClock } from './hud-counter.js';
import { showCard, hideCard, cardOpen, confirmCard } from './overlay-cards.js';
import { renderMenu } from './menu-album.js';
import { loadProgress, starsFor, recordClear, recordStamp, recordEndless } from './progress-stamps.js';
import * as sfx from './audio-chimes.js';

const $ = (id) => document.getElementById(id);
const HIT_SLACK = 8;
const WRONG_PENALTY = 10;
const progress = loadProgress();
const panels = createPanels($('panel-left'), $('panel-right'));
let menuMode = 'classic';

const S = {
  phase: 'menu', mode: MODES.classic, level: LEVELS[0], diffs: [], found: new Map(), score: 0, streak: 0, bestStreak: 0,
  timeLeft: 1, seconds: 1, hintsLeft: HINTS_PER_LEVEL, hintsUsed: 0, hint: null, wrongs: [], confetti: [], pops: [],
  ghost: createGhost('-', 1, 1, 1), blink: createBlink(), paused: false, chain: null, daily: null, t: 0,
  title: '', levelLabel: '', lastWhole: 0,
};

const say = (text) => { $('status').textContent = text; };

function layout() {
  const wAvail = (window.innerWidth - 24 - 14 - 28) / 2;
  const hAvail = window.innerHeight - 108 - 46 - 118 - 34;
  panels.resize(Math.floor(Math.max(240, Math.min(wAvail, hAvail / 0.7))));
}

function startLevel(id, modeId = 'classic', opts = {}) {
  const mode = modeById(modeId);
  let level; let ids; let seconds;
  if (mode.id === 'daily') {
    S.daily = dailyPick();
    level = S.daily.level; ids = S.daily.diffIds; seconds = S.daily.seconds;
  } else if (mode.id === 'endless') {
    if (!opts.continueChain || !S.chain) { S.chain = createChain(opts.seed ?? Date.now()); S.score = 0; S.bestStreak = 0; }
    seconds = opts.continueChain ? opts.seconds : CHAIN_START_SECONDS;
    let link = nextLink(S.chain);
    if (id && !opts.continueChain) { const l = levelById(id); link = { level: l, diffIds: l.scene.diffs.slice(0, 6).map((d) => d.id) }; S.chain.lastId = id; }
    level = link.level; ids = link.diffIds;
  } else {
    level = levelById(id);
    ids = level.scene.diffs.map((d) => d.id);
    seconds = Math.round(level.seconds * mode.clock);
  }
  if (mode.id !== 'endless') { S.score = 0; S.bestStreak = 0; }
  Object.assign(S, {
    phase: 'play', mode, level, diffs: level.scene.diffs.filter((d) => ids.includes(d.id)), found: new Map(), streak: 0,
    timeLeft: seconds, seconds: Math.max(seconds, 60), hintsLeft: HINTS_PER_LEVEL, hintsUsed: 0, hint: null,
    wrongs: [], confetti: [], pops: [], paused: false, lastWhole: Math.ceil(seconds), title: level.scene.title,
  });
  S.ghost = createGhost(level.ghost, S.diffs.length, seconds, level.ghostPace);
  resetBlink(S.blink, mode.blinkFree);
  S.levelLabel = mode.id === 'endless' ? `CARD ${S.chain.cleared + 1}` : mode.id === 'daily' ? `DAILY ${S.daily.key}` : `POSTCARD ${levelIndex(level.scene.id) + 1} / ${LEVELS.length}`;
  hideCard();
  $('pause-cover').hidden = true;
  $('app').className = 'show-play';
  setupHud(S);
  layout();
  panels.setScene(level.scene, ids, mode.mirror);
  say(`${S.title}: ${S.diffs.length} differences to find.`);
}

function mark(side, px, py) {
  if (S.phase !== 'play' || S.paused || cardOpen()) return;
  const p = panelToScene(side, px, py, S.mode.mirror);
  let hit = null; let best = Infinity;
  for (const d of S.diffs) {
    const dist = Math.hypot(d.x - p.x, d.y - p.y);
    if (dist <= d.r + HIT_SLACK && dist < best) { hit = d; best = dist; }
  }
  if (hit) { if (!S.found.has(hit.id)) found(hit); return; }
  wrong(side, px, py);
}

function found(d) {
  S.found.set(d.id, S.t);
  S.streak += 1;
  S.bestStreak = Math.max(S.bestStreak, S.streak);
  const pts = Math.round(100 * S.mode.scoreMult * Math.min(3, 1 + 0.25 * (S.streak - 1)));
  S.score += pts;
  S.pops.push({ x: d.x, y: d.y, text: `+${pts}`, at: S.t });
  burstConfetti(S.confetti, d.x, d.y);
  sfx.chimeFound(S.streak);
  markChip(d);
  bumpCounter();
  if (S.hint) S.hint = S.hint.id === d.id ? null : pickHint(S.diffs, S.found, null);
  const left = S.diffs.length - S.found.size;
  say(`Found: ${d.name}. ${left} left.`);
  if (left === 0) clearLevel();
}

function wrong(side, x, y) {
  S.streak = 0;
  S.timeLeft = Math.max(0, S.timeLeft - WRONG_PENALTY);
  S.score = Math.max(0, S.score - 25);
  S.wrongs.push({ side, x, y, at: S.t });
  const at = panelToScene(side, x, y, S.mode.mirror);
  S.pops.push({ x: at.x, y: at.y, text: `-${WRONG_PENALTY}s`, at: S.t, bad: true });
  flashClock();
  sfx.buzzWrong();
  const board = $('board');
  board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake');
  say(`No difference there. Minus ${WRONG_PENALTY} seconds.`);
}

function useHint() {
  if (S.phase !== 'play' || S.paused || S.hintsLeft === 0 || S.hint) return;
  S.hint = pickHint(S.diffs, S.found, null);
  if (!S.hint) return;
  S.hintsLeft -= 1; S.hintsUsed += 1;
  S.score = Math.max(0, S.score - HINT_COST);
  hintChip(S.hint.id);
  sfx.shimmerHint();
  say('Hint: look inside the dashed ring.');
}

function togglePause() {
  if (S.phase !== 'play' || cardOpen()) return;
  S.paused = !S.paused;
  $('pause-cover').hidden = !S.paused;
  setBlinkHeld(S.blink, false);
  say(S.paused ? 'Paused.' : 'Resumed.');
}

function blink(held) {
  if (S.phase !== 'play' || S.paused) { setBlinkHeld(S.blink, false); return; }
  setBlinkHeld(S.blink, held);
}

function clearLevel() {
  S.phase = 'clear';
  setBlinkHeld(S.blink, false);
  const beaten = settleGhost(S.ghost);
  const timeBonus = Math.ceil(S.timeLeft) * 10;
  S.score += timeBonus + (beaten ? GHOST_BONUS : 0);
  const stars = starsFor({ hintsUsed: S.hintsUsed, timeLeft: S.timeLeft, seconds: S.seconds });
  const lines = [`Time bonus +${timeBonus}`, beaten ? `Beat ${S.ghost.name} +${GHOST_BONUS}` : `${S.ghost.name} got there first`, `Best streak x${S.bestStreak}`, `<b>Score ${S.score.toLocaleString('en-US')}</b>`];
  const id = S.level.scene.id;
  setTimeout(() => {
    sfx.thumpStamp();
    if (S.mode.id === 'endless') {
      const carry = carryClock(S.chain, S.timeLeft);
      showCard({ title: `Card ${S.chain.cleared} cleared!`, stamp: `CHAIN<br>${S.chain.cleared}`, lines: [`${Math.ceil(S.timeLeft)}s left + 25s bonus carried`, `Next clock ${carry}s`, `<b>Chain score ${S.score.toLocaleString('en-US')}</b>`], actions: [{ label: 'Next card', run: () => startLevel(null, 'endless', { continueChain: true, seconds: carry }) }, { label: 'Album', run: showMenu }] });
      return;
    }
    if (S.mode.id === 'daily') {
      recordStamp(progress, S.daily.key);
      showCard({ title: 'Daily postcard stamped!', stars, stamp: `DAILY<br>${S.daily.key.slice(5)}`, lines: [...lines, `Stamps collected: ${progress.stamps.length}`], actions: [{ label: 'Album', run: showMenu }] });
      return;
    }
    recordClear(progress, levelIndex(id) + 1, id, stars, S.score);
    const next = nextLevel(id);
    const actions = [];
    if (next) actions.push({ label: `Next: ${next.scene.title}`, run: () => startLevel(next.scene.id, S.mode.id) });
    actions.push({ label: 'Replay', run: () => startLevel(id, S.mode.id) }, { label: 'Album', run: showMenu });
    showCard({ title: 'Postcard stamped!', stars, stamp: `${S.mode.label.toUpperCase()}<br>CLEAR`, lines, actions });
  }, 650);
}

function timeUp() {
  S.phase = 'over';
  setBlinkHeld(S.blink, false);
  if (S.mode.id === 'endless') {
    recordEndless(progress, S.chain.cleared);
    showCard({ title: 'The chain snapped!', lines: [`Cards cleared: ${S.chain.cleared}`, `Best ever: ${progress.endlessBest}`, `<b>Score ${S.score.toLocaleString('en-US')}</b>`], actions: [{ label: 'New chain', run: () => startLevel(null, 'endless') }, { label: 'Album', run: showMenu }] });
    return;
  }
  showCard({ title: 'Out of time!', lines: [`Found ${S.found.size} of ${S.diffs.length}`, `${S.ghost.name} is still grinning.`], actions: [{ label: 'Try again', run: () => startLevel(S.level.scene.id, S.mode.id) }, { label: 'Album', run: showMenu }] });
}

function showMenu() {
  S.phase = 'menu';
  S.paused = false;
  hideCard();
  document.body.classList.remove('urgent');
  $('app').className = 'show-menu';
  renderMenu($('menu'), progress, menuMode, (id, mode) => { sfx.blipUi(); startLevel(id, mode); }, (m) => { menuMode = m; sfx.blipUi(); showMenu(); });
}

const input = bindInput(panels, {
  mark, hint: useHint, pause: togglePause, blink, confirm: confirmCard,
  mute: () => { $('btn-sound').classList.toggle('off', sfx.toggleMute()); },
  playing: () => S.phase === 'play' && !S.paused && !cardOpen(),
});
$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', togglePause);
$('btn-sound').addEventListener('click', () => $('btn-sound').classList.toggle('off', sfx.toggleMute()));
$('btn-menu').addEventListener('click', showMenu);
window.addEventListener('resize', () => { if (S.phase !== 'menu') layout(); });

let prev = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - prev) / 1000);
  prev = now;
  S.t += dt;
  if (S.phase === 'play' && !S.paused && !cardOpen()) {
    S.timeLeft -= dt;
    tickGhost(S.ghost, dt);
    tickBlink(S.blink, dt);
    const whole = Math.ceil(S.timeLeft);
    if (whole < S.lastWhole) { S.lastWhole = whole; if (whole <= 30 && whole > 0) sfx.tickClock(whole <= 10); }
    if (S.timeLeft <= 0) { S.timeLeft = 0; timeUp(); }
  }
  stepConfetti(S.confetti, dt);
  S.pops = S.pops.filter((p) => S.t - p.at < 1);
  S.wrongs = S.wrongs.filter((w) => S.t - w.at < 1.4);
  if (S.phase !== 'menu') {
    panels.draw({ diffs: S.diffs, found: S.found, hint: S.hint, wrongs: S.wrongs, confetti: S.confetti, pops: S.pops, t: S.t,
      blinkTwin: showingTwin(S.blink, S.t), crosshair: input.crosshair, lens: input.lens });
    updateHud(S);
  }
  requestAnimationFrame(frame);
}

// Test and screenshot hooks: each calls the same function the mouse or keyboard would.
window.__game = {
  startLevel: (id, mode = 'classic', opts = {}) => startLevel(id, mode, opts),
  markDifference: (id) => {
    const d = S.diffs.find((x) => x.id === id);
    if (!d) return false;
    const p = sceneToPanel('right', d.x, d.y, S.mode.mirror);
    mark('right', p.x, p.y);
    return S.found.has(id);
  },
  clickPanel: (side, x, y) => mark(side, x, y),
  useHint,
  setClock: (s) => { S.timeLeft = s; S.lastWhole = Math.ceil(s); },
  setMode: (m) => startLevel(S.level.scene.id, m),
  blinkOn: (on) => blink(on),
  setGhost: (share) => { S.ghost.elapsed = share * S.ghost.finishAt; },
  pause: togglePause,
  showMenu,
  levels: () => LEVELS.map((l) => ({ id: l.scene.id, diffs: l.scene.diffs })),
  diffPoint: (id, side = 'right') => {
    const d = S.diffs.find((x) => x.id === id);
    const p = sceneToPanel(side, d.x, d.y, S.mode.mirror);
    return panels.clientPoint(side, p.x, p.y);
  },
  panelPoint: (side, x, y) => panels.clientPoint(side, x, y),
  state: () => ({
    phase: S.phase, mode: S.mode.id, level: S.level.scene.id, found: [...S.found.keys()], total: S.diffs.length,
    left: S.diffs.length - S.found.size, unfound: S.diffs.filter((d) => !S.found.has(d.id)).map((d) => d.id), score: S.score, streak: S.streak,
    timeLeft: S.timeLeft, hintsLeft: S.hintsLeft, hint: S.hint?.id ?? null, paused: S.paused, blinkHeld: S.blink.held,
    blinkTwin: showingTwin(S.blink, S.t), mirror: panels.mirror, ghost: ghostFound(S.ghost), overlay: cardOpen(),
    crosshair: { ...input.crosshair }, stamps: progress.stamps.length, unlocked: progress.unlocked, daily: S.daily?.key ?? null,
  }),
};

showMenu();
requestAnimationFrame(frame);

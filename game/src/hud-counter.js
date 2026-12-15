// The heads-up display: giant "N LEFT" counter and pips, clock and time bar, score, streak flame,
// hint button, ghost race track and the found-name chips.
import { ghostFound } from './ghost-rival.js';

const $ = (id) => document.getElementById(id);
const last = new Map();
function set(id, value, prop = 'textContent') {
  const key = `${id}.${prop}`;
  if (last.get(key) === value) return;
  last.set(key, value);
  $(id)[prop] = value;
}

export function clockText(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Rebuild the per-level parts: title, pips and chips.
export function setupHud(S) {
  last.clear();
  $('scene-title').textContent = S.title;
  $('mode-tag').textContent = S.mode.tag;
  $('level-no').textContent = S.levelLabel;
  $('ghost-name').textContent = S.ghost.name;
  $('twin-tag').textContent = S.mode.mirror ? 'MIRROR TWIN' : 'TWIN';
  $('twin-tag').className = S.mode.mirror ? 'panel-tag mirror' : 'panel-tag twin';
  $('pips').innerHTML = S.diffs.map(() => '<i></i>').join('');
  $('chips').innerHTML = S.diffs.map((d, i) => `<span class="chip" data-id="${d.id}"><i>?</i><span>#${i + 1}</span></span>`).join('');
}

export function markChip(d) {
  const chip = document.querySelector(`.chip[data-id="${d.id}"]`);
  if (!chip) return;
  chip.className = 'chip found';
  chip.innerHTML = `<i></i><span>${d.name}</span>`;
}

export function hintChip(id) {
  document.querySelectorAll('.chip.hinted').forEach((c) => c.classList.remove('hinted'));
  document.querySelector(`.chip[data-id="${id}"]`)?.classList.add('hinted');
}

export function bumpCounter() {
  const el = $('left-n');
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 180);
  const st = $('streak');
  st.classList.add('pop');
  setTimeout(() => st.classList.remove('pop'), 160);
}

export function updateHud(S) {
  const left = S.diffs.length - S.found.size;
  set('left-n', String(left));
  const pips = $('pips').children;
  [...pips].forEach((p, i) => p.classList.toggle('on', i < S.found.size));
  set('score', S.score.toLocaleString('en-US'));
  set('streak-n', `x${S.streak}`);
  $('streak').className = `streak${S.streak === 0 ? ' cold' : ''}${S.streak >= 3 ? ' hot' : ''}`;
  set('clock', clockText(S.timeLeft));
  $('timebar-fill').style.width = `${Math.max(0, Math.min(1, S.timeLeft / S.seconds)) * 100}%`;
  set('hint-n', String(S.hintsLeft));
  $('btn-hint').disabled = S.hintsLeft === 0;
  document.body.classList.toggle('urgent', S.timeLeft < 30 && S.phase === 'play');
  const blink = S.mode.blinkFree ? 'BLINK: SPACE' : `BLINK ${S.blink.budget.toFixed(1)}s`;
  set('blink-meter', blink);
  $('blink-meter').classList.toggle('off', !S.mode.blinkFree && S.blink.budget <= 0);
  // Ghost race track
  const total = S.diffs.length;
  $('ghost-you').style.left = `${4 + (S.found.size / total) * 90}%`;
  $('ghost-rival').style.left = `${4 + (ghostFound(S.ghost) / total) * 90}%`;
  const rival = Math.floor(ghostFound(S.ghost));
  const ahead = S.found.size >= ghostFound(S.ghost);
  set('ghost-you', `YOU ${S.found.size}`);
  set('ghost-rival', `${S.ghost.name.split(' ')[0].toUpperCase()} ${rival}`);
  set('ghost-state', S.ghost.won ? 'RIVAL FINISHED' : ahead ? 'AHEAD! BEAT IT +300' : `BEHIND BY ${Math.max(1, rival - S.found.size)}! +300`);
  $('ghost-state').classList.toggle('lost', S.ghost.won || !ahead);
}

// Flash the clock red when a wrong click costs seconds.
export function flashClock() {
  const el = $('clock');
  el.classList.add('hit');
  setTimeout(() => el.classList.remove('hit'), 350);
}

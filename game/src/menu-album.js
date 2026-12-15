// The album menu: mode picker, seven postcard thumbnails with stars, locks and best scores,
// plus the Daily Postcard and Endless chain cards.
import { LEVELS } from './level-catalog.js';
import { MODES } from './play-modes.js';
import { W, H } from './paint-kit.js';
import { dailyPick } from './daily-postcard.js';

function thumb(scene) {
  const c = document.createElement('canvas');
  c.width = 300; c.height = 210;
  const g = c.getContext('2d');
  g.scale(300 / W, 210 / H);
  scene.draw(g, () => false);
  return c;
}

export function renderMenu(root, progress, chosenMode, onStart, onMode) {
  const mode = MODES[chosenMode];
  const daily = dailyPick();
  root.innerHTML = `
    <div class="menu-head">
      <div><h1>Twin Postcards: <span>The Living Album</span></h1>
      <p>Every postcard has a twin that is not quite the same. Spot the planted changes before the clock and your rival.</p></div>
      <div class="stamp-box">DAILY STAMPS: ${progress.stamps.length}<br>ENDLESS BEST: ${progress.endlessBest} cards</div>
    </div>
    <div class="modes">${Object.values(MODES).map((m) => `<button data-mode="${m.id}" class="${m.id === chosenMode ? 'on' : ''}">${m.label}</button>`).join('')}</div>
    <div class="mode-desc">${mode.desc}</div>
    <div class="album"></div>
    <div class="controls-line">Click a change on either postcard. Keyboard: arrows/WASD move, Enter marks, Tab swaps panel, H hint, SPACE blink, SHIFT magnifier, P pause, M mute.</div>`;
  root.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => onMode(b.dataset.mode)));
  const album = root.querySelector('.album');
  if (chosenMode === 'daily' || chosenMode === 'endless') {
    const card = document.createElement('button');
    card.className = 'card special';
    const scene = chosenMode === 'daily' ? daily.level.scene : LEVELS[(progress.endlessBest) % LEVELS.length].scene;
    card.appendChild(thumb(scene));
    card.insertAdjacentHTML('beforeend', chosenMode === 'daily'
      ? `<div class="name big">Daily Postcard ${daily.key}</div><div class="meta"><span>${scene.title}: ${daily.diffIds.length} changes</span><span>${progress.stamps.includes(daily.key) ? 'STAMPED' : 'NOT YET STAMPED'}</span></div>`
      : `<div class="name big">Start the endless chain</div><div class="meta"><span>6 changes per card, +25s per clear</span><span>Best ${progress.endlessBest}</span></div>`);
    card.addEventListener('click', () => onStart(chosenMode === 'daily' ? daily.level.scene.id : null, chosenMode));
    album.appendChild(card);
    return;
  }
  LEVELS.forEach((lvl, i) => {
    const rec = progress.levels[lvl.scene.id] ?? { stars: 0, best: 0 };
    const locked = i + 1 > progress.unlocked;
    const card = document.createElement('button');
    card.className = `card${locked ? ' locked' : ''}`;
    card.appendChild(thumb(lvl.scene));
    card.insertAdjacentHTML('beforeend', `<div class="name">${i + 1}. ${lvl.scene.title}</div>
      <div class="meta"><span>${lvl.scene.diffs.length} changes</span><span class="stars">${'&#9733;'.repeat(rec.stars)}${'&#9734;'.repeat(3 - rec.stars)}</span></div>
      <div class="meta"><span>${lvl.seconds}s vs ${lvl.ghost}</span><span>Best ${rec.best}</span></div>`);
    if (!locked) card.addEventListener('click', () => onStart(lvl.scene.id, chosenMode));
    album.appendChild(card);
  });
}

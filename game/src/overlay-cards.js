// Modal cards over the board: level clear (with the postcard stamp), time up, endless chain results.
const box = () => document.getElementById('overlay');

export function showCard({ title, lines = [], stars = null, stamp = null, actions }) {
  const el = box();
  const starRow = stars === null ? '' : `<div class="stars">${'&#9733;'.repeat(stars)}${'&#9734;'.repeat(3 - stars)}</div>`;
  el.innerHTML = `<div class="result">
    ${stamp ? `<div class="post-stamp">${stamp}</div>` : ''}
    <h2>${title}</h2>${starRow}
    ${lines.map((l) => `<div class="line">${l}</div>`).join('')}
    <div class="actions">${actions.map((a, i) => `<button data-i="${i}" class="${i === 0 ? 'main' : ''}">${a.label}</button>`).join('')}</div>
  </div>`;
  el.hidden = false;
  el.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { hideCard(); actions[Number(b.dataset.i)].run(); }));
  el.querySelector('button.main')?.focus();
}

export function hideCard() {
  box().hidden = true;
  box().innerHTML = '';
}

export function cardOpen() {
  return !box().hidden;
}

// Enter / Space picks the highlighted (first) action.
export function confirmCard() {
  box().querySelector('button.main')?.click();
}

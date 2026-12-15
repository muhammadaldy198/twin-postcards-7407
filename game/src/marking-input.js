// Mouse and keyboard input: clicks and the keyboard crosshair mark spots; keys for hint, pause,
// mute, blink and the twin magnifier.
const STEP = 12;

export function bindInput(panels, act) {
  const input = { crosshair: { side: 'left', x: 300, y: 210, visible: false }, lens: null, shift: false, rightHeld: false, pointer: null };

  for (const side of ['left', 'right']) {
    const c = side === 'left' ? panels.left : panels.right;
    c.addEventListener('pointerdown', (e) => {
      const p = panels.toLogical(side, e.clientX, e.clientY);
      if (e.button === 2) { input.rightHeld = true; input.pointer = { side, ...p }; refreshLens(); return; }
      if (e.button !== 0) return;
      input.crosshair = { side, x: p.x, y: p.y, visible: false };
      act.mark(side, p.x, p.y);
    });
    c.addEventListener('pointermove', (e) => {
      input.pointer = { side, ...panels.toLogical(side, e.clientX, e.clientY) };
      input.crosshair.visible = false;
      refreshLens();
    });
    c.addEventListener('pointerleave', () => { input.pointer = null; refreshLens(); });
    c.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  window.addEventListener('pointerup', (e) => { if (e.button === 2) { input.rightHeld = false; refreshLens(); } });

  function refreshLens() {
    const on = input.shift || input.rightHeld;
    const at = input.crosshair.visible ? input.crosshair : input.pointer;
    input.lens = on && at ? { side: at.side, x: at.x, y: at.y } : null;
  }

  function move(dx, dy) {
    const ch = input.crosshair;
    ch.visible = true;
    ch.x = Math.max(0, Math.min(600, ch.x + dx));
    ch.y = Math.max(0, Math.min(420, ch.y + dy));
    refreshLens();
  }

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'shift') { input.shift = true; refreshLens(); return; }
    if (!act.playing()) {
      if (k === 'enter' || k === ' ') act.confirm?.();
      if (k === 'p' || k === 'escape') act.pause();
      return;
    }
    const moves = { arrowleft: [-STEP, 0], a: [-STEP, 0], arrowright: [STEP, 0], d: [STEP, 0], arrowup: [0, -STEP], w: [0, -STEP], arrowdown: [0, STEP], s: [0, STEP] };
    if (moves[k]) { e.preventDefault(); move(...moves[k]); return; }
    if (k === 'tab') { e.preventDefault(); input.crosshair.side = input.crosshair.side === 'left' ? 'right' : 'left'; input.crosshair.visible = true; refreshLens(); return; }
    if (k === 'enter' || k === 'f') { const ch = input.crosshair; ch.visible = true; act.mark(ch.side, ch.x, ch.y); return; }
    if (k === 'h') act.hint();
    else if (k === 'p' || k === 'escape') act.pause();
    else if (k === 'm') act.mute();
    else if ((k === ' ' || k === 'b') && !e.repeat) { e.preventDefault(); act.blink(true); }
  });
  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'shift') { input.shift = false; refreshLens(); }
    if (k === ' ' || k === 'b') act.blink(false);
  });
  window.addEventListener('blur', () => { input.shift = false; input.rightHeld = false; refreshLens(); act.blink(false); });
  return input;
}

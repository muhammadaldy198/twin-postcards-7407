# Twin Postcards: The Living Album
[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/muhammadaldy198/twin-postcards-7407/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/muhammadaldy198/twin-postcards-7407/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game. Seven hand-drawn postcards each have a twin with changes planted in it. Find every change before the clock runs out and before your ghost rival gets there first.

## How to play
- The original postcard is on the left and its twin on the right. Click a change on either panel.
- A correct find draws a gold ring with a green check on both panels, plays a chime that climbs with your streak, and fills in the change's name chip.
- A wrong click shows a red X and an ink blot, costs 10 seconds and resets your streak.
- The giant **N LEFT** counter and its pips show how many changes remain.
- **Hints** (3 per postcard, -50 points) put a pulsing dashed ring around one unfound change. The ring is sized so it never overlaps a found ring.
- **Ghost rival**: a rival stamp moves along the race track at the level's pace. Clear the postcard before it reaches the finish for +300.
- Under 30 seconds the clock turns red and pulses, the panel frames glow and the clock ticks.
- Scoring: 100 per find times the streak multiplier (up to x3), +10 per second left, +300 for beating the rival. You earn 1 to 3 stars per postcard, and clearing one unlocks the next.

## Modes
| Mode | What changes |
|---|---|
| Classic | Side by side, with a 4 second blink budget per postcard |
| Blink | Hold SPACE and the original flickers to the twin so changes pop. Blink is unlimited, the clock is 20% shorter, points x1.5 |
| Mirror | The twin is flipped left to right, so signs read backwards. Points x1.3 |
| Endless | Postcards chain on, 6 changes each. Leftover seconds carry over with a +25s bonus per clear |
| Daily Postcard | The date picks the scene and 6 to 8 of its changes, the same for everyone that day. A clear earns that day's stamp |

## Levels
| # | Postcard | Changes | Clock | Rival |
|---|---|---|---|---|
| 1 | Seaside Post Office | 5 bold | 90s | Postmaster Pip |
| 2 | Market Morning | 7 | 110s | Granny Greengage |
| 3 | Clockwork Bakery | 11 | 140s | Baker Brass |
| 4 | Rainy Greenhouse | 11 | 145s | Mossy Mabel |
| 5 | Harbor at Noon | 12 | 150s | Captain Gull |
| 6 | Mountain Cable Cars | 13 | 155s | Yodel Yuki |
| 7 | Festival Rooftops | 14 subtle | 160s | Lantern Lou |

The rival's pace tightens from 70% of the clock on postcard 1 to 58% on postcard 7.

## Controls
| Input | Action |
|---|---|
| Left click | Mark a spot on either panel |
| Arrows / WASD | Move the keyboard crosshair |
| Enter / F | Mark at the crosshair |
| Tab | Move the crosshair to the other panel |
| H | Hint |
| Space / B (hold) | Blink compare |
| Shift or right mouse (hold) | Twin magnifier, a small lens on both panels |
| P / Esc | Pause (covers the panels) |
| M | Mute |

## Files
- `game/index.html`, `game/style.css`: page and layout.
- `game/src/main.js`: game flow, clock, scoring and the `window.__game` hooks.
- `game/src/scene-*.js`: the seven postcards. Each one exports its list of changes (with hit circles) and a `draw(g, on)` function that paints both twins.
- `game/src/paint-kit.js`: shared drawing helpers.
- `game/src/level-catalog.js`, `play-modes.js`: level order, clocks, rivals and mode rules.
- `game/src/blink-compare.js`, `mirror-mode.js`, `endless-chain.js`, `daily-postcard.js`, `ghost-rival.js`: one file per mechanic.
- `game/src/marking-input.js`: mouse and keyboard input.
- `game/src/render-panels.js`, `found-markers.js`, `hint-ring.js`: drawing the panels, the markers and the hint ring.
- `game/src/hud-counter.js`, `menu-album.js`, `overlay-cards.js`: the HUD, the album menu and the result cards.
- `game/src/audio-chimes.js`: WebAudio synth sounds.
- `game/src/progress-stamps.js`: saved stars, best scores, unlocks and stamps (localStorage).
- `main.ts`: copies `game/` and `screenshots/` to the output directory and writes `dossier.json`.
- `take-screenshots.mjs`, `tools/static-server.mjs`, `tools/smoke-test.mjs`, `tools/check-diff-placement.mjs`: screenshot capture, a static server, a play-through test and a pixel check that every planted change stays inside its hit circle.

## Screenshots
Every screenshot shows a two-panel hunt in progress: `1-cover.jpg` (Clockwork Bakery, 6 found, 5 left, streak x5, hint ring, red clock at 0:27), `2-harbor.jpg` (Harbor at Noon, 4 found, 8 left, keyboard crosshair), `3-greenhouse.jpg` (Rainy Greenhouse in Mirror mode, 5 found, 6 left) and `4-festival.jpg` (Festival Rooftops in Blink mode, 3 found, 11 left, twin magnifier).

## Checks
- `tools/check-diff-placement.mjs` renders each of the 73 planted changes on its own and compares the pixels with the original. It checks that each change stays inside its hit circle and changes at least 25 pixels. All 73 pass.
- `tools/smoke-test.mjs` plays the game with real mouse and keyboard input and runs 24 checks: correct and wrong clicks, hint, blink, pause, keyboard crosshair, level clear and unlock, mirror hit mapping, daily seed and stamp, endless clock carry-over, rival finish, time-up, and no network requests.

## Run locally
```sh
node tools/static-server.mjs            # then open http://127.0.0.1:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
NODE_PATH=/path/to/node_modules node tools/smoke-test.mjs          # needs playwright
NODE_PATH=/path/to/node_modules node tools/check-diff-placement.mjs
NODE_PATH=/path/to/node_modules node take-screenshots.mjs
```
The game is plain HTML, CSS and ES modules. It uses no libraries, images, fonts or network requests.

License: MIT (see LICENSE).

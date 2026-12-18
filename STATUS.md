# Status

## What was built

- Local-first static HTML/JS web app (no build step, no CDN, no game assets) for FFXIV crafters optimizing macro rotations for specific stats (Craftsmanship, Control, CP), item progress/quality targets, and a reliability target.
- Simulation engine (`js/sim.js`) models CP costs, durability costs, progress gains, quality gains (including Rapid Synthesis/Touch success chances, Inner Focus, and Byregot's Blow), with pluggable RNG for tests.
- UI (`index.html`, `js/ui.js`, `css/style.css`) provides two rotatable action palettes, a compare view (progress, quality, durability left, CP left, action success rate, target check), accessibility touches (semantic HTML, labels, ARIA live regions, focus styles).
- localStorage persistence: draft autosave and named presets, plus JSON export/import of all presets.
- Unit tests (`tests/sim.test.mjs`) run with `node --test`.

## How to run

Open `index.html` in a browser. Or from the repo root:

```bash
npm test
```

Then open `index.html` in a browser (no server required).

## Verification

- `npm test` (node --test tests/*.test.mjs): 16 tests, 16 pass, 0 fail.
- Manual check: index.html loads, action buttons append actions to Rotation A/B, simulate/compare produce result cards and a comparison table.

## Known gaps

- Simulation model is a simplified fan model, not a full FFXIV simulation.
- "Byregot's Blow" quality bonus only applies when Inner Quiet stacks are available.
- Reliability target compares action success rate against the target percent.
- No automated browser-level (DOM) tests; only engine unit tests.

Copyright (c) 2026 Asdale Dynamics, LLC

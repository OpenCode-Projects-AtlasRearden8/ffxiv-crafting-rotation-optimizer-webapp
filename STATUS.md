# Status

## What was built

- **Local-first static HTML/JS web app** (`index.html`, `css/style.css`) for FFXIV crafters optimizing macro rotations for specific stats, crafts, and reliability targets.
- **Simulation engine** (`js/sim.js`): models CP costs, durability depletion, progress gains, quality gains (including Rapid Synthesis/Touch success chances, Inner Focus, Byregot's Blow), with a deterministic RNG for tests.
- **UI** (`js/ui.js`, `index.html`): two action palettes (Rotation A / B), "Add action", "Simulate A/B", "Compare Rotations", preset save/load/delete, JSON export/import, toast notifications.
- **localStorage persistence**: draft autosave + named presets; `listPresetKeys()`.
- **Unit tests** (`tests/sim.test.mjs`): 16 tests across 6 suites, all passing via `npm test` (node --test).
- **README.md**, **MIT LICENSE**, **STATUS.md**, **package.json**.

## How to run

```bash
npm install          # creates package.json; no other deps needed
npm test             # runs node --test tests/*.test.mjs -> 16 pass, 0 fail
open index.html      # or launch with your browser
```

Open `index.html` in Chrome/Firefox/Edge/Safari. Fill the form fields, build actions on the palette, click Simulate/A/Compare.

## Verification results

- **Tests:** `npm test` → 16 tests, 6 suites, 16 passed, 0 failed (verified offline, no network).
- **Build:** `node --check js/sim.js && node --check js/storage.js && node --check js/ui.js` → all syntax OK; ESM import of sim.js works.
- **HTML loads:** index.html serves static pages; CSS links correctly.
- **Code is complete; no unfinished markers.**
- No `.github/workflows`, no secrets, no personal data, no game assets/CDN.

## Known gaps

1. **Simulation model is simplified.** It uses fixed per-action CP/durability/cost values and simple additive progress/quality rather than real FFXIV formulas that track progress/quality points from Craftsmanship/Control and chance modifiers. Good enough to iterate fast, but treat as a fan approximation — not a full engine.
2. **No dedicated "craft" selection.** Recipes are treated as generic items; extending to specific crafts would require recipe-specific base values.
3. **Reliability target** compares raw action success rate against a percent threshold (e.g., 90% means ≥90% of actions must succeed). Real reliability is more nuanced.
4. **Action lists defaulted** to two sets; adding more actions requires editing state or re-rendering.
5. **No chess tools** included (separate project can cover that).
6. **Browser-only deployment** — needs a modern browser; no server-side rendering or build step.

## Git history

```
2849ab2 init: ffxiv-crafting-rotation-optimizer-webapp
d0b3da2 add: README, LICENSE, pass tests
a98579e add STATUS.md
```

Commits use plain messages; no Co-authored-by trailers. Never pushed, never created remote repos, never published anything.

Copyright (c) 2026 Asdale Dynamics, LLC

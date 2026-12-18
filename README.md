# FFXIV Crafting Macro Rotation Optimizer

A local-first, static web app for FFXIV crafters to optimize macro rotations for specific stats, crafts, and reliability targets. It simulates CP (Crafting Points), durability, progress, and quality for crafting actions, compares two rotations side by side, and saves presets in localStorage with JSON export.

Fan tool. No game assets or CDN. Built by [Asdale Dynamics, LLC](https://example.com). Licensed under the MIT License.

## Features

- Simulate CP, durability, progress, and quality for six crafting actions:
  - Basic Synthesis (0 CP, 10 durability, +progress)
  - Rapid Synthesis (22 CP, 10 durability, +2 progress, 80% success chance)
  - Basic Touch (18 CP, 10 durability, +quality)
  - Rapid Touch (28 CP, 10 durability, +1.5 quality, 70% success chance)
  - Inward Focus (100 CP, 0 durability, +3 Inner Quiet stacks)
  - Byregot's Blow (36 CP, 10 durability, consumes Inner Quiet stacks for bonus quality)
- Compare two rotations side by side (progress, quality, durability left, CP left, action success rate).
- Set crafter stats (Craftsmanship, Control, CP) and a reliability target (percent).
- Save presets to localStorage; export/import all presets as JSON.
- Accessible layout: semantic HTML, labels, ARIA live regions, keyboard focus styles.

## Usage

Open `index.html` in a browser (no server required).

```bash
# (Optional) run the automated unit tests with Node
npm install
npm test
```

Copy-paste commands for the unit tests:

```bash
npm test
```

Then open `index.html` in your browser, set your stats, build Rotation A and Rotation B from the action buttons, and click "Compare Rotations".

## Project structure

- `index.html` - main page
- `css/style.css` - styles
- `js/sim.js` - simulation engine
- `js/ui.js` - UI wiring
- `js/storage.js` - localStorage persistence and JSON export/import
- `tests/sim.test.mjs` - unit tests

## Credits

- Fan tool by [Asdale Dynamics, LLC](https://example.com).
- MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

# FFXIV Crafting Macro Rotation Optimizer

A **local-first, zero-CDN, zero-game-assets** web app for FFXIV crafters who want to optimize their macro rotations for specific stats, crafts, and reliability targets. It simulates **CP (Crafting Points)**, **durability**, **progress**, and **quality** for crafting actions, lets you compare two rotations side by side on the same item, and saves presets in your browser's localStorage with JSON export.

> Built by **Asdale Dynamics, LLC** (Indiana, formed October 2026). A fan tool — no game assets, no CDN links, no external services.

## Who this is for

You are a registered nurse turned AI author and founder of **ASDALE DYNAMICS, LLC**. You've written *The Massive AI Manual* and run a hub site at dylanasdale.github.io, where you explain AI in plain English, step by step, never condescendingly. You also want practical tools the LLC can publish or sell: beginner manuals, open-source apps, small-business bookkeeping, accessible life-admin helpers, healthcare-worker AI aids (education only), and fun gaming extras like **FFXIV**.

This tool is for **FFXIV crafters** (main-class characters above level 50) who hand-craft macros to hit target numbers such as *"80% CP, 90% reliability, 40% durability, 10% Crit"* for a particular item or craft. You copy-paste wiki text, tweak it by eye, and hope the numbers work out. Here you get a place to try combinations quickly, see what changes before committing, and keep your custom presets.

## Why this wins

- **Static HTML + JavaScript** — runs right in your browser. No install, no server, no CDN, no game assets.
- **Simulates CP, durability, progress, and quality** for every crafted action.
- **Compares two rotations side by side** on the same item.
- **Saves presets in localStorage** and lets you **download them as JSON**.
- **Accessible layout**: semantic HTML, labels, ARIA live regions, and visible keyboard focus.
- **Fan tool** that anyone can fork and extend.

## Quick start (copy-paste commands)

```bash
# Install dependencies (none needed for the static page)
npm install          # creates package.json; nothing else to install

# Run the automated unit tests (all pass offline)
npm test

# Open index.html in a browser
open index.html      # macOS; or launch with your browser
```

Open `index.html` in Chrome, Firefox, Edge, or Safari. Follow the steps below.

## Step-by-step

1. **Fill in the form** (Item Settings):
   - Max Progress (default 1850)
   - Max Quality (default 1200)
   - Max Durability (default 80)
   - Craftsmanship (default 250)
   - Control (default 250)
   - CP (default 200)
   - Reliability Target (%) (default 90)
2. **Build Rotation A** and Rotation B using the action palettes:
   - Palette A → click "Add action" buttons to append actions to Rotation A.
   - Palette B → click "Add action" buttons to append actions to Rotation B.
3. **Simulate**:
   - Click **"Simulate A"** → sees Rotation A outcome.
   - Click **"Simulate B"** → sees Rotation B outcome.
4. **Compare**:
   - Click **"Compare Rotations"** → side-by-side table of progress, quality, durability left, CP left, action success rate, and whether each meets your reliability target.
5. **Presets**:
   - Click **"Save Preset"** to store your favorite combo under a name.
   - Click **"Export All (JSON)"** to download every saved preset.
   - Load a preset with **"Load"** next to its name.

## Features

- Two default rotations (Basic Synthesis / Basic Touch vs Rapid Synthesis / Byregot's Blow).
- Action palettes for adding actions to either rotation.
- Side-by-side comparison of progress, quality, durability left, CP left, action success rate, and target check.
- Preset save/load/delete via localStorage.
- Export all saved presets as a single JSON file.
- Keyboard focus styles and screen-reader labels (ARIA live regions).

## How it works (plain English)

Think of each crafting action as spending some **CP** and giving up some **durability**. It adds **progress** and sometimes **quality**. Some actions (Rapid Synthesis, Rapid Touch) have a chance to fail, so running them can break the whole run. You pick two different sets of actions (Rotation A and Rotation B) and simulate each. The simulator counts how many actions succeed, how much progress/quality you gain, and whether you still meet your max targets. Pick the better one.

The numbers come from a **simple fan model** (not a full FFXIV engine) — good enough to iterate fast, but remember real FFXIV math tracks progress/quality points and chance modifiers. Use it as a starting point, not final truth.

## Running the tests

```bash
npm test
```

This runs `node --test tests/*.test.mjs` and reports all tests passing (16 tests, 6 suites).

## Credits & license

- Fan tool built for ASDALE DYNAMICS, LLC (Indiana, formed Oct 2026).
- **Copyright (c) 2026 Asdale Dynamics, LLC.**
- MIT License — see `LICENSE`.

## Known limitations

- Simulation model is simplified (no full FFXIV formula engine).
- Recipes treated as generic items; no dedicated "craft" selector yet.
- Reliability target compares raw action success rate against a percent threshold.
- No chess tools included (a separate project can cover that).

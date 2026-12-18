import {
  ACTION_DEFINITIONS,
  ACTION_LIST,
  simulateRotation,
  progressPercent,
  qualityPercent,
  rotationComplete,
} from './sim.js';
import {
  initStorage,
  saveDraft,
  getDraft,
  savePreset,
  loadPreset,
  deletePreset,
  listPresetKeys,
} from './storage.js';

const DEFAULT_STATE = {
  item: { maxProgress: 1850, maxQuality: 1200, maxDurability: 80 },
  stats: { craftsmanship: 250, control: 250, cp: 200 },
  reliability: 90,
  rotationA: ['basic_synthesis', 'basic_synthesis', 'basic_touch'],
  rotationB: ['rapid_synthesis', 'basic_touch', 'byregots_blow'],
};

function el(id) {
  return document.getElementById(id);
}

let state = DEFAULT_STATE;
let ctx = null;

function updateContext() {
  ctx = {
    maxProgress: state.item.maxProgress,
    maxQuality: state.item.maxQuality,
    maxDurability: state.item.maxDurability,
    craftsmanship: state.stats.craftsmanship,
    control: state.stats.control,
    cp: state.stats.cp,
  };
}

function labelFor(id) {
  return Object.keys(ACTION_DEFINITIONS).find((k) => ACTION_DEFINITIONS[k].id === id) || id;
}

function renderPalette(containerId) {
  const container = el(containerId);
  container.innerHTML = '';
  for (const name of ACTION_LIST) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'action-btn';
    btn.textContent = name;
    btn.addEventListener('click', () => {
      state[containerId === 'palette-a' ? 'rotationA' : 'rotationB'].push(name);
      renderRotationList('rotation-a-list', 'rotationA');
      renderRotationList('rotation-b-list', 'rotationB');
    });
    container.appendChild(btn);
  }
}

function renderRotationList(listId, rotationKey) {
  const list = el(listId);
  list.innerHTML = '';
  for (let i = 0; i < state[rotationKey].length; i++) {
    const action = state[rotationKey][i];
    const item = document.createElement('div');
    item.className = 'rotation-item';
    const name = labelFor(action);
    item.innerHTML = `<span class="action-name">${name}</span><button class="action-remove" aria-label="Remove ${name}" data-idx="${i}" data-rot="${rotationKey}">×</button>`;
    list.appendChild(item);
  }
  list.querySelectorAll('.action-remove').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx, 10);
      const rot = btn.dataset.rot;
      state[rot].splice(idx, 1);
      renderRotationList(rot === 'rotationA' ? 'rotation-a-list' : 'rotation-b-list', rot);
    });
  });
}

function gatherFormState() {
  state.item.maxProgress = parseInt(el('item-max-progress').value, 10) || 1850;
  state.item.maxQuality = parseInt(el('item-max-quality').value, 10) || 1200;
  state.item.maxDurability = parseInt(el('item-max-durability').value, 10) || 80;
  state.stats.craftsmanship = parseInt(el('stat-craftsmanship').value, 10) || 250;
  state.stats.control = parseInt(el('stat-control').value, 10) || 250;
  state.stats.cp = parseInt(el('stat-cp').value, 10) || 200;
  state.reliability = parseInt(el('reliability-target').value, 10) || 90;
  updateContext();
}

function applyFormState() {
  el('item-max-progress').value = state.item.maxProgress;
  el('item-max-quality').value = state.item.maxQuality;
  el('item-max-durability').value = state.item.maxDurability;
  el('stat-craftsmanship').value = state.stats.craftsmanship;
  el('stat-control').value = state.stats.control;
  el('stat-cp').value = state.stats.cp;
  el('reliability-target').value = state.reliability;
  updateContext();
}

function runSimulation(actions) {
  return simulateRotation(actions, ctx, Math.random);
}

function renderResultCard(containerId, label, result) {
  const container = el(containerId);
  const pPct = progressPercent(result, ctx);
  const qPct = qualityPercent(result, ctx);
  const success = rotationComplete(result);
  const statusClass = success ? 'success' : 'fail';
  container.innerHTML = `
    <div class="result-label">${label}</div>
    <div class="result-value ${statusClass}">
      Success: ${success ? 'YES' : 'NO'} &nbsp;|&nbsp;
      Progress: ${result.progress}/${ctx.maxProgress} (${pPct}%) &nbsp;|&nbsp;
      Quality: ${result.quality}/${ctx.maxQuality} (${qPct}%) &nbsp;|&nbsp;
      Durability: ${result.durabilityLeft}/${ctx.maxDurability} &nbsp;|&nbsp;
      CP: ${result.cpLeft}/${ctx.cp} &nbsp;|&nbsp;
      Actions: ${result.actionsUsed} (${result.actionSuccesses} ok, ${result.actionFailures} fail)
    </div>`;
}

function renderCompare(resA, resB) {
  const container = el('compare-results');
  const row = (label, a, b) => {
    const div = document.createElement('div');
    div.className = 'compare-row';
    div.innerHTML = `<div class="compare-cell">${label}</div><div class="compare-cell">${a}</div><div class="compare-cell">${b}</div>`;
    return div;
  };
  const header = document.createElement('div');
  header.className = 'compare-row';
  header.innerHTML = '<div class="compare-cell">Metric</div><div class="compare-cell">Rotation A</div><div class="compare-cell">Rotation B</div>';
  const sA = rotationComplete(resA);
  const sB = rotationComplete(resB);
  container.innerHTML = '';
  container.appendChild(header);
  container.appendChild(row('Craft Success', sA ? '✓' : '✗', sB ? '✓' : '✗'));
  container.appendChild(row('Progress', `${resA.progress}/${ctx.maxProgress} (${progressPercent(resA, ctx)}%)`, `${resB.progress}/${ctx.maxProgress} (${progressPercent(resB, ctx)}%)`));
  container.appendChild(row('Quality', `${resA.quality}/${ctx.maxQuality} (${qualityPercent(resA, ctx)}%)`, `${resB.quality}/${ctx.maxQuality} (${qualityPercent(resB, ctx)}%)`));
  container.appendChild(row('Durability Left', `${resA.durabilityLeft}/${ctx.maxDurability}`, `${resB.durabilityLeft}/${ctx.maxDurability}`));
  container.appendChild(row('CP Left', `${resA.cpLeft}/${ctx.cp}`, `${resB.cpLeft}/${ctx.cp}`));
  container.appendChild(row('Action Success Rate', `${Math.round(resA.successRate * 100)}%`, `${Math.round(resB.successRate * 100)}%`));
  container.appendChild(row('Meets Target ' + state.reliability + '%', `${resA.successRate * 100 >= state.reliability ? '✓' : '✗'}`, `${resB.successRate * 100 >= state.reliability ? '✓' : '✗'}`));
}

function renderPresetList() {
  const container = el('preset-list');
  container.innerHTML = '';
  const keys = listPresetKeys();
  if (keys.length === 0) {
    const p = document.createElement('p');
    p.className = 'help';
    p.textContent = 'No presets saved. Fill the form and click "Save Preset".';
    container.appendChild(p);
    return;
  }
  for (const key of keys) {
    const display = key.replace(/^ffxiv-rotation-optimizer-/, '');
    const item = document.createElement('div');
    item.className = 'preset-item';
    item.innerHTML = `<span>${display}</span>
      <button class="btn btn-secondary" data-load="${display}">Load</button>
      <button class="btn btn-danger" data-del="${display}">Delete</button>`;
    container.appendChild(item);
  }
}

function showToast(msg) {
  let t = el('toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.remove(), 2500);
}

function exportAllJSON() {
  const data = {};
  for (const key of listPresetKeys()) {
    data[key] = loadPreset(key);
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ffxiv-rotation-presets_${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importJSONFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      for (const key of listPresetKeys()) deletePreset(key);
      for (const key of Object.keys(data)) {
        savePreset(key, data[key]);
      }
      renderPresetList();
      showToast('Presets imported');
    } catch (_) {
      showToast('Invalid JSON file');
    }
  };
  reader.readAsText(file);
}

function bindEvents() {
  const inputs = ['item-max-progress', 'item-max-quality', 'item-max-durability', 'stat-craftsmanship', 'stat-control', 'stat-cp', 'reliability-target'];
  inputs.forEach((id) => {
    el(id).addEventListener('input', () => {
      gatherFormState();
      saveDraft(state);
    });
  });

  el('simulate-a').addEventListener('click', () => {
    gatherFormState();
    renderResultCard('result-a', 'Rotation A', runSimulation(state.rotationA));
  });

  el('simulate-b').addEventListener('click', () => {
    gatherFormState();
    renderResultCard('result-b', 'Rotation B', runSimulation(state.rotationB));
  });

  el('compare-btn').addEventListener('click', () => {
    gatherFormState();
    const resA = runSimulation(state.rotationA);
    const resB = runSimulation(state.rotationB);
    renderResultCard('result-a', 'Rotation A', resA);
    renderResultCard('result-b', 'Rotation B', resB);
    renderCompare(resA, resB);
    showToast('Comparison complete');
  });

  el('reset-btn').addEventListener('click', () => {
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    applyFormState();
    renderRotationList('rotation-a-list', 'rotationA');
    renderRotationList('rotation-b-list', 'rotationB');
    saveDraft(state);
    showToast('Rotations reset to defaults');
  });

  el('save-preset-btn').addEventListener('click', () => {
    const name = prompt('Preset name:');
    if (!name) return;
    gatherFormState();
    savePreset(`ffxiv-rotation-optimizer-${name}`, state);
    renderPresetList();
    saveDraft(state);
    showToast(`Preset "${name}" saved`);
  });

  el('export-btn').addEventListener('click', exportAllJSON);

  el('import-file').addEventListener('change', (e) => {
    if (e.target.files[0]) importJSONFile(e.target.files[0]);
    e.target.value = '';
  });

  const presetList = el('preset-list');
  presetList.addEventListener('click', (e) => {
    const loadBtn = e.target.closest('[data-load]');
    const delBtn = e.target.closest('[data-del]');
    if (loadBtn) {
      const data = loadPreset(`ffxiv-rotation-optimizer-${loadBtn.dataset.load}`);
      if (data) {
        state = JSON.parse(JSON.stringify(data));
        applyFormState();
        renderRotationList('rotation-a-list', 'rotationA');
        renderRotationList('rotation-b-list', 'rotationB');
        showToast('Preset loaded');
      }
    }
    if (delBtn) {
      deletePreset(`ffxiv-rotation-optimizer-${delBtn.dataset.del}`);
      renderPresetList();
      showToast('Preset deleted');
    }
  });
}

function init() {
  initStorage();
  const draft = getDraft();
  if (draft) {
    state = JSON.parse(JSON.stringify(draft));
  }
  applyFormState();
  updateContext();
  renderPalette('palette-a');
  renderPalette('palette-b');
  renderRotationList('rotation-a-list', 'rotationA');
  renderRotationList('rotation-b-list', 'rotationB');
  renderPresetList();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);

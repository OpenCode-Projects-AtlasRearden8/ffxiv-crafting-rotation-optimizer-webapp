export const PRESETS_KEY = 'ffxiv-rotation-optimizer-presets';
export const DRAFT_KEY = 'ffxiv-rotation-optimizer-draft';

function readJSON(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (_) { return null; }
}

function writeJSON(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function initStorage() {
  if (!localStorage.getItem(PRESETS_KEY)) writeJSON(PRESETS_KEY, {});
}

export function saveDraft(state) {
  writeJSON(DRAFT_KEY, state);
}

export function getDraft() {
  return readJSON(DRAFT_KEY);
}

export function savePreset(key, data) {
  const presets = readJSON(PRESETS_KEY) || {};
  presets[key] = data;
  writeJSON(PRESETS_KEY, presets);
  return presets;
}

export function loadPreset(key) {
  return readJSON(PRESETS_KEY) ? (readJSON(PRESETS_KEY)[key] || null) : null;
}

export function deletePreset(key) {
  const presets = readJSON(PRESETS_KEY) || {};
  delete presets[key];
  writeJSON(PRESETS_KEY, presets);
}

export function listPresetKeys() {
  const presets = readJSON(PRESETS_KEY) || {};
  return Object.keys(presets);
}

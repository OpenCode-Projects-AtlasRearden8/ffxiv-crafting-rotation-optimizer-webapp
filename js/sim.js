export const ACTION_DEFINITIONS = {
  'Basic Synthesis': { id: 'basic_synthesis', cp: 0, dur: 10, pmul: 1, qmul: 0, chance: 1, iqAdd: 0, iqUse: false },
  'Rapid Synthesis': { id: 'rapid_synthesis', cp: 22, dur: 10, pmul: 2, qmul: 0, chance: 0.8, iqAdd: 0, iqUse: false },
  'Basic Touch': { id: 'basic_touch', cp: 18, dur: 10, pmul: 0, qmul: 1, chance: 1, iqAdd: 0, iqUse: false },
  'Rapid Touch': { id: 'rapid_touch', cp: 28, dur: 10, pmul: 0, qmul: 1.5, chance: 0.7, iqAdd: 0, iqUse: false },
  'Inward Focus': { id: 'inward_focus', cp: 100, dur: 0, pmul: 0, qmul: 0, chance: 1, iqAdd: 3, iqUse: false },
  'Byregot\'s Blow': { id: 'byregots_blow', cp: 36, dur: 10, pmul: 0, qmul: 0, chance: 1, iqAdd: 0, iqUse: true },
};

export const ACTION_LIST = Object.keys(ACTION_DEFINITIONS);

export function isAction(name) {
  return Object.prototype.hasOwnProperty.call(ACTION_DEFINITIONS, name);
}

export function defaultContext() {
  return {
    maxProgress: 1850,
    maxQuality: 1200,
    maxDurability: 80,
    craftsmanship: 250,
    control: 250,
    cp: 200,
  };
}

export function simulateRotation(actions, ctx, rng) {
  const random = typeof rng === 'function' ? rng : Math.random;
  let remainingCp = ctx.cp;
  let remainingDur = ctx.maxDurability;
  let progress = 0;
  let quality = 0;
  let iqStacks = 0;
  let usedActions = 0;
  let successfulActions = 0;
  const trace = [];

  for (const name of actions) {
    if (!isAction(name)) continue;
    const def = ACTION_DEFINITIONS[name];
    if (remainingCp < def.cp) break;
    if (remainingDur < def.dur) break;
    remainingCp -= def.cp;
    remainingDur -= def.dur;
    usedActions += 1;
    const ok = random() < def.chance;
    if (!ok) {
      trace.push({ action: name, ok: false });
      continue;
    }
    successfulActions += 1;
    if (def.pmul > 0) {
      const base = Math.round(ctx.maxProgress / 10) * def.pmul;
      progress += Math.round(base * (1 + ctx.craftsmanship / 100));
    }
    if (def.qmul > 0) {
      const base = Math.round(ctx.maxQuality / 10) * def.qmul;
      quality += Math.round(base * (1 + ctx.control / 100));
    }
    if (def.iqAdd > 0) {
      iqStacks = Math.min(3, iqStacks + def.iqAdd);
    }
    if (def.iqUse) {
      if (iqStacks > 0) {
        const base = Math.round(ctx.maxQuality / 10) * 0.3 * iqStacks;
        quality += Math.round(base * (1 + ctx.control / 100));
        iqStacks = 0;
      }
    }
    trace.push({ action: name, ok: true, progress: progress, quality: quality, iq: iqStacks });
    if (progress >= ctx.maxProgress && quality >= ctx.maxQuality) break;
  }

  const craftSuccess = progress >= ctx.maxProgress && quality >= ctx.maxQuality;
  return {
    success: craftSuccess,
    progress,
    quality,
    durabilityLeft: remainingDur,
    cpLeft: remainingCp,
    actionsUsed: usedActions,
    actionSuccesses: successfulActions,
    actionFailures: usedActions - successfulActions,
    successRate: usedActions > 0 ? successfulActions / usedActions : 0,
    trace,
  };
}

export function rotationComplete(result) {
  return result.success;
}

export function progressPercent(result, ctx) {
  if (ctx.maxProgress <= 0) return 0;
  return Math.min(100, Math.round((result.progress / ctx.maxProgress) * 100));
}

export function qualityPercent(result, ctx) {
  if (ctx.maxQuality <= 0) return 0;
  return Math.min(100, Math.round((result.quality / ctx.maxQuality) * 100));
}

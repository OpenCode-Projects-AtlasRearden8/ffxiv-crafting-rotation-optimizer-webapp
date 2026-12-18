import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import {
  ACTION_DEFINITIONS,
  ACTION_LIST,
  isAction,
  defaultContext,
  simulateRotation,
  progressPercent,
  qualityPercent,
  rotationComplete,
} from '../js/sim.js';

function deterministicContext() {
  return {
    maxProgress: 1850,
    maxQuality: 1200,
    maxDurability: 80,
    craftsmanship: 250,
    control: 250,
    cp: 200,
  };
}

const rngAlways = () => 0.1;
const rngNever = () => 0.9;

describe('ACTION_DEFINITIONS', () => {
  it('contains expected action keys', () => {
    assert.ok(ACTION_DEFINITIONS['Basic Synthesis']);
    assert.ok(ACTION_DEFINITIONS['Rapid Synthesis']);
    assert.ok(ACTION_DEFINITIONS['Basic Touch']);
    assert.ok(ACTION_DEFINITIONS['Rapid Touch']);
    assert.ok(ACTION_DEFINITIONS['Inward Focus']);
    assert.ok(ACTION_DEFINITIONS["Byregot's Blow"]);
  });

  it('ACTION_LIST matches keys', () => {
    assert.deepEqual(ACTION_LIST.sort(), Object.keys(ACTION_DEFINITIONS).sort());
  });
});

describe('isAction', () => {
  it('returns true for valid action names', () => {
    assert.equal(isAction('Basic Synthesis'), true);
    assert.equal(isAction('Rapid Synthesis'), true);
    assert.equal(isAction('Basic Touch'), true);
    assert.equal(isAction('Rapid Touch'), true);
    assert.equal(isAction('Inward Focus'), true);
    assert.equal(isAction("Byregot's Blow"), true);
  });

  it('returns false for invalid names', () => {
    assert.equal(isAction('Invalid Action'), false);
    assert.equal(isAction(''), false);
  });
});

describe('defaultContext', () => {
  it('returns context with expected defaults', () => {
    const ctx = defaultContext();
    assert.equal(ctx.maxProgress, 1850);
    assert.equal(ctx.maxQuality, 1200);
    assert.equal(ctx.maxDurability, 80);
    assert.equal(ctx.craftsmanship, 250);
    assert.equal(ctx.control, 250);
    assert.equal(ctx.cp, 200);
  });
});

describe('simulateRotation', () => {
  it('runs basic synthesis sequence and completes progress', () => {
    const ctx = deterministicContext();
    const actions = ['Basic Synthesis', 'Basic Synthesis', 'Basic Synthesis', 'Basic Synthesis', 'Basic Synthesis'];
    const result = simulateRotation(actions, ctx, rngAlways);
    assert.ok(result.progress > 0);
    assert.ok(result.durabilityLeft < ctx.maxDurability);
    assert.ok(result.cpLeft === ctx.cp); // basic synthesis costs 0 CP
  });

  it('consumes CP for CP-cost actions', () => {
    const ctx = deterministicContext();
    const actions = ['Rapid Synthesis'];
    const result = simulateRotation(actions, ctx, rngAlways);
    assert.equal(result.cpLeft, ctx.cp - 22);
  });

  it('applies quality from touch actions', () => {
    const ctx = deterministicContext();
    const actions = ['Basic Touch', 'Basic Touch', 'Basic Touch'];
    const result = simulateRotation(actions, ctx, rngAlways);
    assert.ok(result.quality > 0);
  });

  it('respects durability limit', () => {
    const ctx = { ...deterministicContext(), maxDurability: 10 };
    const actions = ['Basic Synthesis', 'Basic Synthesis'];
    const result = simulateRotation(actions, ctx, rngAlways);
    assert.ok(result.actionsUsed <= 1);
  });

  it('respects CP limit', () => {
    const ctx = { ...deterministicContext(), cp: 10 };
    const actions = ['Rapid Synthesis'];
    const result = simulateRotation(actions, ctx, rngAlways);
    assert.equal(result.actionsUsed, 0);
  });

  it('handles Inward Focus and Byregot\'s Blow', () => {
    const ctx = deterministicContext();
    const actions = ['Inward Focus', 'Basic Touch', "Byregot's Blow"];
    const result = simulateRotation(actions, ctx, rngAlways);
    assert.ok(result.quality > 0);
  });

  it('returns success when progress and quality targets met with enough actions', () => {
    const ctx = { ...deterministicContext(), maxProgress: 100, maxQuality: 50 };
    const actions = ['Basic Synthesis', 'Basic Synthesis', 'Basic Synthesis', 'Basic Touch', 'Basic Touch', 'Basic Touch'];
    const result = simulateRotation(actions, ctx, rngAlways);
    assert.ok(result.success);
    assert.equal(rotationComplete(result), true);
  });
});

describe('progressPercent and qualityPercent', () => {
  it('calculates percentages correctly', () => {
    const ctx = deterministicContext();
    const result = { progress: 925, quality: 600 };
    assert.equal(progressPercent(result, ctx), 50);
    assert.equal(qualityPercent(result, ctx), 50);
  });

  it('caps at 100%', () => {
    const ctx = deterministicContext();
    const result = { progress: 2000, quality: 1300 };
    assert.equal(progressPercent(result, ctx), 100);
    assert.equal(qualityPercent(result, ctx), 100);
  });
});

describe('rotationComplete', () => {
  it('returns true when success is true', () => {
    assert.equal(rotationComplete({ success: true }), true);
  });

  it('returns false when success is false', () => {
    assert.equal(rotationComplete({ success: false }), false);
  });
});

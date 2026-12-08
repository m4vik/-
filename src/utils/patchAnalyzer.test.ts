import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePatchStats,
  filterPatchEntries,
  getBuildArchetypeBreakdown,
} from './patchAnalyzer';
import { PATCH_CHANGES } from '../data/patchChanges';

test('computePatchStats totals match category and polarity sums', () => {
  const stats = computePatchStats(PATCH_CHANGES);
  assert.equal(stats.total, PATCH_CHANGES.length);
  assert.equal(
    stats.buffs + stats.nerfs + stats.reworks + stats.newItems,
    stats.total,
  );
  const categorySum = Object.values(stats.byCategory).reduce((a, b) => a + b, 0);
  assert.equal(categorySum, stats.total);
});

test('filterPatchEntries filters by category, polarity, build archetype, and query', () => {
  const bowBuffs = filterPatchEntries(PATCH_CHANGES, {
    category: 'active-skills',
    polarity: 'buff',
    build: 'bow-spear',
    query: '',
  });
  assert.ok(bowBuffs.length > 0);
  assert.ok(bowBuffs.every((e) => e.polarity === 'buff' && e.builds.includes('bow-spear')));

  const sparkOnly = filterPatchEntries(PATCH_CHANGES, {
    category: 'all',
    polarity: 'all',
    build: 'all',
    query: 'Spark',
  });
  assert.ok(sparkOnly.some((e) => e.name === 'Spark'));
});

test('getBuildArchetypeBreakdown partitions buffs and nerfs for crit-builds', () => {
  const breakdown = getBuildArchetypeBreakdown(PATCH_CHANGES, 'crit-builds');
  assert.ok(breakdown.nerfs.length > 0);
  assert.ok(breakdown.total >= breakdown.nerfs.length);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePatchStats,
  filterFarmingStrategies,
  filterMetaShiftPivots,
  filterMetaTargetNerfs,
  filterPatchEntries,
  getBuildArchetypeBreakdown,
} from './patchAnalyzer';
import {
  PATCH_CATEGORIES,
  PATCH_CHANGES,
  POE2_ENTITY_DICTIONARY,
} from '../data/patchChanges';
import { FARMING_STRATEGIES } from '../data/farmingStrategies';
import { META_SHIFT_PIVOTS, META_TARGET_NERFS } from '../data/metaTransition';
import { tokenizeEntities } from './poe2db';

test('computePatchStats totals match category and polarity sums', () => {
  const stats = computePatchStats(PATCH_CHANGES);
  assert.equal(stats.total, PATCH_CHANGES.length);
  assert.equal(
    stats.buffs + stats.nerfs + stats.reworks + stats.newItems,
    stats.total,
  );
  const categorySum = Object.values(stats.byCategory).reduce((a, b) => a + b, 0);
  assert.equal(categorySum, stats.total);

  for (const cat of PATCH_CATEGORIES) {
    assert.ok(
      stats.byCategory[cat.id] > 0,
      `Expected category ${cat.id} to have entries`,
    );
    assert.ok(cat.description.length > 30, `Expected rich description for ${cat.id}`);
  }
});

test('filterPatchEntries filters by category, polarity, build archetype, and query', () => {
  const bowBuffs = filterPatchEntries(PATCH_CHANGES, {
    category: 'combat-skills',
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

test('filterFarmingStrategies filters by focus, polarity, and search query', () => {
  const all = filterFarmingStrategies(FARMING_STRATEGIES, {
    focus: 'all',
    polarity: 'all',
    query: '',
  });
  assert.equal(all.length, FARMING_STRATEGIES.length);
  assert.ok(all.every((f) => Boolean(f.metaComparison055Ru && f.metaComparison055Ru.length > 20)));

  const delirium = filterFarmingStrategies(FARMING_STRATEGIES, {
    focus: 'league-mechanics',
    polarity: 'buff',
    query: 'Simulacrum',
  });
  assert.equal(delirium.length, 1);
  assert.equal(delirium[0].id, 'farm-delirium-splinters');
});

test('filterMetaTargetNerfs filters items vs builds and search queries cleanly', () => {
  const itemsOnly = filterMetaTargetNerfs(META_TARGET_NERFS, {
    group: 'items',
    query: '',
  });
  assert.ok(itemsOnly.length >= 6);
  assert.ok(itemsOnly.every((x) => x.group === 'items'));

  const catSearch = filterMetaTargetNerfs(META_TARGET_NERFS, {
    group: 'all',
    query: 'Кота',
  });
  assert.equal(catSearch.length, 1);
  assert.equal(catSearch[0].name, 'Rite of Passage');

  const hhSearch = filterMetaTargetNerfs(META_TARGET_NERFS, {
    group: 'all',
    query: 'Headhunter',
  });
  assert.equal(hhSearch.length, 1);
});

test('filterMetaShiftPivots filters by kind and query', () => {
  const newClasses = filterMetaShiftPivots(META_SHIFT_PIVOTS, {
    kind: 'new-class',
    query: '',
  });
  assert.equal(newClasses.length, 2);

  const catReplacements = filterMetaShiftPivots(META_SHIFT_PIVOTS, {
    kind: 'replacement',
    query: 'Stag',
  });
  assert.equal(catReplacements.length, 1);
});

test('POE2_ENTITY_DICTIONARY resolves Rite of Passage, Spirit Of The Cat, and avoids Origin Spark collision', () => {
  const matched = tokenizeEntities(
    'Rite of Passage (Spirit Of The Cat), Headhunter, and Origin Spark in maps.',
    POE2_ENTITY_DICTIONARY,
  )
    .filter((s) => s.type === 'entity')
    .map((s) => s.value);

  assert.deepEqual(matched, [
    'Rite of Passage',
    'Spirit Of The Cat',
    'Headhunter',
    'Origin Spark',
  ]);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getPoe2DbSearchUrl,
  getPoe2DbUrl,
  tokenizeEntities,
  toPoe2DbSlug,
} from './poe2db';
import type { Poe2EntityRef } from '../types/patch';

test('toPoe2DbSlug strips apostrophes and formats underscores cleanly', () => {
  assert.equal(toPoe2DbSlug("Alpha's Howl"), 'Alphas_Howl');
  assert.equal(toPoe2DbSlug("Sniper's Mark"), 'Snipers_Mark');
  assert.equal(toPoe2DbSlug('Brutality I'), 'Brutality_I');
  assert.equal(toPoe2DbSlug('Lightning Arrow'), 'Lightning_Arrow');
});

test('getPoe2DbUrl builds valid Russian and English PoE2DB links', () => {
  assert.equal(getPoe2DbUrl('Spark', 'ru'), 'https://poe2db.tw/ru/Spark');
  assert.equal(getPoe2DbUrl("Xoph's Blood", 'us'), 'https://poe2db.tw/us/Xophs_Blood');
  assert.equal(
    getPoe2DbSearchUrl('Essence Drain', 'ru'),
    'https://poe2db.tw/ru/search?q=Essence%20Drain',
  );
});

test('tokenizeEntities matches longest entity names on word boundaries without splitting inside words', () => {
  const dict: Poe2EntityRef[] = [
    { name: 'Lightning', kind: 'skill' },
    { name: 'Lightning Arrow', kind: 'skill' },
    { name: 'Spark', kind: 'skill' },
  ];

  const segments = tokenizeEntities(
    'Lightning Arrow and Spark were changed, while Sparkling water is ignored.',
    dict,
  );

  const matched = segments.filter((s) => s.type === 'entity').map((s) => s.value);
  assert.deepEqual(matched, ['Lightning Arrow', 'Spark']);
});

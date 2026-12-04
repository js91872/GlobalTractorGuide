import assert from 'node:assert/strict';
import { test } from 'node:test';
import { researchModels, sources } from '../src/data/catalogue.ts';
import { comparisons } from '../src/data/compare.ts';

test('launch inventory contains 32 distinct models with matchable markets and evidence', () => {
  assert.equal(researchModels.length, 32);
  assert.equal(new Set(researchModels.map(({ slug }) => slug)).size, 32);
  assert.deepEqual([...new Set(researchModels.flatMap(({ variants }) => variants.map(({ market }) => market)))].sort(), ['CA', 'GB', 'US']);
  function verify(value: unknown) {
    if (value === null || typeof value !== 'object') return;
    if ('sourceId' in value) {
      const id = String(value.sourceId);
      assert.ok(sources[id], 'Unknown source: ' + id);
      assert.equal(new URL(sources[id].url).protocol, 'https:');
      assert.ok('locator' in value && value.locator);
    }
    for (const item of Object.values(value)) verify(item);
  }
  for (const model of researchModels) {
    assert.match(model.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(model.variants.length);
    assert.ok(model.overview);
    assert.equal(new Set(model.variants.map(({ id }) => id)).size, model.variants.length);
    verify(model);
  }
});

test('curated comparisons point to different source-backed models', () => {
  assert.equal(comparisons.length, 10);
  assert.equal(new Set(comparisons.map(({ slug }) => slug)).size, 10);
  for (const { first, second, note } of comparisons) {
    assert.ok(first && second);
    assert.notEqual(first.slug, second.slug);
    assert.ok(note.length > 60);
  }
});

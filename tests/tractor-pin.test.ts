import assert from 'node:assert/strict';
import test from 'node:test';
import { serviceVariantForPin } from '../src/tools/tractor-pin.ts';
import { recallRangeMatch, recallsForModel } from '../src/tools/recalls.ts';

test('maps only the supported PIN series across documented Deere guide boundaries', () => {
  assert.equal(serviceVariantForPin('1023E', 'HJ100000'), 'john-deere-1023e/hj100000-service');
  assert.equal(serviceVariantForPin('1023E', '1LV1023ECHK100001'), null);
  assert.equal(serviceVariantForPin('1026R', 'HJ200000'), 'john-deere-1026r/hj200000-service');
  assert.equal(serviceVariantForPin('1026R', 'HJ200001'), 'john-deere-1026r/hj200001-service');
  assert.equal(serviceVariantForPin('1025R', 'hj100000'), 'john-deere-1025r/hj100000-service');
  assert.equal(serviceVariantForPin('1025R', '1LV1025RLHJ100001'), 'john-deere-1025r/hj100001-service');
  assert.equal(serviceVariantForPin('2025R', 'HH100000'), 'john-deere-2025r/ca-hh100000-service');
  assert.equal(serviceVariantForPin('2025R', '1LV2025RCHH100001'), 'john-deere-2025r/ca-hh100001-service');
  for (const input of ['1LV2025RCHJ100001', 'JJ153037', 'HJ000000', 'HJ10000', 'HJ100001X', '100001']) {
    assert.equal(serviceVariantForPin('1025R', input), null, input);
  }
});

test('identifies published recall notices by model without inferring machine eligibility', () => {
  for (const model of ['1023E', '1025R', '2025R']) {
    assert.deepEqual(recallsForModel(model).map(({ id }) => id), ['24-377']);
    assert.equal(recallsForModel(model)[0].ranges, undefined);
  }
  const range = recallsForModel('4052R')[0].ranges?.['4052R'];
  assert.deepEqual(range, [400381, 403424]);
  assert.equal(recallRangeMatch(range!, '1LV4052RXYZ400381'), 'within');
  assert.equal(recallRangeMatch(range!, '1LV4052RXYZ403424'), 'within');
  assert.equal(recallRangeMatch(range!, '1LV4052RXYZ403425'), 'outside');
  assert.equal(recallRangeMatch(range!, '400381'), 'invalid');
  assert.deepEqual(recallsForModel('other'), []);
});

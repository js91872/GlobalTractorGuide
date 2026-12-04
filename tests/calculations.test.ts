import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loan, matchPto, operatingCost, requiredEnginePower } from '../src/tools/calculations.ts';

test('amortizes fixed-rate and zero-interest loans', () => {
  assert.equal(loan(12000, 0, 12).payment, 1000);
  assert.equal(loan(10000, 5, 36).payment.toFixed(2), '299.71');
  assert.throws(() => loan(10000, 5, 36.5), RangeError);
  assert.throws(() => loan(NaN, 5, 36), RangeError);
});
test('calculates PTO and engine power with reserve', () => {
  assert.deepEqual(requiredEnginePower(20, 20, 80), { pto: 24, engine: 30 });
  assert.throws(() => requiredEnginePower(20, 20, 0), RangeError);
});
test('spreads annual ownership costs across working hours', () => {
  assert.deepEqual(operatingCost(2, 4, 100, 1000, 2), { fuel: 8, hourly: 20, annual: 2000 });
  assert.throws(() => operatingCost(2, 4, 0, 1000, 2), RangeError);
});
test('flags individual PTO and hitch mismatches', () => {
  assert.deepEqual(
    matchPto({ power: 24, rpm: 540, hitch: ' 1 ', shaft: '6 spline' }, { power: 25, rpm: 540, hitch: '1', shaft: '21 spline' }),
    { power: false, speed: true, hitch: true, shaft: false },
  );
  assert.throws(() => matchPto({ power: 24, rpm: 0, hitch: '1', shaft: '6 spline' }, { power: 25, rpm: 540, hitch: '1', shaft: '21 spline' }), RangeError);
});

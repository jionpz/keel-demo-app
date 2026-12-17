import test from 'node:test'
import assert from 'node:assert/strict'
import { clampAcc_acc595v0_mxqsmu38 } from '../src/keelAccHappy_acc595v0_mxqsmu38.mjs'

test('preserves fractional values inside the range', () => {
  assert.equal(clampAcc_acc595v0_mxqsmu38(1.5, -2, 5), 1.5)
})

test('returns the lower bound for smaller values', () => {
  assert.equal(clampAcc_acc595v0_mxqsmu38(-7, -2, 5), -2)
})

test('returns the upper bound for larger values', () => {
  assert.equal(clampAcc_acc595v0_mxqsmu38(9, -2, 5), 5)
})

test('clamps to the common bound from either side when min equals max', () => {
  assert.equal(clampAcc_acc595v0_mxqsmu38(1, 3, 3), 3)
  assert.equal(clampAcc_acc595v0_mxqsmu38(6, 3, 3), 3)
})

test('throws a RangeError when min exceeds max', () => {
  assert.throws(
    () => clampAcc_acc595v0_mxqsmu38(1, 5, -2),
    new RangeError('min must be <= max'),
  )
})

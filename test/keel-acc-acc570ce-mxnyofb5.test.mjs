import test from 'node:test'
import assert from 'node:assert/strict'
import { clampAcc_acc570ce_mxnyofb5 } from '../src/keelAccHappy_acc570ce_mxnyofb5.mjs'

test('preserves a value inside the interval', () => {
  assert.equal(clampAcc_acc570ce_mxnyofb5(1.5, -2, 4), 1.5)
})

test('returns the lower bound for a value below it', () => {
  assert.equal(clampAcc_acc570ce_mxnyofb5(-3, -2, 4), -2)
})

test('returns the upper bound for a value above it', () => {
  assert.equal(clampAcc_acc570ce_mxnyofb5(5, -2, 4), 4)
})

test('returns the common bound when min equals max', () => {
  assert.equal(clampAcc_acc570ce_mxnyofb5(-1, 2, 2), 2)
  assert.equal(clampAcc_acc570ce_mxnyofb5(3, 2, 2), 2)
})

test('rejects reversed bounds with a RangeError', () => {
  assert.throws(
    () => clampAcc_acc570ce_mxnyofb5(1, 4, -2),
    new RangeError('min must be <= max'),
  )
})

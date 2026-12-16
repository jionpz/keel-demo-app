import test from 'node:test'
import assert from 'node:assert/strict'
import { clampAcc_acc595v0_mxqnvj61 } from '../src/keelAccHappy_acc595v0_mxqnvj61.mjs'

test('preserves a value inside the interval', () => {
  assert.equal(clampAcc_acc595v0_mxqnvj61(2.5, -3, 6), 2.5)
})

test('clamps a value below the lower bound', () => {
  assert.equal(clampAcc_acc595v0_mxqnvj61(-5, -3, 6), -3)
})

test('clamps a value above the upper bound', () => {
  assert.equal(clampAcc_acc595v0_mxqnvj61(9, -3, 6), 6)
})

test('returns the common bound when min equals max', () => {
  assert.equal(clampAcc_acc595v0_mxqnvj61(-1, 4, 4), 4)
  assert.equal(clampAcc_acc595v0_mxqnvj61(8, 4, 4), 4)
})

test('rejects reversed bounds with a RangeError', () => {
  assert.throws(
    () => clampAcc_acc595v0_mxqnvj61(2, 6, -3),
    new RangeError('min must be <= max'),
  )
})

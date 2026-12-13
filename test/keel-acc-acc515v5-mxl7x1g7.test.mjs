import test from 'node:test'
import assert from 'node:assert/strict'
import { clampAcc_acc515v5_mxl7x1g7 } from '../src/keelAccHappy_acc515v5_mxl7x1g7.mjs'

test('keeps a value inside the interval', () => {
  assert.equal(clampAcc_acc515v5_mxl7x1g7(5, 2, 8), 5)
})

test('clamps a value below the interval to the lower bound', () => {
  assert.equal(clampAcc_acc515v5_mxl7x1g7(1, 2, 8), 2)
})

test('clamps a value above the interval to the upper bound', () => {
  assert.equal(clampAcc_acc515v5_mxl7x1g7(9, 2, 8), 8)
})

test('clamps to the common bound when the bounds are equal', () => {
  assert.equal(clampAcc_acc515v5_mxl7x1g7(1, 2, 2), 2)
  assert.equal(clampAcc_acc515v5_mxl7x1g7(9, 2, 2), 2)
})

test('throws a RangeError with the specified message for reversed bounds', () => {
  assert.throws(
    () => clampAcc_acc515v5_mxl7x1g7(5, 8, 2),
    (error) => error instanceof RangeError && error.message === 'min must be <= max',
  )
})

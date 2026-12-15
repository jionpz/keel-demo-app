import test from 'node:test'
import assert from 'node:assert/strict'
import { clampAcc_acc570v0_mxo13jlw } from '../src/keelAccHappy_acc570v0_mxo13jlw.mjs'

test('preserves a value inside the interval', () => {
  assert.equal(clampAcc_acc570v0_mxo13jlw(2.5, -3, 6), 2.5)
})

test('clamps a value below the lower bound', () => {
  assert.equal(clampAcc_acc570v0_mxo13jlw(-5, -3, 6), -3)
})

test('clamps a value above the upper bound', () => {
  assert.equal(clampAcc_acc570v0_mxo13jlw(9, -3, 6), 6)
})

test('returns the common bound when min equals max', () => {
  assert.equal(clampAcc_acc570v0_mxo13jlw(-1, 4, 4), 4)
  assert.equal(clampAcc_acc570v0_mxo13jlw(8, 4, 4), 4)
})

test('rejects reversed bounds with a RangeError', () => {
  assert.throws(
    () => clampAcc_acc570v0_mxo13jlw(2, 6, -3),
    new RangeError('min must be <= max'),
  )
})

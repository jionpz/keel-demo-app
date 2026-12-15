import test from 'node:test'
import assert from 'node:assert/strict'
import { formatCentsAcc_acc570v0_mxo1f369 as formatCents } from '../src/keelAccOwner_acc570v0_mxo1f369.mjs'

test('rounds half cents up at the decimal boundary', () => {
  assert.equal(formatCents(1.0049999999999997), 100)
  assert.equal(formatCents(1.005), 101)
  assert.equal(formatCents(1.0050000000000001), 101)
  assert.equal(formatCents(9.995), 1000)
})

test('rounds negative ties away from zero and normalizes zero', () => {
  assert.equal(formatCents(-1.005), -101)
  assert.equal(formatCents(-0.004), 0)
  assert.equal(formatCents(0), 0)
})

test('returns integer cents for whole amounts and exact cent prices', () => {
  assert.equal(formatCents(12), 1200)
  assert.equal(formatCents(1234.56), 123456)
})

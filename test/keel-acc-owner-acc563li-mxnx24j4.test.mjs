import test from 'node:test'
import assert from 'node:assert/strict'
import { formatCentsAcc_acc563li_mxnx24j4 as formatCents } from '../src/keelAccOwner_acc563li_mxnx24j4.mjs'

test('rounds half cents away from zero without losing decimal ties', () => {
  assert.equal(formatCents(1.005), 101)
  assert.equal(formatCents(10.075), 1008)
  assert.equal(formatCents(-1.005), -101)
})

test('retains half a cent when the shifted amount would lose the fraction', () => {
  assert.equal(formatCents(50000000000000.125), 5000000000000013)
  assert.equal(formatCents(-50000000000000.125), -5000000000000013)
})

test('distinguishes the value immediately below a half-cent tie', () => {
  assert.equal(formatCents(0.024999999999999998), 2)
  assert.equal(formatCents(0.025), 3)
  assert.equal(formatCents(0.005), 1)
  assert.equal(formatCents(1e-7), 0)
})

test('rounds on either side of half a cent and preserves whole cents', () => {
  assert.equal(formatCents(1.0049), 100)
  assert.equal(formatCents(1.0051), 101)
  assert.equal(formatCents(1.23), 123)
  assert.equal(formatCents(-0.001), 0)
})

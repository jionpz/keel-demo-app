import test from 'node:test'
import assert from 'node:assert/strict'
import { formatCentsAcc_acc563li_mxnx24j4 as formatCents } from '../src/keelAccOwner_acc563li_mxnx24j4.mjs'

test('rounds half cents away from zero without losing decimal ties', () => {
  assert.equal(formatCents(1.005), 101)
  assert.equal(formatCents(10.075), 1008)
  assert.equal(formatCents(-1.005), -101)
})

test('rounds on either side of half a cent and preserves whole cents', () => {
  assert.equal(formatCents(1.0049), 100)
  assert.equal(formatCents(1.0051), 101)
  assert.equal(formatCents(1.23), 123)
  assert.equal(formatCents(-0.001), 0)
})

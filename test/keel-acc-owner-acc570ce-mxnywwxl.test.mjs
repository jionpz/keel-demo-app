import test from 'node:test'
import assert from 'node:assert/strict'
import { formatCentsAcc_acc570ce_mxnywwxl as formatCents } from '../src/keelAccOwner_acc570ce_mxnywwxl.mjs'

test('rounds decimal half cents away from zero', () => {
  assert.equal(formatCents(1.005), 101)
  assert.equal(formatCents(10.075), 1008)
  assert.equal(formatCents(-1.005), -101)
  assert.equal(formatCents(9.995), 1000)
})

test('distinguishes amounts immediately below and above a half cent', () => {
  assert.equal(formatCents(0.024999999999999998), 2)
  assert.equal(formatCents(0.025), 3)
  assert.equal(formatCents(0.0251), 3)
  assert.equal(formatCents(-0.001), 0)
})

test('preserves whole cents and omits grouping for large prices', () => {
  assert.equal(formatCents(0), 0)
  assert.equal(formatCents(12), 1200)
  assert.equal(formatCents(1234.56), 123456)
  assert.equal(formatCents(50000000000000.125), 5000000000000013)
})

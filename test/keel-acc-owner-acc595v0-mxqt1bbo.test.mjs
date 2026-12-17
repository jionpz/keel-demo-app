import test from 'node:test'
import assert from 'node:assert/strict'
import { formatCentsAcc_acc595v0_mxqt1bbo as formatCents } from '../src/keelAccOwner_acc595v0_mxqt1bbo.mjs'

test('rounds half cents up at the decimal boundary and carries into whole units', () => {
  assert.equal(formatCents(1.0049999999999997), 100)
  assert.equal(formatCents(1.005), 101)
  assert.equal(formatCents(1.0050000000000001), 101)
  assert.equal(formatCents(9.995), 1000)
})

test('rounds negative ties away from zero and returns unsigned zero', () => {
  assert.equal(formatCents(-1.005), -101)
  assert.equal(formatCents(-0.004), 0)
  assert.equal(formatCents(0), 0)
})

test('converts whole units and exact decimal prices to integer cents', () => {
  assert.equal(formatCents(12), 1200)
  assert.equal(formatCents(0.1), 10)
  assert.equal(formatCents(1234.56), 123456)
})

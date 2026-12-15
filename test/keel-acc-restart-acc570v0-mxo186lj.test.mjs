import test from 'node:test'
import assert from 'node:assert/strict'
import { addAcc_acc570v0_mxo186lj } from '../src/keelAccHelper_acc570v0_mxo186lj.mjs'

test('acc570v0 restart fixture adds operands through the shared helper', () => {
  assert.equal(addAcc_acc570v0_mxo186lj(2, 3), 5)
  assert.equal(addAcc_acc570v0_mxo186lj(-4, 1), -3)
})

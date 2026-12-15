import test from 'node:test'
import assert from 'node:assert/strict'
import { addAcc_acc570ce_mxnyspfv } from '../src/keelAccHelper_acc570ce_mxnyspfv.mjs'

test('acc570ce restart fixture adds operands through the shared helper', () => {
  assert.equal(addAcc_acc570ce_mxnyspfv(2, 3), 5)
  assert.equal(addAcc_acc570ce_mxnyspfv(-4, 1), -3)
})

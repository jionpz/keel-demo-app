import test from 'node:test'
import assert from 'node:assert/strict'
import { addAcc_acc595v0_mxqo0kpv } from '../src/keelAccHelper_acc595v0_mxqo0kpv.mjs'

test('acc595v0 restart fixture adds operands through the shared helper', () => {
  assert.equal(addAcc_acc595v0_mxqo0kpv(2, 3), 5)
  assert.equal(addAcc_acc595v0_mxqo0kpv(-4, 1), -3)
})

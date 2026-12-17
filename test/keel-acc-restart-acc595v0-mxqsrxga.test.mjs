import test from 'node:test'
import assert from 'node:assert/strict'
import { addAcc_acc595v0_mxqsrxga } from '../src/keelAccHelper_acc595v0_mxqsrxga.mjs'

test('acc595v0 restart fixture adds operands through the shared helper', () => {
  assert.equal(addAcc_acc595v0_mxqsrxga(2, 3), 5)
  assert.equal(addAcc_acc595v0_mxqsrxga(-4, 1), -3)
})

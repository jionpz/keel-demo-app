import test from 'node:test'
import assert from 'node:assert/strict'
import { addAcc_acc515v5_mxl80ufg } from '../src/keelAccHelper_acc515v5_mxl80ufg.mjs'

test('acc515v5 restart fixture adds operands through the shared helper', () => {
  assert.equal(addAcc_acc515v5_mxl80ufg(2, 3), 5)
  assert.equal(addAcc_acc515v5_mxl80ufg(-4, 1), -3)
})

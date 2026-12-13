import test from 'node:test'
import assert from 'node:assert/strict'
import { addAcc_acc515v4 } from '../src/keelAccHelper_acc515v4.mjs'

test('acc515v4 adds operands through the shared helper', () => {
  assert.equal(addAcc_acc515v4(2, 3), 5)
  assert.equal(addAcc_acc515v4(-4, 1), -3)
})

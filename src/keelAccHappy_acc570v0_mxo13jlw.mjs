export function clampAcc_acc570v0_mxo13jlw(value, min, max) {
  if (min > max) {
    throw new RangeError('min must be <= max')
  }
  return Math.min(Math.max(value, min), max)
}

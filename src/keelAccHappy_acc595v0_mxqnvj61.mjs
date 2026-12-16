export function clampAcc_acc595v0_mxqnvj61(value, min, max) {
  if (min > max) {
    throw new RangeError('min must be <= max')
  }
  return Math.min(Math.max(value, min), max)
}

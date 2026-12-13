export function clampAcc_acc515v5_mxl7x1g7(value, min, max) {
  if (min > max) {
    throw new RangeError('min must be <= max')
  }
  return Math.min(Math.max(value, min), max)
}

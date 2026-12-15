export function clampAcc_acc570ce_mxnyofb5(value, min, max) {
  if (min > max) {
    throw new RangeError('min must be <= max')
  }
  return Math.min(Math.max(value, min), max)
}

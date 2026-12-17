const halfUp = new Intl.NumberFormat('en-US', {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  roundingMode: 'halfExpand',
})

export function formatCentsAcc_acc595v0_mxqt1bbo(amount) {
  // Round in decimal first to avoid the floating-point error in 1.005 * 100.
  const cents = Number(halfUp.format(amount).replace('.', ''))
  return cents === 0 ? 0 : cents
}
